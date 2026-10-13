export const homeContentSections = [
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
