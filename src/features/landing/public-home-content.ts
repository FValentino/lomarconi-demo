import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import type { StaticImageData } from "next/image";
import { HomeContentService } from "@/backend/services/home-content.service";
import { lookupCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";
import { isSafeImageUrl } from "@/backend/validation/input";
import {
  brandStory as brandStoryCopy,
  finalCta as finalCtaCopy,
  processSteps,
} from "@/features/landing/data/copy";
import { testimonials as staticTestimonials } from "@/features/landing/data/testimonials";
import { gallery as staticGallery } from "@/features/landing/data/gallery";
import { brandHistoryImage, howWeWorkImages } from "@/features/landing/images";

export type LandingImageSrc = StaticImageData | string;

export interface LandingImageData {
  src: LandingImageSrc;
  alt: string;
  aspect: string;
}

export interface PublicBrandStory {
  titulo: string;
  contenido: string;
  image: LandingImageData;
}

export interface PublicProcessStep {
  id: string;
  step: string;
  stepName: string;
  titulo: string;
  contenido: string;
  image: LandingImageData;
}

export interface PublicTestimonial {
  id: string;
  name: string;
  quote: string;
  initials: string;
}

export interface PublicGalleryItem {
  id: string;
  src: LandingImageSrc;
  alt: string;
  aspect: string;
}

export interface PublicFinalCta {
  titulo: string;
  contenido: string;
}

export interface PublicHomeContent {
  brandStory: PublicBrandStory;
  process: PublicProcessStep[];
  testimonials: PublicTestimonial[];
  gallery: PublicGalleryItem[];
  finalCta: PublicFinalCta;
}

const defaultBrandStory: PublicBrandStory = {
  titulo: brandStoryCopy.title,
  contenido: brandStoryCopy.body.join("\n\n"),
  image: brandHistoryImage,
};

const defaultProcess: PublicProcessStep[] = processSteps.map((step) => ({
  id: step.id,
  step: step.step,
  stepName: step.stepName,
  titulo: step.title,
  contenido: step.description,
  image: howWeWorkImages[step.id],
}));

const defaultTestimonials: PublicTestimonial[] = staticTestimonials.map((item) => ({
  id: item.id,
  name: item.name,
  quote: item.quote,
  initials: item.initials,
}));

const defaultGallery: PublicGalleryItem[] = staticGallery.map((item) => ({
  id: item.id,
  src: item.image.src,
  alt: item.image.alt,
  aspect: item.image.aspect,
}));

const defaultFinalCta: PublicFinalCta = {
  titulo: finalCtaCopy.heading,
  contenido: finalCtaCopy.subcopy,
};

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

/** Returns the stored URL only when it is a safe, non-empty image reference. */
function remoteSrc(value: unknown): string | null {
  const url = asString(value).trim();
  return url && isSafeImageUrl(url) ? url : null;
}

function firstNonBlank(...candidates: string[]): string {
  for (const candidate of candidates) {
    if (candidate.trim()) return candidate;
  }
  return "";
}

function stepFallback(index: number): PublicProcessStep {
  const template = processSteps[index % processSteps.length];
  return {
    id: `step-${index + 1}`,
    step: String(index + 1).padStart(2, "0"),
    stepName: `Paso ${index + 1}`,
    titulo: template.title,
    contenido: template.description,
    image: howWeWorkImages[template.id],
  };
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

function normalizeBrandStory(content: Record<string, unknown>): PublicBrandStory {
  const section = asRecord(content.brandStory);
  if (!section) return defaultBrandStory;
  const remote = remoteSrc(section.imagen);
  return {
    titulo: firstNonBlank(asString(section.titulo).trim(), defaultBrandStory.titulo),
    contenido: firstNonBlank(asString(section.contenido), defaultBrandStory.contenido),
    image: remote
      ? { src: remote, alt: defaultBrandStory.image.alt, aspect: defaultBrandStory.image.aspect }
      : defaultBrandStory.image,
  };
}

function normalizeProcess(content: Record<string, unknown>): PublicProcessStep[] {
  const section = asList(content.process);
  if (!section || section.length === 0) return defaultProcess;

  return section.slice(0, 6).map((raw, index) => {
    const record = asRecord(raw);
    const fallback = defaultProcess[index] ?? stepFallback(index);
    const remote = remoteSrc(record?.imagen);
    return {
      id: fallback.id,
      step: fallback.step,
      stepName: fallback.stepName,
      titulo: firstNonBlank(asString(record?.titulo).trim(), fallback.titulo),
      contenido: firstNonBlank(asString(record?.contenido), fallback.contenido),
      image: remote
        ? { src: remote, alt: fallback.image.alt, aspect: fallback.image.aspect }
        : fallback.image,
    };
  });
}

function normalizeTestimonials(content: Record<string, unknown>): PublicTestimonial[] {
  const section = asList(content.testimonials);
  if (!section || section.length === 0) return defaultTestimonials;

  const items = section.slice(0, 12).flatMap((raw, index) => {
    const record = asRecord(raw);
    const name = asString(record?.titulo).trim();
    const quote = asString(record?.contenido).trim();
    if (!name || !quote) return [];
    return [{ id: `t-${index + 1}`, name, quote, initials: initialsFrom(name) }];
  });
  return items.length > 0 ? items : defaultTestimonials;
}

function normalizeGallery(content: Record<string, unknown>): PublicGalleryItem[] {
  const section = asList(content.gallery);
  if (!section || section.length === 0) return defaultGallery;

  const items = section.slice(0, 30).flatMap((raw, index) => {
    const record = asRecord(raw);
    const src = remoteSrc(record?.imagen);
    if (!src) return [];
    const titulo = asString(record?.titulo).trim();
    return [{ id: `g-${index + 1}`, src, alt: titulo || `Imagen de galería ${index + 1}`, aspect: "4/5" }];
  });
  return items.length > 0 ? items : defaultGallery;
}

function normalizeFinalCta(content: Record<string, unknown>): PublicFinalCta {
  const section = asRecord(content.finalCta);
  if (!section) return defaultFinalCta;
  return {
    titulo: firstNonBlank(asString(section.titulo).trim(), defaultFinalCta.titulo),
    contenido: firstNonBlank(asString(section.contenido).trim(), defaultFinalCta.contenido),
  };
}

/** Merges stored sections over the static landing copy; a missing section falls back verbatim. */
export function normalizeHomeContent(content: Record<string, unknown>): PublicHomeContent {
  return {
    brandStory: normalizeBrandStory(content),
    process: normalizeProcess(content),
    testimonials: normalizeTestimonials(content),
    gallery: normalizeGallery(content),
    finalCta: normalizeFinalCta(content),
  };
}

// Zero-argument like getPublicBusinessInfo: React.cache keeps one query per request and lets the
// page fire it alongside the other readers without threading a tenant id through the signature.
export const getPublicHomeContent = cache(async (): Promise<PublicHomeContent> => {
  await connection();
  if (!process.env.DATABASE_URL) return normalizeHomeContent({});

  try {
    const { tenant, reachable } = await lookupCurrentTenant();
    // An unreachable database or a host with no store serves the static landing copy, the same
    // way the catalog, promotions and business-info readers degrade.
    if (!reachable || !tenant) return normalizeHomeContent({});

    const { content } = await withTenant(tenant.id, () => HomeContentService.get(tenant.id));
    return normalizeHomeContent(content);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[public-home-content] home content query failed, serving fallback: ${message}`, error);
    return normalizeHomeContent({});
  }
});
