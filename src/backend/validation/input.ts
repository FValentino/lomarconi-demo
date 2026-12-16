import { z } from "zod";
import { AppError } from "@/backend/errors/app-error";
import { MAX_IMAGE_BYTES } from "@/backend/types/image-upload.type";
import { homeContentSections } from "@/backend/types/home-content.type";
import { STORE_SECTION_KEYS } from "@/lib/store-design";
import { isSafeColor, isSafeLength, isSafeShadow, STORE_FONT_KEYS, STORE_TEXTURE_KEYS } from "@/lib/store-theme";

export function parseInput<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new AppError(
      "VALIDATION_FAILED",
      result.error.issues[0]?.message ?? "Revisá los datos ingresados.",
      { expose: true, cause: result.error },
    );
  }
  return result.data;
}

export function safeHttpsUrl(value: string): boolean {
  if (/[\u0000-\u0020\u007f\\]/.test(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && Boolean(parsed.hostname) && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function isSafePromotionHref(value: string): boolean {
  if (!value || /[\u0000-\u001f\u007f\\]/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  return safeHttpsUrl(value);
}

export function isSafeImageUrl(value: string): boolean {
  if (!value || /[\u0000-\u001f\u007f\\]/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  return safeHttpsUrl(value);
}

const nullableUrlValueSchema = z.union([
  z.string().trim().max(2048).refine(
    (value) => value.startsWith("/") ? isSafePromotionHref(value) : safeHttpsUrl(value),
    "La URL debe ser HTTPS o una ruta interna segura.",
  ),
  z.literal("").transform(() => null),
]).nullable();
const nullableUrlSchema = nullableUrlValueSchema.optional();

const slugSchema = z.string().trim().min(1, "El slug es obligatorio.").max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "El slug solo puede contener letras minúsculas, números y guiones.");

export const loginInputSchema = z.object({
  email: z.string().trim().toLowerCase().email("El email no es válido.").max(254),
  password: z.string().min(1, "Ingresá email y contraseña.").max(1024, "La contraseña es demasiado larga."),
});

export const categoryCreateSchema = z.object({
  name: z.string().trim().min(1, "El nombre de la categoría es obligatorio.").max(160),
  slug: slugSchema.optional(),
  image: nullableUrlSchema,
  is_active: z.boolean().nullable().optional(),
});

export const categoryUpdateSchema = categoryCreateSchema.partial();

const productFields = {
  name: z.string().trim().min(1, "El nombre del producto es obligatorio.").max(200),
  description: z.string().max(10_000).nullable().optional(),
  price: z.number().finite().positive("El precio debe ser mayor a 0.").max(9_999_999_999.99),
  stock: z.number().int().min(0).max(2_000_000_000).nullable().optional(),
  category_id: z.uuid("La categoría no es válida."),
  is_active: z.boolean().nullable().optional(),
  is_feature: z.boolean().nullable().optional(),
  in_sale: z.boolean().nullable().optional(),
  sale: z.number().finite().min(0).lt(100, "El descuento debe estar entre 0% y 99,99%.").nullable().optional(),
  slug: slugSchema.optional(),
};

export const productCreateSchema = z.object({
  ...productFields,
  submission_id: z.uuid().nullable().optional(),
});
export const productUpdateSchema = z.object(productFields).partial();
export const productImagesSchema = z.array(z.object({
  url: z.string().trim().max(2048).refine(isSafeImageUrl, "La imagen debe usar una ruta interna o una URL HTTPS."),
  is_representative: z.boolean(),
})).max(100);

const promotionFields = {
  title: z.string().trim().min(1, "El título es obligatorio.").max(200),
  description: z.string().trim().min(1, "La descripción es obligatoria.").max(10_000),
  detail: z.string().max(10_000).nullable(),
  image_url: nullableUrlValueSchema,
  image_alt: z.string().max(500).nullable(),
  href: z.string().trim().min(1, "El enlace es obligatorio.").max(2048)
    .refine(isSafePromotionHref, "El enlace debe ser una ruta interna segura o una URL HTTPS."),
  cta_text: z.string().trim().min(1).max(120),
  is_active: z.boolean(),
  sort_order: z.number().int().min(0).max(2_000_000_000),
  discount_percent: z.number().finite().min(0).lt(100, "El descuento debe estar entre 0% y 99,99%."),
  product_ids: z.array(z.uuid("Hay productos seleccionados inválidos.")).max(500)
    .refine((ids) => new Set(ids).size === ids.length, "No repitas productos dentro de la promoción."),
  category_id: z.uuid().nullable(),
};

export const promotionCreateSchema = z.object(promotionFields);
export const promotionUpdateSchema = z.object(promotionFields).partial();

export const businessSettingsUpdateSchema = z.object({
  domain: z.string().trim().min(1, "El dominio del negocio es obligatorio.").max(253),
  is_active: z.boolean(),
  business_name: z.string().trim().min(1, "El nombre del negocio es obligatorio.").max(200),
  whatsapp_number: z.string().regex(/^\+?[\d\s()-]{8,20}$/, "El número de WhatsApp no es válido.").nullable(),
  instagram_url: z.string().trim().refine(safeHttpsUrl, "Las redes sociales deben usar una URL HTTPS.").nullable(),
  show_instagram: z.boolean(),
  facebook_url: z.string().trim().refine(safeHttpsUrl, "Las redes sociales deben usar una URL HTTPS.").nullable(),
  show_facebook: z.boolean(),
  business_hours: z.string().max(2000).nullable(),
  address: z.string().max(1000).nullable(),
  description: z.string().max(10_000).nullable(),
  show_promociones: z.boolean(),
  show_historia: z.boolean(),
  show_destacados: z.boolean(),
  show_proceso: z.boolean(),
  show_galeria: z.boolean(),
  show_testimonios: z.boolean(),
  show_puntuaciones: z.boolean(),
  show_negocio: z.boolean(),
  show_contacto: z.boolean(),
});

const storeColorSchema = z.string().trim().max(64)
  .refine(isSafeColor, "Usá un color hex, rgb o hsl válido.");
const storeLengthSchema = z.string().trim().max(32)
  .refine(isSafeLength, "Usá una medida CSS válida (por ejemplo 1rem o 12px).");
const storeShadowSchema = z.string().trim().max(200)
  .refine(isSafeShadow, "La sombra contiene caracteres no permitidos.");
const storeImageUrlSchema = z.string().trim().max(2048)
  .refine(isSafeImageUrl, "La imagen debe usar una ruta interna o una URL HTTPS.");
const storeLocaleSchema = z.string().trim().max(20)
  .regex(/^[a-z]{2}(?:-[A-Za-z]{2,8})?$/, "Usá un idioma como es-AR o en-US.");

export const storeDesignConfigSchema = z.object({
  brand: z.object({
    displayName: z.string().trim().max(160, "El nombre visible no puede superar 160 caracteres.").nullable().optional(),
    tagline: z.string().trim().max(240, "La frase corta no puede superar 240 caracteres.").nullable().optional(),
    logoUrl: storeImageUrlSchema.nullable().optional(),
    faviconUrl: storeImageUrlSchema.nullable().optional(),
    ogImageUrl: storeImageUrlSchema.nullable().optional(),
    locale: storeLocaleSchema.optional(),
    whatsappDefaultMessage: z.string().max(1000, "El mensaje no puede superar 1000 caracteres.").nullable().optional(),
  }).optional(),
  theme: z.object({
    palette: z.object({
      background: storeColorSchema.optional(),
      foreground: storeColorSchema.optional(),
      primary: storeColorSchema.optional(),
      secondary: storeColorSchema.optional(),
      ink: storeColorSchema.optional(),
      accent: storeColorSchema.optional(),
      onPrimary: storeColorSchema.optional(),
      surface: storeColorSchema.optional(),
    }).optional(),
    fonts: z.object({
      sans: z.enum(STORE_FONT_KEYS).optional(),
      display: z.enum(STORE_FONT_KEYS).optional(),
    }).optional(),
    radiusCard: storeLengthSchema.optional(),
    radiusButton: storeLengthSchema.optional(),
    shadowSoft: storeShadowSchema.optional(),
    texture: z.enum(STORE_TEXTURE_KEYS).optional(),
  }).optional(),
  layout: z.object({
    heroVariant: z.enum(["split-photo", "centered", "minimal"]).optional(),
    sectionOrder: z.array(z.enum(STORE_SECTION_KEYS)).max(STORE_SECTION_KEYS.length).optional(),
  }).optional(),
});

export const imageUploadInputSchema = z.object({
  target: z.enum(["product", "promotion", "home", "brand"]),
  ownerId: z.uuid("Identificador de imagen inválido.").nullable().optional(),
  section: z.enum(homeContentSections).optional(),
  filename: z.string().trim().min(1).max(255),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]),
  fileSize: z.number().int().min(1).max(MAX_IMAGE_BYTES, "Las imágenes no pueden superar los 8 MB."),
}).superRefine((data, ctx) => {
  if (data.target === "home" && !data.section) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["section"],
      message: "La sección es obligatoria para imágenes de inicio.",
    });
  }
});

const homeContentImageValueSchema = z.string().trim().max(2048)
  .refine((value) => value === "" || isSafeImageUrl(value), "La imagen debe usar una ruta interna o una URL HTTPS.");

export const homeContentItemSchema = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio.").max(200),
  contenido: z.string().max(10_000),
  imagen: homeContentImageValueSchema,
  imagenes: z.array(homeContentImageValueSchema).max(12, "Cada testimonio puede tener hasta 12 fotos.").optional(),
  puntuacion: z.coerce.number().int().min(1).max(5).optional(),
});

export const homeContentSectionListSchema = z.array(homeContentItemSchema)
  .min(1, "Agregá al menos un elemento.");

const homeContentGalleryItemSchema = z.object({
  titulo: z.string().trim().max(200),
  contenido: z.string().max(10_000),
  imagen: z.string().trim().min(1, "Cada imagen de la galería es obligatoria.").max(2048)
    .refine(isSafeImageUrl, "La imagen debe usar una ruta interna o una URL HTTPS."),
});

/** The admin saves ONE section per submit, so validation takes `{ section, data }`. */
export const homeContentSectionSchema = z.discriminatedUnion("section", [
  z.object({ section: z.literal("hero"), data: homeContentItemSchema }),
  z.object({ section: z.literal("brandStory"), data: homeContentItemSchema }),
  z.object({ section: z.literal("finalCta"), data: homeContentItemSchema }),
  z.object({ section: z.literal("process"), data: homeContentSectionListSchema.max(6, "El proceso puede tener hasta 6 pasos.") }),
  z.object({ section: z.literal("testimonials"), data: homeContentSectionListSchema.max(12, "Podés publicar hasta 12 testimonios.") }),
  z.object({ section: z.literal("gallery"), data: z.array(homeContentGalleryItemSchema).min(1, "Agregá al menos una imagen.").max(30, "La galería puede tener hasta 30 imágenes.") }),
]);

export const resetPasswordSchema = z.object({
  token: z.string().trim().min(1, "El link es inválido o expiró. Pedí uno nuevo.").max(2048),
  password: z.string().min(12, "La contraseña debe tener al menos 12 caracteres.").max(1024, "La contraseña es demasiado larga."),
  confirmPassword: z.string().min(12, "La contraseña debe tener al menos 12 caracteres.").max(1024, "La contraseña es demasiado larga."),
}).refine((data) => data.password === data.confirmPassword, "Las contraseñas no coinciden.");
