import { Section } from "@/shared/Section";
import { gallerySection } from "@/features/landing/data/copy";
import { GalleryPhotoScatter } from "@/features/landing/GalleryPhotoScatter";
import type { PublicGalleryItem } from "@/features/landing/public-home-content";

interface GalleryProps {
  items: PublicGalleryItem[];
}

export function Gallery({ items }: GalleryProps) {
  return (
    <Section
      id="galeria"
      headingId="gallery-heading"
      eyebrow={gallerySection.eyebrow}
      title={gallerySection.title}
      lead={gallerySection.lead}
      align="center"
      className="!py-4 sm:!py-6 [&>div>div:last-child]:!mt-4"
    >
      <GalleryPhotoScatter items={items} />
    </Section>
  );
}
