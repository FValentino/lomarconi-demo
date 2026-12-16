"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { PrimaryButton, SecondaryButton } from "@/shared/Button";
import { hero } from "@/features/landing/data/copy";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicHero } from "@/features/landing/public-home-content";
import { resolveHeroVariant } from "@/features/landing/hero-variants";

interface HeroProps {
  content: PublicHero;
  variant: string;
  waHref: string | null;
}

interface HeroVariantProps {
  content: PublicHero;
  waHref: string | null;
}

function HeroCtas({ waHref }: { waHref: string | null }) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
      {hero.ctas(waHref).map((cta) =>
        cta.variant === "primary" ? (
          <PrimaryButton key={cta.label} href={cta.href}>
            {cta.label}
          </PrimaryButton>
        ) : (
          <SecondaryButton key={cta.label} href={cta.href}>
            {cta.label}
          </SecondaryButton>
        ),
      )}
    </div>
  );
}

function HeroHeading({ title }: { title: string }) {
  return (
    <h1
      id="hero-heading"
      className="font-display text-4xl font-medium leading-[1.02] text-ink sm:text-5xl lg:text-6xl"
    >
      {title}
    </h1>
  );
}

function SplitPhotoHero({ content, waHref }: HeroVariantProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100vh-113px-35.5px)] items-center overflow-hidden"
    >
      <LandingImage
        src={content.image.src}
        alt={content.image.alt}
        aspect={content.image.aspect}
        className="absolute inset-0 size-full object-cover object-[62%_20%] sm:object-[58%_28%]"
        priority
      />

      {/* Velo suave a la izquierda para mejorar contraste sobre la foto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f7f3ee]/90 via-[#f7f3ee]/65 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
        <div className="max-w-xl">
          <p className="mb-3 text-sm font-medium text-ink sm:text-base">
            Vestidos a medida · Novias, quinceañeras y egresadas
          </p>
          <HeroHeading title={content.titulo} />
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/85 sm:text-base">
            {content.contenido}
          </p>
          <HeroCtas waHref={waHref} />
        </div>
      </div>
    </section>
  );
}


function CenteredHero({ content, waHref }: HeroVariantProps) {
  return (
    <section aria-labelledby="hero-heading" className="hero-pastel relative isolate overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:py-20">
        <p className="text-sm font-medium text-ink">Vestidos a medida para momentos únicos</p>
        <HeroHeading title={content.titulo} />
        <p className="max-w-2xl text-lg leading-relaxed text-ink/80">{content.contenido}</p>
        <HeroCtas waHref={waHref} />
        <LandingImage
          src={content.image.src}
          alt={content.image.alt}
          aspect={content.image.aspect}
          className="mt-6 h-auto max-h-[38rem] w-full max-w-3xl object-cover shadow-soft"
          priority
        />
      </div>
    </section>
  );
}

function MinimalHero({ content, waHref }: HeroVariantProps) {
  return (
    <section aria-labelledby="hero-heading" className="hero-pastel relative isolate overflow-hidden">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="text-sm font-medium text-ink">Vestidos a medida para momentos únicos</p>
        <HeroHeading title={content.titulo} />
        <p className="max-w-2xl text-lg leading-relaxed text-ink/80">{content.contenido}</p>
        <HeroCtas waHref={waHref} />
      </div>
    </section>
  );
}

export function Hero({ content, variant, waHref }: HeroProps) {
  const resolved = resolveHeroVariant(variant);
  if (resolved === "centered") return <CenteredHero content={content} waHref={waHref} />;
  if (resolved === "minimal") return <MinimalHero content={content} waHref={waHref} />;
  return <SplitPhotoHero content={content} waHref={waHref} />;
}
