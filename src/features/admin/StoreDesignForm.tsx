import Link from "next/link";
import type { StoreDesign, StoreThemePalette } from "@/lib/store-design";
import { HERO_VARIANTS, type HeroVariant } from "@/features/landing/hero-variants";
import { STORE_FONT_OPTIONS, STORE_TEXTURE_OPTIONS } from "@/lib/store-theme";
import { updateDesignConfigAction } from "@/app/admin/actions";
import { AdminField, AdminNotice, AdminPageHeader, AdminPanel, AdminSelect, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploadBusyProvider } from "@/features/admin/ImageUploadBusyContext";
import { ColorField } from "@/features/admin/ColorField";
import { SectionOrderEditor } from "@/features/admin/SectionOrderEditor";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";

const HERO_LABELS: Record<HeroVariant, string> = {
  "split-photo": "Foto dividida",
  centered: "Centrada",
  minimal: "Minimal",
};

// `cormorant-garamond` is a legacy alias for the same loaded font. The select exposes only
// distinct visuals; saving normalizes the alias to `cormorant` instead of silently keeping a
// value the control cannot represent.
function fontChoice(value: string): string {
  return value === "cormorant-garamond" ? "cormorant" : value;
}

const PALETTE_FIELDS: { key: keyof StoreThemePalette; label: string }[] = [
  { key: "background", label: "Fondo" },
  { key: "foreground", label: "Texto" },
  { key: "primary", label: "Primario" },
  { key: "secondary", label: "Secundario" },
  { key: "ink", label: "Tinta" },
  { key: "accent", label: "Acento" },
  { key: "onPrimary", label: "Texto sobre primario" },
  { key: "surface", label: "Superficie" },
];

export function StoreDesignForm({ design, businessName, tenantId, notice, error }: {
  design: StoreDesign;
  businessName: string;
  tenantId: string;
  notice?: string;
  error?: string;
}) {
  return (
    <ImageUploadBusyProvider>
      <AdminPanel>
        <AdminPageHeader
          eyebrow="Identidad visual"
          title="Diseño"
          description="Definí cómo se ve la tienda pública: marca, colores, tipografías y orden de las secciones. El panel de administración mantiene su estilo neutro."
        />
        <AdminNotice notice={notice} error={error} />
        <form action={updateDesignConfigAction} className="space-y-10 pb-10">
          <section className="max-w-4xl space-y-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Marca</h2>
              <p className="mt-1 text-sm text-ink/70">
                El nombre visible reemplaza al nombre del negocio en la tienda. Si lo dejás vacío, se usa «{businessName}».
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <AdminField label="Nombre visible" name="brand.displayName" defaultValue={design.brand.displayName} placeholder={businessName} />
              <AdminField label="Frase corta" name="brand.tagline" defaultValue={design.brand.tagline} placeholder="Una frase que resuma la tienda" />
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="space-y-2">
                <ImageUploader
                  target="brand"
                  ownerId={tenantId}
                  multiple={false}
                  legend="Logo"
                  inputName="brand.logoUrl"
                  initialUrls={design.brand.logoUrl ? [design.brand.logoUrl] : []}
                />
                <p className="text-xs text-ink/60">Se muestra en la barra de navegación y el pie.</p>
              </div>
              <div className="space-y-2">
                <ImageUploader
                  target="brand"
                  ownerId={tenantId}
                  multiple={false}
                  legend="Favicon"
                  inputName="brand.faviconUrl"
                  initialUrls={design.brand.faviconUrl ? [design.brand.faviconUrl] : []}
                />
                <p className="text-xs text-ink/60">Ícono de la pestaña del navegador.</p>
              </div>
              <div className="space-y-2">
                <ImageUploader
                  target="brand"
                  ownerId={tenantId}
                  multiple={false}
                  legend="Imagen para compartir"
                  inputName="brand.ogImageUrl"
                  initialUrls={design.brand.ogImageUrl ? [design.brand.ogImageUrl] : []}
                />
                <p className="text-xs text-ink/60">Se usa al compartir el link. Recomendado: 1200 × 630 px.</p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <AdminField label="Idioma (locale)" name="brand.locale" defaultValue={design.brand.locale} placeholder="es-AR" />
              <AdminTextArea
                label="Mensaje por defecto de WhatsApp"
                name="brand.whatsappDefaultMessage"
                defaultValue={design.brand.whatsappDefaultMessage}
                rows={2}
                placeholder="Hola, quiero hacer una consulta."
              />
            </div>
          </section>

          <section className="space-y-5 border-t border-ink/10 pt-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Tema</h2>
              <p className="mt-1 text-sm text-ink/70">
                Los colores aceptan hex, rgb o hsl. Los radios y la sombra usan medidas CSS.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PALETTE_FIELDS.map((field) => (
                <ColorField
                  key={field.key}
                  label={field.label}
                  name={`theme.palette.${field.key}`}
                  defaultValue={design.theme.palette[field.key]}
                />
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <AdminSelect label="Tipografía base" name="theme.fonts.sans" options={STORE_FONT_OPTIONS} defaultValue={fontChoice(design.theme.fonts.sans)} />
              <AdminSelect label="Tipografía de títulos" name="theme.fonts.display" options={STORE_FONT_OPTIONS} defaultValue={fontChoice(design.theme.fonts.display)} />
              <AdminSelect label="Textura de fondo" name="theme.texture" options={STORE_TEXTURE_OPTIONS} defaultValue={design.theme.texture} />
              <AdminSelect
                label="Variante del hero"
                name="layout.heroVariant"
                options={HERO_VARIANTS.map((value) => ({ value, label: HERO_LABELS[value] }))}
                defaultValue={design.layout.heroVariant}
              />
              <AdminField label="Radio de tarjetas" name="theme.radiusCard" defaultValue={design.theme.radiusCard} placeholder="1rem" />
              <AdminField label="Radio de botones" name="theme.radiusButton" defaultValue={design.theme.radiusButton} placeholder="0.75rem" />
            </div>
            <AdminField label="Sombra suave" name="theme.shadowSoft" defaultValue={design.theme.shadowSoft} />
          </section>

          <section className="space-y-5 border-t border-ink/10 pt-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Composición</h2>
              <p className="mt-1 text-sm text-ink/70">
                El orden se aplica solo a las secciones visibles. Para ocultar una sección, usá los interruptores de{" "}
                <Link href="/admin/inicio" className="font-medium text-ink underline underline-offset-2">
                  Tienda web
                </Link>
                .
              </p>
            </div>
            <SectionOrderEditor initialOrder={design.layout.sectionOrder} />
          </section>

          <AdminSubmit label="Guardar diseño" />
        </form>
      </AdminPanel>
    </ImageUploadBusyProvider>
  );
}
