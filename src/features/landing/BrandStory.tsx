import Image from "next/image";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { brandStory } from "@/features/landing/data/copy";
import { galleryImages } from "@/features/landing/images";

// Stand-in for the creator working (registry swap = one edit once a real photo exists)
const creatorPhoto = galleryImages["gallery-03"];

export function BrandStory() {
  return (
    <Section
      headingId="brand-story-heading"
      eyebrow={brandStory.eyebrow}
      title={brandStory.title}
      lead={brandStory.lead}
    >
      <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          {brandStory.body.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-ink/75">
              {paragraph}
            </p>
          ))}
        </div>
        <Image
          src={creatorPhoto.src}
          alt={creatorPhoto.alt}
          className="w-[80%] mx-auto rounded-radius-card shadow-soft"
        />
      </Reveal>
    </Section>
  );
}