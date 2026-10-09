"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Section } from "@/shared/Section";
import type { PublicPromotion } from "@/features/landing/public-content";

export function Promociones({ promociones }: { promociones: PublicPromotion[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePromociones = promociones;
  const currentPromocion = activePromociones.length
    ? activePromociones[activeIndex % activePromociones.length]
    : null;

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + activePromociones.length) % activePromociones.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % activePromociones.length);
  }

  return (
    <Section
      headingId="promociones-heading"
      eyebrow="Novedades"
      title="Promociones"
      lead="Novedades y propuestas especiales de Abrazo de Oso."
      align="center"
      className="bg-secondary/20"
    >
      <div className="relative mx-auto w-[80vw] max-w-6xl">
        {currentPromocion ? (
          <article
            aria-label={`Promoción ${activeIndex + 1} de ${activePromociones.length}`}
            aria-roledescription="diapositiva"
            className={`grid min-h-64 overflow-hidden rounded-radius-card bg-background shadow-soft sm:min-h-80 ${currentPromocion.imageUrl ? "grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : "grid-cols-1"}`}
          >
            {currentPromocion.imageUrl ? (
              <div className="relative min-h-full">
                <Image
                  src={currentPromocion.imageUrl}
                  alt={currentPromocion.imageAlt}
                  fill
                  sizes="(min-width: 640px) 32vw, 35vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : null}
            <div className="flex flex-col items-start justify-center p-4 sm:p-10">
              <p className="text-xs font-medium uppercase text-ink/70 sm:text-sm">Oferta especial</p>
              {currentPromocion.discountPercent > 0 ? (
                <p className="mt-2 rounded-md bg-ink px-3 py-1.5 text-sm font-bold text-background">
                  {currentPromocion.discountPercent}% de descuento en productos seleccionados
                </p>
              ) : null}
              <h3 className="mt-2 font-display text-xl font-semibold text-ink sm:mt-3 sm:text-3xl">
                {currentPromocion.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80 sm:mt-4 sm:text-base">
                {currentPromocion.description}
              </p>
              {currentPromocion.detail ? (
                <p className="mt-2 text-xs text-ink/70 sm:mt-3 sm:text-sm">{currentPromocion.detail}</p>
              ) : null}
              <a
                href={currentPromocion.href}
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-radius-button bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:mt-6 sm:px-5 sm:text-base"
              >
                {currentPromocion.ctaText}
              </a>
            </div>
          </article>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-radius-card bg-background px-6 py-10 text-center shadow-soft sm:min-h-80 sm:px-10">
            <p className="font-display text-2xl font-semibold text-ink">
              Pronto compartiremos nuevas promociones.
            </p>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-ink/80">
              Mientras tanto, podés conocer nuestros productos y encontrar tu próximo abrazo.
            </p>
            <Link
              href="/catalogo"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-radius-button bg-primary px-5 py-2.5 font-medium text-on-primary transition-colors hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Ver catálogo
            </Link>
          </div>
        )}

        {activePromociones.length > 1 ? (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Ver promoción anterior"
              className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-background/95 text-2xl text-ink shadow-soft hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:-left-14"
            >
              <span aria-hidden="true">&#8592;</span>
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Ver promoción siguiente"
              className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink/20 bg-background/95 text-2xl text-ink shadow-soft hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:-right-14"
            >
              <span aria-hidden="true">&#8594;</span>
            </button>
            <div className="mt-5 flex items-center justify-center gap-1" role="group" aria-label="Elegir promoción">
              {activePromociones.map((promocion, index) => (
                <button
                  key={promocion.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ver promoción ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className="flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span
                    aria-hidden="true"
                    className={`size-2.5 rounded-full transition-colors ${index === activeIndex ? "bg-ink" : "bg-ink/30 hover:bg-ink/60"}`}
                  />
                </button>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </Section>
  );
}