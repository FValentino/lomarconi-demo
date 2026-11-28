"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { LandingImage, type LandingImageSrc } from "@/features/landing/LandingImage";

export interface PhotoLightboxItem {
  id: string;
  src: LandingImageSrc;
  alt: string;
  aspect: string;
}

interface PhotoLightboxProps {
  items: PhotoLightboxItem[];
  initialIndex: number | null;
  onIndexChange: (index: number | null) => void;
  ariaLabel?: string;
}

export function PhotoLightbox({
  items,
  initialIndex,
  onIndexChange,
  ariaLabel = "Visor de fotos",
}: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeItem = initialIndex === null ? null : items[initialIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (initialIndex !== null && !dialog.open) dialog.showModal();
    if (initialIndex === null && dialog.open) dialog.close();
  }, [initialIndex]);

  function close() {
    onIndexChange(null);
  }

  function showPrevious() {
    onIndexChange(initialIndex === null ? items.length - 1 : (initialIndex - 1 + items.length) % items.length);
  }

  function showNext() {
    onIndexChange(initialIndex === null ? 0 : (initialIndex + 1) % items.length);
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
    <dialog
      ref={dialogRef}
      aria-label={ariaLabel}
      className="m-auto max-h-[96dvh] max-w-[96vw] overflow-visible bg-transparent p-0 text-ink backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      onClose={close}
      onKeyDown={handleViewerKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      {activeItem && initialIndex !== null ? (
        <div className="relative flex max-h-[96dvh] max-w-[96vw] items-center justify-center gap-2 px-1 pt-12 sm:gap-4 sm:px-2">
          <button
            type="button"
            aria-label="Ver imagen anterior"
            title="Imagen anterior"
            onClick={showPrevious}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-3xl leading-none text-ink shadow-lg hover:bg-white sm:size-12"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <figure className="min-w-0 rounded-sm border border-black/10 bg-surface p-2 pb-8 shadow-2xl sm:p-4 sm:pb-12">
            <LandingImage
              src={activeItem.src}
              alt={activeItem.alt}
              aspect={activeItem.aspect}
              className="mx-auto block max-h-[78dvh] w-auto max-w-[calc(96vw-7rem)] object-contain sm:max-w-[calc(96vw-10rem)]"
              sizes="(min-width: 640px) 75vw, 70vw"
              priority
            />
            <figcaption className="pt-2 text-center text-xs text-ink/70 sm:pt-3 sm:text-sm">
              {initialIndex + 1} / {items.length}
            </figcaption>
          </figure>

          <button
            type="button"
            aria-label="Ver imagen siguiente"
            title="Imagen siguiente"
            onClick={showNext}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-3xl leading-none text-ink shadow-lg hover:bg-white sm:size-12"
          >
            <span aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            aria-label="Cerrar visor"
            title="Cerrar"
            onClick={close}
            className="absolute right-2 top-2 flex size-10 items-center justify-center rounded-full bg-surface text-2xl leading-none text-ink shadow-lg hover:bg-white"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
