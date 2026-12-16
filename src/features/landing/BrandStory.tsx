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
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <p className="leading-relaxed text-ink/75">{story.contenido}</p>
          <Link
            href="/lorena"
            className="inline-flex min-h-11 items-center border-b border-ink pb-1 text-sm font-medium text-ink hover:border-accent"
          >
            Conocé mi historia completa
          </Link>
        </div>
        <LandingImage
          src={story.image.src}
          alt={story.image.alt}
          aspect={story.image.aspect}
          className="aspect-[4/3] w-[90%] object-cover mx-auto rounded shadow-soft"
        />
      </Reveal>
    </Section>
  );
}
