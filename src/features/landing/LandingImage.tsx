import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

export type LandingImageSrc = StaticImageData | string;

interface LandingImageProps {
  src: LandingImageSrc;
  alt: string;
  /** CSS aspect ratio ("4/5", "3/2"...). Only used to derive width/height for remote URLs. */
  aspect: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  priority?: boolean;
}

const REMOTE_BASE_WIDTH = 1200;

// Remote URLs carry no intrinsic size, so next/image needs explicit dimensions. The aspect
// ratio the caller already resolved (static default or section default) supplies the ratio;
// object-fit on the caller's classes keeps the bitmap from distorting.
function dimensionsFor(aspect: string): { width: number; height: number } {
  const match = /^(\d+)\s*\/\s*(\d+)$/.exec(aspect.trim());
  const ratio = match ? Number(match[2]) / Number(match[1]) : 5 / 4;
  return { width: REMOTE_BASE_WIDTH, height: Math.max(1, Math.round(REMOTE_BASE_WIDTH * ratio)) };
}

export function LandingImage({ src, alt, aspect, className, style, sizes, priority }: LandingImageProps) {
  const remote = typeof src === "string";
  const remoteDimensions = remote ? dimensionsFor(aspect) : null;

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      style={style}
      sizes={sizes}
      priority={priority}
      unoptimized={remote}
      width={remoteDimensions?.width}
      height={remoteDimensions?.height}
    />
  );
}
