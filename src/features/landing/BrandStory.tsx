import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { brandStory } from "@/features/landing/data/copy";
import { LandingImage } from "@/features/landing/LandingImage";
import type { PublicBrandStory } from "@/features/landing/public-home-content";

interface BrandStoryProps {
  story: PublicBrandStory;
}

export function BrandStory({ story }: BrandStoryProps) {
  const paragraphs = story.contenido.split(/\n{2,}/).map((paragraph) => paragraph.trim()).filter(Boolean);

  return (
    <Section
      headingId="brand-story-heading"
      eyebrow={brandStory.eyebrow}
      title={story.titulo}
      lead={brandStory.lead}
    >
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-ink/75">
              {paragraph}
            </p>
          ))}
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
