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

// Rows are named `item_{rowKey}_{field}` by the editor; iterating FormData keeps the visual
// order because React builds it from the DOM.
function listFrom(formData: FormData): HomeContentSectionData[] {
  const rows = new Map<string, HomeContentSectionData>();
  for (const [key, value] of formData.entries()) {
    const match = /^item_(.+)_(titulo|contenido|imagen)$/.exec(key);
    if (!match || typeof value !== "string") continue;
    const row = rows.get(match[1]) ?? { titulo: "", contenido: "", imagen: "" };
    row[match[2] as keyof HomeContentSectionData] = value;
    rows.set(match[1], row);
  }
  return [...rows.values()];
}

export function homeContentSectionInput(formData: FormData): HomeContentSectionUpdate {
  const section = text(formData, "section");
  if (!(homeContentSections as readonly string[]).includes(section)) {
    throw new AppError("VALIDATION_FAILED", "Sección inválida.", { expose: true });
  }
  const key = section as HomeContentSection;

  if (key === "brandStory" || key === "finalCta") {
    return { section: key, data: singletonFrom(formData) };
  }
  if (key === "gallery") {
    return { section: key, data: galleryFrom(formData) };
  }
  return { section: key, data: listFrom(formData) };
}
