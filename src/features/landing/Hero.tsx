import Image from "next/image";
import { PrimaryButton, SecondaryButton } from "@/shared/Button";
import { hero } from "@/features/landing/data/copy";
import { heroImage } from "@/features/landing/images";
import { HeroDecor } from "@/features/landing/HeroDecor";

// First section of the page — carries the document's only h1 (landing-page spec)
export function Hero({ waHref }: { waHref: string }) {
  return (
    <section aria-labelledby="hero-heading" className="hero-pastel relative isolate overflow-hidden">
      {/**<HeroDecor />**/}
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4  sm:px-6 py-8 lg:flex-row lg:items-center lg:gap-16 ">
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
        </div>
        <div className="relative w-full sm:max-w-md lg:w-1/2 lg:max-w-none flex items-center justify-center p-8">
          {/* Capa de fondo 1: Detrás, más suave y difuminada para dar profundidad */}
          <div
            aria-hidden
            className="absolute inset-0 bg-white/40 filter blur-[2px] transform scale-105"
            style={{
              borderRadius: "45% 55% 70% 30% / 50% 60% 40% 50%",
            }}
          />

          {/* Capa de fondo 2: El blob principal color cremita con la forma exacta */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[#FDF8F2] shadow-soft"
            style={{
              borderRadius: "30% 70% 52% 48% / 53% 39% 61% 47%",
            }}
          />

          {/* Tu imagen encima */}
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            className="hero-blob relative w-full shadow-soft bg-transparent z-10"
            priority
          />
        </div>
      </div>
    </section>
  );
}
