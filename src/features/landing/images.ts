import type { StaticImageData } from "next/image";
import productAmigurumis from "./assets/product-amigurumis.webp";
import productBebes from "./assets/product-bebes.webp";
import productRegalos from "./assets/product-regalos.webp";
import productSonajeros from "./assets/product-sonajeros.webp";
import gallery01 from "./assets/gallery-01.webp";
import gallery02 from "./assets/gallery-02.webp";
import gallery03 from "./assets/gallery-03.webp";
import gallery04 from "./assets/gallery-04.webp";
import gallery05 from "./assets/gallery-05.webp";

export interface LandingImage {
  src: StaticImageData;
  /** es alt text describing the real subject so it survives a placeholder swap */
  alt: string;
  /** "width/height" ratio consumed by layout (e.g. "4/5") */
  aspect: string;
}

// Photo swap = edit one entry here; no component changes (brand-foundation "Image Registry")
// Keys are a closed union of product ids so a mistyped id (copy.ts, components)
// is a compile error instead of a runtime undefined.
export const productImages = {
  amigurumis: { src: productAmigurumis, alt: "Oso amigurumi tejido a mano en tonos crema", aspect: "4/5" },
  sonajeros: { src: productSonajeros, alt: "Sonajero tejido a mano para bebés", aspect: "4/5" },
  regalos: { src: productRegalos, alt: "Regalo personalizado tejido a mano", aspect: "4/5" },
  bebes: { src: productBebes, alt: "Productos tejidos a mano para bebés", aspect: "4/5" },
} satisfies Record<"amigurumis" | "sonajeros" | "regalos" | "bebes", LandingImage>;

/** closed union of product ids — shared by copy.ts and components that index the registry */
export type ProductImageKey = keyof typeof productImages;

// Varied aspects feed the CSS-columns masonry (gallery section, Slice 2b)
// Swap a photo = edit one entry here; no component or data changes.
export const galleryImages = {
  "gallery-01": { src: gallery01, alt: "Detalle de puntadas y texturas en un amigurumi", aspect: "4/5" },
  "gallery-02": { src: gallery02, alt: "Ovillos de hilo en tonos suaves", aspect: "1/1" },
  "gallery-03": { src: gallery03, alt: "Manos tejiendo puntadas de amigurumi", aspect: "4/3" },
  "gallery-04": { src: gallery04, alt: "Bordado de detalles en un tejido terminado", aspect: "2/3" },
  "gallery-05": { src: gallery05, alt: "Colección de amigurumis terminados", aspect: "4/5" },
} satisfies Record<string, LandingImage>;