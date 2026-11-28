"use client";

import { useState } from "react";
import { LandingImage } from "@/features/landing/LandingImage";
import { PhotoLightbox, type PhotoLightboxItem } from "@/shared/PhotoLightbox";

interface TestimonialPhotoStripProps {
  name: string;
  photos: string[];
}

const VISIBLE_THUMBS = 4;

export function TestimonialPhotoStrip({ name, photos }: TestimonialPhotoStripProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items: PhotoLightboxItem[] = photos.map((src, index) => ({
    id: `photo-${index + 1}`,
    src,
    alt: `Foto ${index + 1} de ${name}`,
    aspect: "1/1",
  }));
  const buttonClass = "grid size-11 shrink-0 place-items-center overflow-hidden rounded-radius-button border border-ink/10 bg-secondary/40 text-xs font-semibold text-ink hover:bg-secondary/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

  if (items.length === 0) return null;

  return (
    <>
      <ul className="mt-4 flex list-none flex-wrap justify-center gap-2">
        {items.slice(0, VISIBLE_THUMBS).map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-label={`Ver foto ${index + 1} de ${items.length} de ${name}`}
              onClick={() => setActiveIndex(index)}
              className={buttonClass}
            >
              <LandingImage
                src={item.src}
                alt=""
                aspect="1/1"
                className="size-11 object-cover"
                sizes="44px"
              />
            </button>
          </li>
        ))}
        {items.length > VISIBLE_THUMBS ? (
          <li>
            <button
              type="button"
              aria-label={`Ver foto ${VISIBLE_THUMBS + 1} de ${items.length} de ${name}`}
              onClick={() => setActiveIndex(VISIBLE_THUMBS)}
              className={buttonClass}
            >
              +{items.length - VISIBLE_THUMBS}
            </button>
          </li>
        ) : null}
      </ul>
      <PhotoLightbox
        items={items}
        initialIndex={activeIndex}
        onIndexChange={setActiveIndex}
        ariaLabel={`Fotos de ${name}`}
      />
    </>
  );
}
