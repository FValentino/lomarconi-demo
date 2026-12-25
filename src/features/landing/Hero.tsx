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
  brandName?: string;
}

interface HeroVariantProps {
  content: PublicHero;
  waHref: string | null;
  showDemoBanner: boolean;
  brandName?: string;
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

function SplitPhotoHero({ content, waHref, brandName = "" }: HeroVariantProps) {
  const [name, ...rest] = brandName.split(" ");
  const subtitle = rest.join(" ");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col overflow-hidden border-b border-secondary bg-background lg:min-h-[28rem] lg:justify-center"
    >
      <div className="relative h-[24dvh] min-h-40 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[68%]">
        <LandingImage
          src={content.image.src}
          alt={content.image.alt}
          aspect={content.image.aspect}
          className="absolute inset-0 size-full object-cover object-[72%_30%]"
          priority
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent lg:bg-gradient-to-r lg:via-background/35"
        />
      </div>

      <div className="relative z-10 px-4 pb-6 sm:px-6 sm:pt-2 lg:w-[52%] lg:px-12 lg:py-8">
        <h1 id="hero-heading" className="font-display font-normal leading-[0.92] tracking-[-0.02em] text-primary">
          <span className="block text-5xl sm:text-6xl xl:text-7xl">{name || content.titulo}</span>
          {subtitle ? (
            <span className="mt-4 block font-sans text-sm uppercase tracking-[0.42em] text-ink/70 sm:text-lg">{subtitle}</span>
          ) : null}
        </h1>
        <span aria-hidden="true" className="mt-4 block h-px w-12 bg-primary sm:mt-6" />
        {name ? (
          <p className="mt-4 max-w-md font-display sm:mt-6 text-2xl leading-tight text-ink sm:text-3xl">{content.titulo}</p>
        ) : null}
        {name ? null : <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/80">{content.contenido}</p>}
        <div className="max-sm:[&>div>:nth-child(n+2)]:hidden">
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

export function Hero({ content, variant, waHref, showDemoBanner = false, brandName }: HeroProps) {
  const resolved = resolveHeroVariant(variant);
  if (resolved === "centered") {
    return <CenteredHero content={content} waHref={waHref} showDemoBanner={showDemoBanner} />;
  }
  if (resolved === "minimal") {
    return <MinimalHero content={content} waHref={waHref} showDemoBanner={showDemoBanner} />;
  }
  return <SplitPhotoHero content={content} waHref={waHref} showDemoBanner={showDemoBanner} brandName={brandName} />;
}
