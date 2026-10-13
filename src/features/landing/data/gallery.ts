import { galleryImages } from "@/features/landing/images";

export interface GalleryItem {
  /** stable key; used for masonry ordering and future captions */
  id: keyof typeof galleryImages;
  image: (typeof galleryImages)[keyof typeof galleryImages];
}

const galleryKeys = Object.keys(galleryImages) as (keyof typeof galleryImages)[];

export const gallery: GalleryItem[] = galleryKeys.map((id) => ({
  id,
  image: galleryImages[id],
}));