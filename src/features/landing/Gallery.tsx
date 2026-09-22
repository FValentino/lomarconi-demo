import Image from "next/image";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { gallery } from "@/features/landing/data/gallery";
import { gallerySection } from "@/features/landing/data/copy";

// CSS-columns masonry (design D6): zero JS, no horizontal overflow at any viewport
export function Gallery() {
  return (
    <Section
      headingId="gallery-heading"
      eyebrow={gallerySection.eyebrow}
      title={gallerySection.title}
      lead={gallerySection.lead}
      align="center"
    >
      <Reveal as="ul" className="columns-1 gap-4 list-none sm:columns-2 lg:columns-4">
        {gallery.map((item) => (
          <li key={item.id} className="mb-4 break-inside-avoid">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              className="w-full rounded-radius-card shadow-soft"
            />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}