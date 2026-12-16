export const homeContentSections = [
  "hero",
  "brandStory",
  "process",
  "testimonials",
  "gallery",
  "finalCta",
] as const;

export type HomeContentSection = (typeof homeContentSections)[number];

/** Shape of every editable section entry as stored under `content` in the jsonb column. */
export interface HomeContentSectionData {
  titulo: string;
  contenido: string;
  imagen: string;
  /** Up to 12 photos; testimonials render them as a thumbnail strip. */
  imagenes?: string[];
  /** 1–5 star rating; only meaningful for testimonials. */
  puntuacion?: number;
}

export interface HomeContentDTO {
  content: Record<string, unknown>;
  updated_at: Date | null;
}

/** One-section-at-a-time update: the admin form submits exactly this. */
export interface HomeContentSectionUpdate {
  section: HomeContentSection;
  data: unknown;
}
