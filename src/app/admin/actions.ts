"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AppError, isAppError, toUserMessage } from "@/backend/errors/app-error";
import { CategoryService } from "@/backend/services/category.service";
import { ProductService } from "@/backend/services/product.service";
import { ProductImageService } from "@/backend/services/productImage.service";
import { PromotionService } from "@/backend/services/promotion.service";
import { BusinessSettingsService } from "@/backend/services/business-settings.service";
import { HomeContentService } from "@/backend/services/home-content.service";
import { UserService } from "@/backend/services/user.service";
import { createAdminSession, clearAdminSession, requireAdmin } from "@/lib/admin-auth";
import { getCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";
import { homeContentSectionInput } from "@/app/admin/home-content-form-data";
import { parseStoreDesignForm } from "@/features/admin/store-design-form-data";
import { SECTION_VISIBILITY_KEYS, type SectionVisibilityKey } from "@/backend/types/business-settings.type";
import { isUniqueViolation } from "@/backend/utils/pg-error";

export interface LoginState {
  error?: string;
}

type AdminPath = "/admin/productos" | "/admin/categorias" | "/admin/promociones" | "/admin/configuracion" | "/admin/inicio" | "/admin/diseno";
type AdminCreatePath = "/admin/productos/nuevo" | "/admin/categorias/nuevo" | "/admin/promociones/nuevo";

const SERVER_UNREACHABLE = "No pudimos conectar con el servidor. Intentá de nuevo en un momento.";
const MISSING_AUTH_SECRET = "Falta configurar AUTH_SECRET en el entorno del servidor.";

function loginFailureMessage(error: unknown): string {
  if (!isAppError(error)) return SERVER_UNREACHABLE;

  switch (error.code) {
    case "AUTH_INVALID_CREDENTIALS":
    case "AUTH_USER_DISABLED":
      return toUserMessage(error, SERVER_UNREACHABLE);
    case "VALIDATION_FAILED":
      return toUserMessage(error, "Revisá los datos ingresados.");
    case "AUTH_CONFIG_MISSING":
      return MISSING_AUTH_SECRET;
    default:
      return SERVER_UNREACHABLE;
  }
}

export async function loginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  try {
    const tenant = await getCurrentTenant();
    if (!tenant) return { error: "No hay una tienda activa configurada para este dominio." };
    const admin = await UserService.login(email, password, tenant.id);
    await createAdminSession(admin.id, admin.session_version);
  } catch (error) {
    const reason = isAppError(error) ? error.code : error instanceof Error ? error.name : typeof error;
    console.error(`[loginAction] login failed: ${reason}`, error);
    return { error: loginFailureMessage(error) };
  }

  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

// El exito siempre vuelve al listado. El error puede necesitar volver al formulario:
// si el create falla y el usuario cae en la lista, pierde todo lo que escribio.
async function performAdminAction(
  path: AdminPath,
  task: (tenantId: string) => Promise<void>,
  { refreshPublic = true, errorPath = path }: {
    refreshPublic?: boolean;
    errorPath?: AdminPath | AdminCreatePath;
  } = {}
) {
  const admin = await requireAdmin();
  let message = "Cambios guardados.";
  try {
    await withTenant(admin.tenant_id, () => task(admin.tenant_id));
  } catch (error) {
    message = toUserMessage(error, "No se pudo completar la operación. Revisá los datos e intentá de nuevo.");
    redirect(`${errorPath}?error=${encodeURIComponent(message)}`);
  }
  revalidatePath(path);
  if (refreshPublic) {
    revalidatePath("/");
    revalidatePath("/catalogo");
    revalidatePath("/catalogo/[id]", "page");
  }
  redirect(`${path}?notice=${encodeURIComponent(message)}`);
}

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function optionalText(formData: FormData, key: string) {
  return text(formData, key) || null;
}

function numberField(formData: FormData, key: string) {
  const value = Number(formData.get(key));
  if (!Number.isFinite(value)) throw new Error("Revisá los campos numéricos.");
  return value;
}

function stringField(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) throw new Error("Falta un identificador válido.");
  return value;
}

function checked(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

const SUBMISSION_KEY_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Un submission_id ausente o malformado se ignora: evita mandar basura a la
// columna uuid (error de Postgres) y cae al camino de creación normal.
function submissionKey(formData: FormData): string | null {
  const value = optionalText(formData, "submission_id");
  return value && SUBMISSION_KEY_PATTERN.test(value) ? value : null;
}

function imagesFrom(formData: FormData) {
  const representative = optionalText(formData, "image_representative_url");
  return text(formData, "image_urls")
    .split(/\r?\n/)
    .map((url) => url.trim())
    .filter(Boolean)
    // Sin elección explícita manda la primera, como antes.
    .map((url, index) => ({ url, is_representative: representative ? url === representative : index === 0 }));
}

export async function createProductAction(formData: FormData) {
  return performAdminAction("/admin/productos", async (tenantId) => {
    const submissionId = submissionKey(formData);
    // Retry del mismo submit (Enter repetido, doble tap pre-hidratacion, retry de
    // red): si este submission_id ya creo un producto, es un replay exitoso y no
    // se vuelven a crear imagenes.
    if (submissionId) {
      const existing = await ProductService.getBySubmissionId(submissionId, tenantId);
      if (existing) return;
    }

    const name = text(formData, "name");
    try {
      const created = await ProductService.create({
        name,
        description: text(formData, "description"),
        price: numberField(formData, "price"),
        stock: numberField(formData, "stock"),
        category_id: stringField(formData, "category_id"),
        is_active: checked(formData, "is_active"),
        is_feature: checked(formData, "is_feature"),
        submission_id: submissionId,
      }, tenantId);
      await ProductImageService.createForProduct(created.id, imagesFrom(formData), tenantId);
    } catch (error) {
      // Dos requests corrieron a la vez y el indice unico freno al segundo: el
      // producto ya existe, asi que el replay se considera exitoso. Cualquier
      // otro error (slug duplicado incluido) sigue su curso normal.
      if (submissionId && isUniqueViolation(error, "UQ_products_tenant_submission")) return;
      throw error;
    }
  }, { errorPath: "/admin/productos/nuevo" });
}

export async function updateProductAction(formData: FormData) {
  return performAdminAction("/admin/productos", async (tenantId) => {
    const id = stringField(formData, "id");
    const existing = await ProductService.getById(id, tenantId);
    if (!existing) throw new Error("Producto no encontrado.");
    const name = text(formData, "name");
    await ProductService.update(tenantId, id, {
      name,
      description: text(formData, "description"),
      price: numberField(formData, "price"),
      stock: numberField(formData, "stock"),
      category_id: stringField(formData, "category_id"),
      is_active: checked(formData, "is_active"),
      is_feature: checked(formData, "is_feature"),
    }, imagesFrom(formData), existing.product_images.map((image) => image.id));
  });
}

export async function toggleProductActiveAction(formData: FormData) {
  return performAdminAction("/admin/productos", async (tenantId) => {
    await ProductService.toggleActive(stringField(formData, "id"), tenantId);
  });
}

export async function toggleProductFeaturedAction(formData: FormData) {
  return performAdminAction("/admin/productos", async (tenantId) => {
    await ProductService.toggleFeatured(stringField(formData, "id"), tenantId);
  });
}

export async function deleteProductAction(formData: FormData) {
  return performAdminAction("/admin/productos", async (tenantId) => {
    await ProductService.delete(stringField(formData, "id"), tenantId);
  });
}

export async function createCategoryAction(formData: FormData) {
  return performAdminAction("/admin/categorias", async (tenantId) => {
    const name = text(formData, "name");
    await CategoryService.create({
      name,
      is_active: checked(formData, "is_active"),
    }, tenantId);
  }, { errorPath: "/admin/categorias/nuevo" });
}

export async function updateCategoryAction(formData: FormData) {
  return performAdminAction("/admin/categorias", async (tenantId) => {
    const id = stringField(formData, "id");
    const name = text(formData, "name");
    await CategoryService.update(id, {
      name,
      is_active: checked(formData, "is_active"),
    }, tenantId);
  });
}

export async function toggleCategoryActiveAction(formData: FormData) {
  return performAdminAction("/admin/categorias", async (tenantId) => {
    await CategoryService.toggleActive(stringField(formData, "id"), tenantId);
  });
}

export async function deleteCategoryAction(formData: FormData) {
  return performAdminAction("/admin/categorias", async (tenantId) => {
    await CategoryService.delete(stringField(formData, "id"), tenantId);
  });
}

export async function createPromotionAction(formData: FormData) {
  return performAdminAction("/admin/promociones", async (tenantId) => {
    await PromotionService.create({
      title: text(formData, "title"),
      description: text(formData, "description"),
      detail: optionalText(formData, "detail"),
      image_url: optionalText(formData, "image_url"),
      image_alt: optionalText(formData, "image_alt"),
      href: text(formData, "href") || "/catalogo",
      cta_text: text(formData, "cta_text") || "Ver productos",
      is_active: checked(formData, "is_active"),
      sort_order: numberField(formData, "sort_order"),
      discount_percent: numberField(formData, "discount_percent"),
      product_ids: formData.getAll("product_ids").map((value) => String(value)),
      category_id: optionalText(formData, "category_id") ? stringField(formData, "category_id") : null,
    }, tenantId);
  }, { errorPath: "/admin/promociones/nuevo" });
}

export async function updatePromotionAction(formData: FormData) {
  return performAdminAction("/admin/promociones", async (tenantId) => {
    await PromotionService.update(stringField(formData, "id"), {
      title: text(formData, "title"),
      description: text(formData, "description"),
      detail: optionalText(formData, "detail"),
      image_url: optionalText(formData, "image_url"),
      image_alt: optionalText(formData, "image_alt"),
      href: text(formData, "href") || "/catalogo",
      cta_text: text(formData, "cta_text") || "Ver productos",
      is_active: checked(formData, "is_active"),
      sort_order: numberField(formData, "sort_order"),
      discount_percent: numberField(formData, "discount_percent"),
      product_ids: formData.getAll("product_ids").map((value) => String(value)),
      category_id: optionalText(formData, "category_id") ? stringField(formData, "category_id") : null,
    }, tenantId);
  });
}

export async function deletePromotionAction(formData: FormData) {
  return performAdminAction("/admin/promociones", async (tenantId) => {
    await PromotionService.delete(stringField(formData, "id"), tenantId);
  });
}

export async function updateBusinessSettingsAction(formData: FormData) {
  return performAdminAction("/admin/configuracion", async (tenantId) => {
    const whatsapp = optionalText(formData, "whatsapp_number");
    // The storefront section flags moved out of this form to /admin/inicio.
    // Reading the current values back keeps a "Negocio" save from resetting them
    // to false (an absent checkbox submits as unchecked).
    const current = await BusinessSettingsService.get(tenantId);
    await BusinessSettingsService.update(tenantId, {
      domain: text(formData, "domain"),
      is_active: true,
      business_name: text(formData, "business_name"),
      whatsapp_number: whatsapp?.replace(/\s/g, "") ?? null,
      instagram_url: optionalText(formData, "instagram_url"),
      show_instagram: checked(formData, "show_instagram"),
      facebook_url: optionalText(formData, "facebook_url"),
      show_facebook: checked(formData, "show_facebook"),
      business_hours: optionalText(formData, "business_hours"),
      address: optionalText(formData, "address"),
      description: optionalText(formData, "description"),
      show_promociones: current.show_promociones,
      show_historia: current.show_historia,
      show_destacados: current.show_destacados,
      show_proceso: current.show_proceso,
      show_galeria: current.show_galeria,
      show_testimonios: current.show_testimonios,
      show_puntuaciones: current.show_puntuaciones,
      show_negocio: current.show_negocio,
      show_contacto: current.show_contacto,
    });
  });
}

export async function updateSectionVisibilityAction(formData: FormData) {
  return performAdminAction("/admin/inicio", async (tenantId) => {
    const key = stringField(formData, "key");
    if (!(SECTION_VISIBILITY_KEYS as readonly string[]).includes(key)) {
      throw new AppError("VALIDATION_FAILED", "Sección no válida.", { expose: true });
    }
    const visible = checked(formData, "visible");
    await BusinessSettingsService.setSectionVisibility(tenantId, key as SectionVisibilityKey, visible);
  });
}

export async function updateHomeContentSectionAction(formData: FormData) {
  return performAdminAction("/admin/inicio", async (tenantId) => {
    const { section, data } = homeContentSectionInput(formData);
    await HomeContentService.updateSection(tenantId, section, data);
  });
}

export async function updateDesignConfigAction(formData: FormData) {
  return performAdminAction("/admin/diseno", async (tenantId) => {
    await BusinessSettingsService.setDesignConfig(tenantId, parseStoreDesignForm(formData));
  });
}
