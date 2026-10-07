"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeItem = activeIndex === null ? null : items[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  function showPrevious() {
    setActiveIndex((index) =>
      index === null ? items.length - 1 : (index - 1 + items.length) % items.length,
    );
  }

  function showNext() {
    setActiveIndex((index) =>
      index === null ? 0 : (index + 1) % items.length,
    );
  }

  function handleViewerKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  }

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
              className="relative left-1/2 block w-[104%] -translate-x-1/2 rounded-sm border border-black/5 bg-[#fffdf8] p-1.5 pb-5 text-left shadow-[0_6px_12px_rgba(48,35,25,0.18)] transition-transform duration-300 ease-in-out hover:z-50 hover:scale-105 focus-visible:z-50 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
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

      <dialog
        ref={dialogRef}
        aria-label="Visor de imágenes de la galería"
        className="m-auto max-h-[96dvh] max-w-[96vw] overflow-visible bg-transparent p-0 text-ink backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleViewerKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveIndex(null);
        }}
      >
        {activeItem && activeIndex !== null ? (
          <div className="relative flex max-h-[96dvh] max-w-[96vw] items-center justify-center gap-2 px-1 pt-12 sm:gap-4 sm:px-2">
            <button
              type="button"
              aria-label="Ver imagen anterior"
              title="Imagen anterior"
              onClick={showPrevious}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#fffdf8] text-3xl leading-none text-ink shadow-lg hover:bg-white sm:size-12"
            >
              <span aria-hidden="true">‹</span>
            </button>

            <figure className="min-w-0 rounded-sm border border-black/10 bg-[#fffdf8] p-2 pb-8 shadow-2xl sm:p-4 sm:pb-12">
              <LandingImage
                src={activeItem.src}
                alt={activeItem.alt}
                aspect={activeItem.aspect}
                className="mx-auto block max-h-[78dvh] w-auto max-w-[calc(96vw-7rem)] object-contain sm:max-w-[calc(96vw-10rem)]"
                sizes="(min-width: 640px) 75vw, 70vw"
                priority
              />
              <figcaption className="pt-2 text-center text-xs text-ink/70 sm:pt-3 sm:text-sm">
                {activeIndex + 1} / {items.length}
              </figcaption>
            </figure>

            <button
              type="button"
              aria-label="Ver imagen siguiente"
              title="Imagen siguiente"
              onClick={showNext}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#fffdf8] text-3xl leading-none text-ink shadow-lg hover:bg-white sm:size-12"
            >
              <span aria-hidden="true">›</span>
            </button>

            <button
              type="button"
              aria-label="Cerrar visor"
              title="Cerrar"
              onClick={() => setActiveIndex(null)}
              className="absolute right-2 top-2 flex size-10 items-center justify-center rounded-full bg-[#fffdf8] text-2xl leading-none text-ink shadow-lg hover:bg-white"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
