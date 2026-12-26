"use client";

import { useState } from "react";
import { Reveal } from "@/shared/use-reveal";
import { PhotoLightbox, type PhotoLightboxItem } from "@/shared/PhotoLightbox";
import { LandingImage } from "@/features/landing/LandingImage";

export function LaNocheGallery({ items }: { items: PhotoLightboxItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <Reveal className="mt-10">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-surface p-1.5 shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:p-2"
                aria-label={`Abrir foto ${index + 1}`}
              >
                <LandingImage
                  src={item.src}
                  alt={item.alt}
                  aspect={item.aspect}
                  className="size-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.02]"
                  sizes="(min-width: 1024px) 30vw, 46vw"
                />
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      <PhotoLightbox
        items={items}
        initialIndex={activeIndex}
        onIndexChange={setActiveIndex}
        ariaLabel="Fotos de la noche de las clientas"
      />
    </>
  );
}
