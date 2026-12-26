import Link from "next/link";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicBrandStory } from "@/features/landing/public-home-content";

interface BrandStoryProps {
  story: PublicBrandStory;
}

export function BrandStory({ story }: BrandStoryProps) {
  return (
    <section id="historia" aria-labelledby="brand-story-heading" className="bg-background py-8 sm:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] lg:gap-10">
          <div className="mx-auto w-full max-w-[13rem] sm:max-w-[16rem] lg:max-w-[18rem]">
            <div className="bg-surface p-2 shadow-soft sm:p-2.5">
              <LandingImage
                src={story.image.src}
                alt={story.image.alt}
                aspect="4 / 5"
                className="aspect-[4/5] w-full object-cover"
                sizes="(min-width: 1024px) 18rem, (min-width: 640px) 16rem, 13rem"
              />
            </div>
          </div>

          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ink/60 sm:text-xs">Lorena Marconi</p>
            <h2
              id="brand-story-heading"
              className="mt-2 font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Quién está detrás
            </h2>
            <div aria-hidden="true" className="mt-3 h-px w-12 bg-secondary mx-auto lg:mx-0" />
            <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">
              {story.contenido}
            </p>
            <Link
              href="/lorena"
              className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium tracking-[0.01em] text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink/70"
            >
              Conocé mi historia
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
