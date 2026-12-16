import { AppError } from "@/backend/errors/app-error";
import {
  homeContentSections,
  type HomeContentSection,
  type HomeContentSectionData,
  type HomeContentSectionUpdate,
} from "@/backend/types/home-content.type";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function singletonFrom(formData: FormData): HomeContentSectionData {
  return {
    titulo: text(formData, "titulo"),
    contenido: String(formData.get("contenido") ?? ""),
    imagen: text(formData, "image_url"),
  };
}

function galleryFrom(formData: FormData): HomeContentSectionData[] {
  return String(formData.get("image_urls") ?? "")
    .split(/\r?\n/)
    .map((url) => url.trim())
    .filter(Boolean)
    .map((url) => ({ titulo: "", contenido: "", imagen: url }));
}

const MAX_IMAGES_PER_ITEM = 12;
const ROW_FIELD_PATTERN = /^item_(.+)_(titulo|contenido|imagenes|imagenes_representative|imagen|puntuacion)$/;
type RowField = "titulo" | "contenido" | "imagenes" | "imagenes_representative" | "imagen" | "puntuacion";

// Rows are named `item_{rowKey}_{field}` by the editor; iterating FormData keeps the visual
// order because React builds it from the DOM.
function listFrom(formData: FormData): HomeContentSectionData[] {
  const rows = new Map<string, HomeContentSectionData>();
  const representatives = new Map<string, string>();
  for (const [key, value] of formData.entries()) {
    const match = ROW_FIELD_PATTERN.exec(key);
    if (!match || typeof value !== "string") continue;
    const rowKey = match[1];
    const field = match[2] as RowField;
    const row = rows.get(rowKey) ?? { titulo: "", contenido: "", imagen: "" };
    if (field === "puntuacion") {
      const rating = value.trim();
      // An empty select must be omitted: z.coerce.number() turns "" into 0 and fails min(1).
      if (rating) row.puntuacion = Number(rating);
    } else if (field === "imagenes") {
      row.imagenes = value.split(/\r?\n/).map((url) => url.trim()).filter(Boolean)
        .slice(0, MAX_IMAGES_PER_ITEM);
    } else if (field === "imagenes_representative") {
      representatives.set(rowKey, value.trim());
    } else {
      row[field] = value;
    }
    rows.set(rowKey, row);
  }
  // The representative radio only reorders gallery photos; the profile photo has its own field.
  for (const [rowKey, representative] of representatives) {
    const row = rows.get(rowKey);
    const imagenes = row?.imagenes;
    if (!row || !imagenes) continue;
    const index = imagenes.indexOf(representative);
    if (index <= 0) continue;
    row.imagenes = [representative, ...imagenes.slice(0, index), ...imagenes.slice(index + 1)];
  }
  return [...rows.values()];
}

export function homeContentSectionInput(formData: FormData): HomeContentSectionUpdate {
  const section = text(formData, "section");
  if (!(homeContentSections as readonly string[]).includes(section)) {
    throw new AppError("VALIDATION_FAILED", "Sección inválida.", { expose: true });
  }
  const key = section as HomeContentSection;

  if (key === "hero" || key === "brandStory" || key === "finalCta") {
    return { section: key, data: singletonFrom(formData) };
  }
  if (key === "gallery") {
    return { section: key, data: galleryFrom(formData) };
  }
  return { section: key, data: listFrom(formData) };
}
