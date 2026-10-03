import { Section } from "@/shared/Section";
import { gallerySection } from "@/features/landing/data/copy";
import { GalleryPhotoScatter } from "@/features/landing/GalleryPhotoScatter";

export function Gallery() {
  return (
    <Section
      headingId="gallery-heading"
      eyebrow={gallerySection.eyebrow}
      title={gallerySection.title}
      lead={gallerySection.lead}
      align="center"
      className="!py-4 sm:!py-6 [&>div>div:last-child]:!mt-4"
    >
      <GalleryPhotoScatter />
    </Section>
  );
}