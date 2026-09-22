import Image from "next/image";
import { PrimaryButton, SecondaryButton } from "@/shared/Button";
import { hero } from "@/features/landing/data/copy";
import { productImages } from "@/features/landing/images";

// First section of the page — carries the document's only h1 (landing-page spec)
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="texture-linen">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:gap-16 lg:py-28">
        <div className="max-w-2xl">
          <h1
            id="hero-heading"
            className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {hero.heading}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            {hero.subcopy}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {hero.ctas.map((cta) =>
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
        </div>
        <Image
          src={productImages.amigurumis.src}
          alt={productImages.amigurumis.alt}
          className="w-full rounded-radius-card shadow-soft sm:max-w-md lg:w-1/2 lg:max-w-none"
          priority
        />
      </div>
    </section>
  );
}