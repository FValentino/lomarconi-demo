"use client";

import { useState } from "react";
import { PhotoLightbox } from "@/shared/PhotoLightbox";
import { Reveal } from "@/shared/use-reveal";
import { LandingImage, type LandingImageSrc } from "@/features/landing/LandingImage";

export interface GalleryScatterItem {
  id: string;
  src: LandingImageSrc;
  alt: string;
  aspect: string;
}

interface GalleryPhotoScatterProps {
  items: GalleryScatterItem[];
}

const scatterTransforms = [
  "translate(-3px, 10px) rotate(-3deg)",
  "translate(3px, -6px) rotate(2deg)",
  "translate(-1px, 13px) rotate(-2deg)",
  "translate(3px, -8px) rotate(3deg)",
  "translate(-3px, 7px) rotate(-2deg)",
  "translate(2px, -10px) rotate(2deg)",
  "translate(-3px, 6px) rotate(-3deg)",
  "translate(3px, 11px) rotate(2deg)",
  "translate(-2px, -7px) rotate(-2deg)",
  "translate(3px, 8px) rotate(3deg)",
  "translate(-3px, -9px) rotate(-2deg)",
  "translate(2px, 11px) rotate(2deg)",
  "translate(-3px, -5px) rotate(-3deg)",
  "translate(3px, 9px) rotate(2deg)",
  "translate(-2px, -7px) rotate(-2deg)",
];

export function GalleryPhotoScatter({ items }: GalleryPhotoScatterProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <Reveal
        as="ul"
        className="grid list-none grid-cols-[repeat(3,minmax(0,28vw))] items-start justify-center gap-x-0 gap-y-0 pb-12 pt-2 sm:grid-cols-[repeat(4,minmax(0,11rem))] lg:grid-cols-[repeat(5,minmax(0,11rem))]"
      >
        {items.map((item, index) => (
          <li key={item.id} className="relative -mb-14 min-w-0 sm:-mb-16 lg:-mb-20">
            <button
              type="button"
              aria-label={`Ampliar imagen ${index + 1} de ${items.length}`}
              onClick={() => setActiveIndex(index)}
              className="relative left-1/2 block w-[104%] -translate-x-1/2 rounded-sm border border-black/5 bg-surface p-1.5 pb-5 text-left shadow-[0_6px_12px_rgba(48,35,25,0.18)] transition-transform duration-300 ease-in-out hover:z-50 hover:scale-105 focus-visible:z-50 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              style={{
                transform: scatterTransforms[index % scatterTransforms.length],
                zIndex: (index * 7) % items.length + 1,
              }}
            >
              <LandingImage
                src={item.src}
                alt={item.alt}
                aspect={item.aspect}
                className="aspect-[4/5] w-full object-cover"
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              />
            </button>
          </li>
        ))}
      </Reveal>

      <PhotoLightbox
        items={items}
        initialIndex={activeIndex}
        onIndexChange={setActiveIndex}
        ariaLabel="Visor de imágenes de la galería"
      />
    </>
  );
}
