"use client";

import { useState } from "react";
import { LandingImage } from "@/features/landing/LandingImage";
import { PhotoLightbox, type PhotoLightboxItem } from "@/shared/PhotoLightbox";

export function NightGallery({ items }: { items: PhotoLightboxItem[] }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {items.map((item, position) => (
          <li key={item.id}>
            <button type="button" onClick={() => setIndex(position)} aria-label={`Ampliar foto: ${item.alt}`} className="block w-full bg-surface p-2">
              <LandingImage src={item.src} alt={item.alt} aspect={item.aspect} className="aspect-[4/5] w-full object-cover" sizes="(min-width: 1024px) 30vw, 46vw" />
            </button>
          </li>
        ))}
      </ul>
      <PhotoLightbox items={items} initialIndex={index} onIndexChange={setIndex} />
    </>
  );
}
