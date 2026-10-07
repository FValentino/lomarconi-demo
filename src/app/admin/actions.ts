"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAppError, toUserMessage } from "@/backend/errors/app-error";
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

export interface LoginState {
  error?: string;
}

type AdminPath = "/admin/productos" | "/admin/categorias" | "/admin/promociones" | "/admin/configuracion" | "/admin/inicio";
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
    await createAdminSession(admin.id);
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
    const name = text(formData, "name");
    const created = await ProductService.create({
      name,
      description: text(formData, "description"),
      price: numberField(formData, "price"),
      stock: numberField(formData, "stock"),
      category_id: stringField(formData, "category_id"),
      is_active: checked(formData, "is_active"),
      is_feature: checked(formData, "is_feature"),
    }, tenantId);
    await ProductImageService.createForProduct(created.id, imagesFrom(formData), tenantId);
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
    });
  });
}

export async function updateHomeContentSectionAction(formData: FormData) {
  return performAdminAction("/admin/inicio", async (tenantId) => {
    const { section, data } = homeContentSectionInput(formData);
    await HomeContentService.updateSection(tenantId, section, data);
  });
}