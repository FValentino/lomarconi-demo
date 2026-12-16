import type { LandingImageData } from "@/features/landing/public-home-content";
import type { StorefrontMedia } from "@/storefront/types";

interface StaticImageSource {
  src: string;
}

function resolveMediaSrc(src: LandingImageData["src"]): string {
  if (typeof src === "string") return src;
  const staticSrc = (src as StaticImageSource).src;
  return typeof staticSrc === "string" ? staticSrc : "";
}

export function imageMedia(image: LandingImageData): StorefrontMedia {
  return {
    type: "image",
    src: resolveMediaSrc(image.src),
    alt: image.alt,
    aspect: image.aspect,
  };
}
