import type { ReactNode } from "react";
import { updateHomeContentSectionAction } from "@/app/admin/actions";
import type { HomeContentSectionData } from "@/backend/types/home-content.type";
import type { BusinessSettingsDTO, SectionVisibilityKey } from "@/backend/types/business-settings.type";
import { isSafeImageUrl } from "@/backend/validation/input";
import { AdminField, AdminNotice, AdminPageHeader, AdminPanel, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";
import { HomeContentItemsEditor, type HomeContentItem } from "@/features/admin/HomeContentItemsEditor";
import { SectionVisibilityToggle } from "@/features/admin/SectionVisibilityToggle";

type HomeContentSections = Pick<BusinessSettingsDTO, SectionVisibilityKey>;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asRating(value: unknown): number | undefined {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 5 ? value : undefined;
}

function sectionOf(content: Record<string, unknown>, key: string): HomeContentSectionData {
  const section = asRecord(content[key]);
  return {
    titulo: asString(section?.titulo),
    contenido: asString(section?.contenido),
    imagen: asString(section?.imagen),
  };
}

function listOf(content: Record<string, unknown>, key: string): HomeContentItem[] {
  const list = Array.isArray(content[key]) ? content[key] : [];
  return list.map((raw) => {
    const item = asRecord(raw);
    const imagenes = Array.isArray(item?.imagenes)
      ? item.imagenes
        .filter((url): url is string => typeof url === "string")
        .map((url) => url.trim())
        .filter(isSafeImageUrl)
        .slice(0, 12)
      : [];
    return {
      titulo: asString(item?.titulo),
      contenido: asString(item?.contenido),
      imagen: asString(item?.imagen),
      imagenes,
      puntuacion: asRating(item?.puntuacion),
    };
  });
}

function FormCard({ title, description, action, children }: {
  title: string;
  description: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-label={title} className="max-w-3xl rounded-lg border border-ink/15 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
          <p className="mt-1 text-sm text-ink/70">{description}</p>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

interface HomeContentFormProps {
  content: Record<string, unknown>;
  sections: HomeContentSections;
  ownerId: string;
  notice?: string;
  error?: string;
}

function sectionToggle(sections: HomeContentSections, sectionKey: SectionVisibilityKey, label: string, hint?: string) {
  const fallback = sectionKey === "show_puntuaciones" ? false : true;
  return (
    <SectionVisibilityToggle
      sectionKey={sectionKey}
      defaultChecked={sections[sectionKey] ?? fallback}
      label={label}
      hint={hint}
    />
  );
}

export function HomeContentForm({ content, sections, ownerId, notice, error }: HomeContentFormProps) {
  const heroContent = sectionOf(content, "hero");
  const brandStory = sectionOf(content, "brandStory");
  const finalCta = sectionOf(content, "finalCta");
  const processItems = listOf(content, "process");
  const testimonialItems = listOf(content, "testimonials");
  const galleryImages = listOf(content, "gallery").map((item) => item.imagen).filter(Boolean);

  return (
    <AdminPanel>
      <AdminPageHeader
        eyebrow="Contenido de la tienda"
        title="Tienda web"
        description="Editá los textos y las imágenes de la portada."
      />
      <AdminNotice notice={notice} error={error} />
      <div className="space-y-8">
        <FormCard title="Portada" description="Título, texto e imagen principal de la portada. La disposición visual se define en el diseño de la tienda.">
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="hero" />
            <AdminField label="Título" name="titulo" defaultValue={heroContent.titulo} required />
            <AdminTextArea label="Texto" name="contenido" defaultValue={heroContent.contenido} rows={3} />
            <ImageUploader
              target="home"
              ownerId={ownerId}
              section="hero"
              multiple={false}
              legend="Imagen principal"
              initialUrls={heroContent.imagen ? [heroContent.imagen] : []}
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar portada" /></div>
          </form>
        </FormCard>

        <FormCard title="Historia de marca" description="Título, texto e imagen de la sección «Nuestra historia»." action={sectionToggle(sections, "show_historia", "Mostrar en la tienda")}>
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="brandStory" />
            <AdminField label="Título" name="titulo" defaultValue={brandStory.titulo} required />
            <AdminTextArea
              label="Texto (separá los párrafos con una línea en blanco)"
              name="contenido"
              defaultValue={brandStory.contenido}
              rows={8}
            />
            <ImageUploader
              target="home"
              ownerId={ownerId}
              section="brandStory"
              multiple={false}
              legend="Imagen de la sección"
              initialUrls={brandStory.imagen ? [brandStory.imagen] : []}
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar historia de marca" /></div>
          </form>
        </FormCard>

        <FormCard title="Proceso" description="Hasta 6 pasos de «Cómo trabajamos», en orden." action={sectionToggle(sections, "show_proceso", "Mostrar en la tienda")}>
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="process" />
            <HomeContentItemsEditor
              ownerId={ownerId}
              initialItems={processItems}
              maxItems={6}
              itemNoun="Paso"
              tituloLabel="Título del paso"
              contenidoLabel="Descripción"
              section="process"
              showImage
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar proceso" /></div>
          </form>
        </FormCard>

        <FormCard
          title="Testimonios"
          description="Hasta 12 testimonios: el nombre encabeza la cita."
          action={
            <div className="space-y-2">
              {sectionToggle(sections, "show_testimonios", "Mostrar en la tienda")}
              {sectionToggle(
                sections,
                "show_puntuaciones",
                "Mostrar puntuaciones",
                "Oculta las estrellas de todos los testimonios; conserva las puntuaciones guardadas.",
              )}
            </div>
          }
        >
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="testimonials" />
            <HomeContentItemsEditor
              ownerId={ownerId}
              initialItems={testimonialItems}
              maxItems={12}
              itemNoun="Testimonio"
              tituloLabel="Nombre"
              contenidoLabel="Testimonio"
              section="testimonials"
              showImages
              showRating
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar testimonios" /></div>
          </form>
        </FormCard>

        <FormCard title="Galería" description="Hasta 30 imágenes; el orden en que cargás es el orden que se muestra." action={sectionToggle(sections, "show_galeria", "Mostrar en la tienda")}>
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="gallery" />
            <ImageUploader
              target="home"
              ownerId={ownerId}
              section="gallery"
              multiple
              legend="Imágenes de la galería"
              initialUrls={galleryImages}
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar galería" /></div>
          </form>
        </FormCard>

        <FormCard title="Llamado final" description="Título y texto de la sección de contacto al final de la portada." action={sectionToggle(sections, "show_contacto", "Mostrar en la tienda")}>
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="finalCta" />
            <AdminField label="Título" name="titulo" defaultValue={finalCta.titulo} required />
            <AdminTextArea label="Texto" name="contenido" defaultValue={finalCta.contenido} rows={3} />
            {/* No uploader: the public finalCta never renders an image. Keeps the stored value intact on save. */}
            <input type="hidden" name="image_url" defaultValue={finalCta.imagen} />
            <div className="flex justify-end"><AdminSubmit label="Guardar llamado final" /></div>
          </form>
        </FormCard>

        <FormCard title="Promociones" description="Las ofertas del carrusel de la portada. El contenido se edita en la pestaña Promociones." action={sectionToggle(sections, "show_promociones", "Mostrar en la tienda")} />

        <FormCard title="Productos destacados" description="La grilla de productos marcados como destacados en el catálogo." action={sectionToggle(sections, "show_destacados", "Mostrar en la tienda")} />

        <FormCard title="Datos del negocio" description="Los horarios de atención y la dirección. El contenido se edita en la pestaña Negocio." action={sectionToggle(sections, "show_negocio", "Mostrar en la tienda")} />
      </div>
    </AdminPanel>
  );
}
