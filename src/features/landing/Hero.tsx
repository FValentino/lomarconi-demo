"use client";

import { PrimaryButton, SecondaryButton } from "@/shared/Button";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicHero } from "@/features/landing/public-home-content";
import { resolveHeroVariant } from "@/features/landing/hero-variants";

interface HeroProps {
  content: PublicHero;
  variant: string;
  brandName?: string;
}

interface HeroVariantProps {
  content: PublicHero;
  brandName: string;
}

function splitBrandName(brandName: string): { main: string; rest: string } {
  const normalized = brandName.trim();
  if (!normalized) return { main: "Lo marconi", rest: "Alta costura" };
  const lower = normalized.toLowerCase();
  if (lower.startsWith("lo marconi")) {
    return { main: "Lo marconi", rest: normalized.slice("lo marconi".length).trim() || "Alta costura" };
  }
  const parts = normalized.split(/\s+/).filter(Boolean);
  return { main: parts[0], rest: parts.slice(1).join(" ") || "Alta costura" };
}

function HeroCtas() {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-4">
      <PrimaryButton href="/#trabajos">Ver trabajos</PrimaryButton>
      <SecondaryButton href="/#proceso" className="hidden sm:inline-flex">
        Cómo trabajo
      </SecondaryButton>
    </div>
  );
}

function SplitPhotoHero({ content, brandName }: HeroVariantProps) {
  const name = splitBrandName(brandName);

  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0">
        <LandingImage
          src={content.image.src}
          alt={content.image.alt}
          aspect={content.image.aspect}
          className="size-full object-cover object-[58%_28%]"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-background/88 via-background/55 to-transparent"
        />
      </div>

      <div className="relative mx-auto flex min-h-[calc(70svh-5rem)] w-full max-w-7xl items-end px-4 pb-6 pt-10 sm:px-6 lg:min-h-[70svh] lg:items-center lg:px-10 lg:pb-8 lg:pt-14">
        <div className="max-w-xl">
          <h1
            id="hero-heading"
            className="font-display text-4xl font-normal leading-[0.9] tracking-[-0.03em] text-primary sm:text-5xl lg:text-6xl"
          >
            {name.main}
          </h1>
          <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-ink/70 sm:text-xs">
            {name.rest}
          </p>
          <div aria-hidden="true" className="mt-4 h-px w-12 bg-primary/70" />
          <p className="mt-4 max-w-lg whitespace-pre-line font-display text-2xl font-semibold leading-[1.02] tracking-[-0.02em] text-ink sm:text-3xl lg:text-[2.4rem]">
            {content.titulo}
          </p>
          <HeroCtas />
        </div>
      </div>
    </section>
  );
}

function CenteredHero({ content, brandName }: HeroVariantProps) {
  const name = splitBrandName(brandName);
  return (
    <section aria-labelledby="hero-heading" className="hero-pastel relative isolate flex items-center overflow-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-ink/70">{name.rest}</p>
        <h1 id="hero-heading" className="max-w-2xl font-display text-4xl font-normal leading-[0.96] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
          {name.main}
        </h1>
        <p className="max-w-2xl font-display text-2xl leading-tight text-ink/85 sm:text-3xl">{content.titulo}</p>
        <HeroCtas />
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

export function Hero({ content, variant, brandName = "Lo marconi Alta Costura" }: HeroProps) {
  const resolved = resolveHeroVariant(variant);
  const props: HeroVariantProps = { content, brandName };

  switch (resolved) {
    case "centered":
      return <CenteredHero {...props} />;
    case "split-photo":
    default:
      return <SplitPhotoHero {...props} />;
  }
}
