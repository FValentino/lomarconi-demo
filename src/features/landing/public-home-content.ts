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
  hero as heroCopy,
  processSteps,
} from "@/features/landing/data/copy";
import { normalizeTestimonials, type PublicTestimonial } from "@/features/landing/normalize-testimonials";
import { demoHomeContent, isStorefrontDemoMode } from "@/storefront/demo";

export type LandingImageSrc = StaticImageData | string;

export interface LandingImageData {
  src: LandingImageSrc;
  alt: string;
  aspect: string;
}

export interface PublicHero {
  titulo: string;
  contenido: string;
  image: LandingImageData;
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

export type { PublicTestimonial } from "@/features/landing/normalize-testimonials";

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
  hero: PublicHero;
  brandStory: PublicBrandStory;
  process: PublicProcessStep[];
  testimonials: PublicTestimonial[];
  gallery: PublicGalleryItem[];
  finalCta: PublicFinalCta;
}

const PLACEHOLDER_IMAGE = "/placeholder-image.svg";

function placeholderImage(aspect: string): LandingImageData {
  return { src: PLACEHOLDER_IMAGE, alt: "Imagen de la tienda", aspect };
}

const defaultHero: PublicHero = {
  titulo: heroCopy.heading,
  contenido: heroCopy.subcopy,
  image: placeholderImage("4/5"),
};

const defaultBrandStory: PublicBrandStory = {
  titulo: brandStoryCopy.title,
  contenido: brandStoryCopy.body.join("\n\n"),
  image: { src: "/profile.jpeg", alt: "Lorena Marconi en su atelier", aspect: "4/5" },
};

const defaultProcess: PublicProcessStep[] = processSteps.map((step) => ({
  id: step.id,
  step: step.step,
  stepName: step.stepName,
  titulo: step.title,
  contenido: step.description,
  image: placeholderImage("3/2"),
}));

const defaultGallery: PublicGalleryItem[] = [];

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
    image: placeholderImage("3/2"),
  };
}

function normalizeHero(content: Record<string, unknown>): PublicHero {
  const section = asRecord(content.hero);
  if (!section) return defaultHero;
  const remote = remoteSrc(section.imagen);
  return {
    titulo: firstNonBlank(asString(section.titulo).trim(), defaultHero.titulo),
    contenido: firstNonBlank(asString(section.contenido), defaultHero.contenido),
    image: remote
      ? { src: remote, alt: defaultHero.image.alt, aspect: defaultHero.image.aspect }
      : defaultHero.image,
  };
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
    hero: normalizeHero(content),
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
  if (isStorefrontDemoMode) return demoHomeContent;
  if (!process.env.DATABASE_URL) {
    return isStorefrontDemoMode ? demoHomeContent : normalizeHomeContent({});
  }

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
