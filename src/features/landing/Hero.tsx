"use client";

import { PrimaryButton, SecondaryButton } from "@/shared/Button";
import { hero } from "@/features/landing/data/copy";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicHero } from "@/features/landing/public-home-content";
import { resolveHeroVariant } from "@/features/landing/hero-variants";

interface HeroProps {
  content: PublicHero;
  variant: string;
  waHref: string | null;
  showDemoBanner?: boolean;
}

interface HeroVariantProps {
  content: PublicHero;
  waHref: string | null;
  showDemoBanner: boolean;
}

function heroHeightClass(showDemoBanner: boolean): string {
  return showDemoBanner
    ? "h-[calc(100dvh-80px-56px)] sm:h-[calc(100dvh-80px-36px)]"
    : "h-[calc(100dvh-80px)]";
}

function HeroCtas({ waHref }: { waHref: string | null }) {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
      {hero.ctas(waHref).map((cta) =>
        cta.variant === "primary" ? (
          <PrimaryButton key={cta.label} href={cta.href}>
            {cta.label}
          </PrimaryButton>
        ) : (
          <SecondaryButton key={cta.label} href={cta.href} className="bg-surface/55 hover:bg-accent/30">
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
      className="max-w-2xl font-display text-4xl font-normal leading-[0.96] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl"
    >
      {title}
    </h1>
  );
}

function SplitPhotoHero({ content, waHref, showDemoBanner }: HeroVariantProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className={`relative isolate flex ${heroHeightClass(showDemoBanner)} items-end overflow-hidden bg-background`}
    >
      <LandingImage
        src={content.image.src}
        alt={content.image.alt}
        aspect={content.image.aspect}
        className="absolute inset-0 size-full object-cover object-[62%_24%] sm:object-[56%_28%]"
        priority
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/92 via-background/62 to-background/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-background/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-2 sm:px-6 lg:px-10">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-ink/75 sm:text-sm">
              Vestidos a medida
            </p>
          </div>
          <p className="mt-3 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink/65 sm:text-xs">
            Novias, quinceañeras y egresadas
          </p>
          <p className="mt-3 font-accent text-3xl leading-none text-ink/80 sm:text-4xl">Hecho a mano</p>
          <div className="mt-4 sm:mt-5">
            <HeroHeading title={content.titulo} />
          </div>
          <p className="mt-4 max-w-lg border-l border-secondary/80 pl-4 text-sm leading-relaxed text-ink/85 sm:mt-5 sm:text-lg">
            {content.contenido}
          </p>
          <HeroCtas waHref={waHref} />
        </div>
      </div>
    </section>
  );
}


function CenteredHero({ content, waHref, showDemoBanner }: HeroVariantProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className={`hero-pastel relative isolate flex ${heroHeightClass(showDemoBanner)} items-center overflow-hidden`}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-ink/70">Vestidos a medida</p>
        <HeroHeading title={content.titulo} />
        <p className="max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{content.contenido}</p>
        <HeroCtas waHref={waHref} />
        <LandingImage
          src={content.image.src}
          alt={content.image.alt}
          aspect={content.image.aspect}
          className="mt-6 h-auto max-h-[40rem] w-full max-w-4xl object-cover"
          priority
        />
      </div>
    </section>
  );
}

function MinimalHero({ content, waHref, showDemoBanner }: HeroVariantProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className={`hero-pastel relative isolate flex ${heroHeightClass(showDemoBanner)} items-center overflow-hidden`}
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-start gap-6 px-4 py-20 sm:px-6 lg:py-32">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-ink/70">Vestidos a medida</p>
        <HeroHeading title={content.titulo} />
        <p className="max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{content.contenido}</p>
        <HeroCtas waHref={waHref} />
      </div>
    </section>
  );
}

export function Hero({ content, variant, waHref, showDemoBanner = false }: HeroProps) {
  const resolved = resolveHeroVariant(variant);
  if (resolved === "centered") {
    return <CenteredHero content={content} waHref={waHref} showDemoBanner={showDemoBanner} />;
  }
  if (resolved === "minimal") {
    return <MinimalHero content={content} waHref={waHref} showDemoBanner={showDemoBanner} />;
  }
  return <SplitPhotoHero content={content} waHref={waHref} showDemoBanner={showDemoBanner} />;
}
