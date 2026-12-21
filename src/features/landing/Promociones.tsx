"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Section } from "@/shared/Section";
import type { PublicPromotion } from "@/features/landing/public-content";

interface PromocionesProps {
  promociones: PublicPromotion[];
  cupoNotice: { title: string; description: string } | null;
  waHref: string | null;
  tone?: "default" | "nude" | "cream";
}

function CupoNotice({ notice, waHref }: { notice: NonNullable<PromocionesProps["cupoNotice"]>; waHref: string | null }) {
  return (
    <div className="border border-ink/10 bg-secondary/50 px-6 py-12 text-ink sm:px-12 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-ink/65">Disponibilidad</p>
      <h3 className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[0.95] tracking-[-0.02em] sm:text-5xl">{notice.title}</h3>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80">{notice.description}</p>
      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 items-center justify-center border border-primary bg-primary px-6 py-3 font-medium text-on-primary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          Pedí tu entrevista
        </a>
      ) : null}
    </div>
  );
}

export function Promociones({ promociones, cupoNotice, waHref, tone = "nude" }: PromocionesProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const hasMultiple = promociones.length > 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const reduced = media.matches;
      setReducedMotion(reduced);
      setIsPlaying(!reduced && promociones.length > 1);
    };
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, [promociones.length]);

  useEffect(() => {
    if (!isPlaying || reducedMotion || !hasMultiple) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % promociones.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isPlaying, promociones.length, reducedMotion]);

  function showPrevious() {
    setIsPlaying(false);
    setActiveIndex((index) => (index - 1 + promociones.length) % promociones.length);
  }

  function showNext() {
    setIsPlaying(false);
    setActiveIndex((index) => (index + 1) % promociones.length);
  }

  if (promociones.length === 0) {
    if (!cupoNotice) return null;
    return (
      <Section
        headingId="promociones-heading"
        eyebrow="Disponibilidad"
        title="Cupos del atelier"
        align="center"
        tone={tone}
      >
        <CupoNotice notice={cupoNotice} waHref={waHref} />
      </Section>
    );
  }

  const current = promociones[activeIndex % promociones.length];

  return (
    <Section
      headingId="promociones-heading"
      eyebrow="Novedades"
      title="Novedades del atelier"
      lead="Avisos y fechas a tener en cuenta."
      align="center"
      tone={tone}
    >
      <div className="relative mx-auto w-full max-w-3xl">
        <article
          aria-label={`Aviso ${activeIndex + 1} de ${promociones.length}`}
          aria-roledescription="diapositiva"
          className={`grid overflow-hidden border border-ink/10 bg-background ${
            current.imageUrl ? "grid-cols-1 sm:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)]" : "grid-cols-1"
          }`}
        >
          {current.imageUrl ? (
            <div className="relative mx-auto aspect-[4/5] min-h-48 w-full max-w-[16rem] sm:min-h-0 sm:max-w-none">
              <Image
                src={current.imageUrl}
                alt={current.imageAlt}
                fill
                sizes="(min-width: 640px) 20vw, 64vw"
                className="object-cover"
                unoptimized
              />
            </div>
          ) : null}
          <div className="flex flex-col items-start justify-center p-5 sm:p-10">
            <p className="text-sm font-medium text-ink/65">Aviso</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">{current.description}</p>
            {current.detail ? (
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{current.detail}</p>
            ) : null}
            <Link
              href={current.href}
              className="mt-6 inline-flex min-h-11 items-center justify-center border-b border-ink pb-1 text-sm font-medium text-ink"
            >
              {current.ctaText}
            </Link>
          </div>
        </article>

        {hasMultiple ? (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3" role="group" aria-label="Controles de avisos">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Ver aviso anterior"
              className="absolute left-1 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-ink/20 bg-background text-2xl text-ink sm:-left-14"
            >
              <span aria-hidden="true">&#8592;</span>
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Ver aviso siguiente"
              className="absolute right-1 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-ink/20 bg-background text-2xl text-ink sm:-right-14"
            >
              <span aria-hidden="true">&#8594;</span>
            </button>
            {promociones.map((promotion, index) => (
              <button
                key={promotion.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex(index);
                }}
                aria-label={`Ver aviso ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className="inline-flex size-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span
                  aria-hidden="true"
                  className={`size-2.5 ${index === activeIndex ? "bg-primary" : "bg-ink/30"}`}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setIsPlaying((playing) => !playing)}
              disabled={reducedMotion}
              aria-label={
                reducedMotion
                  ? "Autoplay desactivado por preferencias de movimiento"
                  : isPlaying
                    ? "Pausar avisos automáticos"
                    : "Reanudar avisos automáticos"
              }
              aria-pressed={isPlaying && !reducedMotion}
              className="inline-flex min-h-11 items-center justify-center border border-ink/25 bg-background px-4 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50"
            >
              {reducedMotion ? "Movimiento reducido" : isPlaying ? "Pausar" : "Reanudar"}
            </button>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
