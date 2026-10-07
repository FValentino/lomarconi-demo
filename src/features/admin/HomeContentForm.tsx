import type { ReactNode } from "react";
import { updateHomeContentSectionAction } from "@/app/admin/actions";
import type { HomeContentSectionData } from "@/backend/types/home-content.type";
import { AdminField, AdminNotice, AdminPageHeader, AdminPanel, AdminSubmit, AdminTextArea } from "@/features/admin/AdminComponents";
import { ImageUploader } from "@/features/admin/image-upload/ImageUploader";
import { HomeContentItemsEditor, type HomeContentItem } from "@/features/admin/HomeContentItemsEditor";

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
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
    return {
      titulo: asString(item?.titulo),
      contenido: asString(item?.contenido),
      imagen: asString(item?.imagen),
    };
  });
}

function FormCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="max-w-3xl rounded-lg border border-ink/15 p-5">
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <p className="mt-1 text-sm text-ink/70">{description}</p>
      {children}
    </section>
  );
}

interface HomeContentFormProps {
  content: Record<string, unknown>;
  ownerId: string;
  notice?: string;
  error?: string;
}

export function HomeContentForm({ content, ownerId, notice, error }: HomeContentFormProps) {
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
        description="Editá los textos y las imágenes de la portada. La imagen principal (hero) se mantiene fija en el código."
      />
      <AdminNotice notice={notice} error={error} />
      <div className="space-y-8">
        <FormCard title="Historia de marca" description="Título, texto e imagen de la sección «Nuestra historia».">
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
              multiple={false}
              legend="Imagen de la sección"
              initialUrls={brandStory.imagen ? [brandStory.imagen] : []}
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar historia de marca" /></div>
          </form>
        </FormCard>

        <FormCard title="Proceso" description="Hasta 6 pasos de «Cómo trabajamos», en orden.">
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="process" />
            <HomeContentItemsEditor
              ownerId={ownerId}
              initialItems={processItems}
              maxItems={6}
              itemNoun="Paso"
              tituloLabel="Título del paso"
              contenidoLabel="Descripción"
              showImage
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar proceso" /></div>
          </form>
        </FormCard>

        <FormCard title="Testimonios" description="Hasta 12 testimonios: el nombre encabeza la cita.">
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="testimonials" />
            <HomeContentItemsEditor
              ownerId={ownerId}
              initialItems={testimonialItems}
              maxItems={12}
              itemNoun="Testimonio"
              tituloLabel="Nombre"
              contenidoLabel="Testimonio"
              showImage={false}
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar testimonios" /></div>
          </form>
        </FormCard>

        <FormCard title="Galería" description="Hasta 30 imágenes; el orden en que cargás es el orden que se muestra.">
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="gallery" />
            <ImageUploader
              target="home"
              ownerId={ownerId}
              multiple
              legend="Imágenes de la galería"
              initialUrls={galleryImages}
            />
            <div className="flex justify-end"><AdminSubmit label="Guardar galería" /></div>
          </form>
        </FormCard>

        <FormCard title="Llamado final" description="Título y texto de la sección de contacto al final de la portada.">
          <form action={updateHomeContentSectionAction} className="mt-4 space-y-4">
            <input type="hidden" name="section" value="finalCta" />
            <AdminField label="Título" name="titulo" defaultValue={finalCta.titulo} required />
            <AdminTextArea label="Texto" name="contenido" defaultValue={finalCta.contenido} rows={3} />
            {/* No uploader: the public finalCta never renders an image. Keeps the stored value intact on save. */}
            <input type="hidden" name="image_url" defaultValue={finalCta.imagen} />
            <div className="flex justify-end"><AdminSubmit label="Guardar llamado final" /></div>
          </form>
        </FormCard>
      </div>
    </AdminPanel>
  );
}
