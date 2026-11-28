import { isSafeImageUrl } from "@/backend/validation/input";
import { testimonials as staticTestimonials } from "@/features/landing/data/testimonials";

export interface PublicTestimonial {
  id: string;
  name: string;
  quote: string;
  initials: string;
  rating: number | null;
  image: string | null;
  images: string[];
}

const defaultTestimonials: PublicTestimonial[] = staticTestimonials.map((item) => {
  const image = safeImage(item.image);
  return {
    id: item.id,
    name: item.name,
    quote: item.quote,
    initials: item.initials,
    rating: item.rating ?? null,
    image,
    images: image ? [image] : [],
  };
});

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asList(value: unknown): unknown[] | null {
  return Array.isArray(value) ? value : null;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asRating(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 5 ? value : null;
}

function safeImage(value: unknown): string | null {
  const url = asString(value).trim();
  return url && isSafeImageUrl(url) ? url : null;
}

function safeImages(value: unknown): string[] {
  const list = asList(value);
  if (!list) return [];
  return list.slice(0, 12).flatMap((entry) => {
    const url = safeImage(entry);
    return url ? [url] : [];
  });
}

function initialsFrom(name: string): string {
  const initials = name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("");
  return initials.toUpperCase() || "?";
}

export function normalizeTestimonials(content: Record<string, unknown>): PublicTestimonial[] {
  const section = asList(content.testimonials);
  if (!section || section.length === 0) return defaultTestimonials;

  const items = section.slice(0, 12).flatMap((raw, index) => {
    const record = asRecord(raw);
    const name = asString(record?.titulo).trim();
    const quote = asString(record?.contenido).trim();
    if (!name || !quote) return [];
    const image = safeImage(record?.imagen);
    const images = safeImages(record?.imagenes);
    return [{
      id: `t-${index + 1}`,
      name,
      quote,
      initials: initialsFrom(name),
      rating: asRating(record?.puntuacion),
      image,
      images,
    }];
  });
  return items.length > 0 ? items : defaultTestimonials;
}
