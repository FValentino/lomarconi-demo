import Link from "next/link";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { brandStory } from "@/features/landing/data/copy";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicBrandStory } from "@/features/landing/public-home-content";

interface BrandStoryProps {
  story: PublicBrandStory;
}

export function BrandStory({ story }: BrandStoryProps) {
  return (
    <Section
      headingId="brand-story-heading"
      eyebrow={brandStory.eyebrow}
      title={story.titulo}
      lead={brandStory.lead}
    >
      <Reveal className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-14">
        <div className="order-2 lg:order-1">
          <p className="font-accent text-4xl leading-none text-ink/70 sm:text-5xl">Lorena</p>
          <div className="mt-4 h-px w-20 bg-accent" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{story.contenido}</p>
          <Link
            href="/lorena"
            className="mt-8 inline-flex min-h-11 items-center border-b border-ink/50 pb-1 text-sm font-medium tracking-[0.02em] text-ink transition-colors hover:border-ink"
          >
            Conocé mi historia completa
          </Link>
        </div>
        <div className="order-1 mx-auto w-full max-w-sm sm:max-w-md lg:order-2 lg:mx-0 lg:max-w-none">
          <div className="relative">
            <div aria-hidden="true" className="absolute -left-4 top-6 hidden h-24 w-24 bg-secondary/70 sm:block" />
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 hidden h-16 w-16 border border-accent/80 bg-accent/30 sm:block" />
            <LandingImage
              src={story.image.src}
              alt={story.image.alt}
              aspect={story.image.aspect}
              className="relative aspect-[4/5] w-full object-cover sm:aspect-[3/4] lg:aspect-[4/5]"
            />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
