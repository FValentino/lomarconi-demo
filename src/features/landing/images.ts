import type { StaticImageData } from "next/image";
import hero from "./assets/three-bunnies.jpeg";
import featuredProduct1 from "./assets/producto-destacado-1.jpg";;
import featuredProduct2 from "./assets/producto-destacado-2.jpg";
import featuredProduct3 from "./assets/producto-destacado-3.jpg";
import featuredProduct4 from "./assets/producto-destacado-4.jpg";
import desaignStep from "./assets/process-design.jpg";
import handmadeStep from "./assets/process-handmade.jpg";
import deliveryStep from "./assets/process-delivery.jpg";
import brandHistory from "./assets/brand-history.jpg";
import gallery01 from "./assets/gallery-01.jpg";
import gallery02 from "./assets/gallery-02.jpg";
import gallery03 from "./assets/gallery-03.jpg";
import gallery04 from "./assets/gallery-04.jpg";
import gallery05 from "./assets/gallery-05.jpg";
import gallery06 from "./assets/gallery-06.jpg";
import gallery07 from "./assets/gallery-07.jpg";
import gallery08 from "./assets/gallery-08.jpg";
import gallery09 from "./assets/gallery-09.jpg";
import gallery10 from "./assets/gallery-10.jpg";
import gallery11 from "./assets/gallery-11.jpg";
import gallery12 from "./assets/gallery-12.jpg";
import gallery13 from "./assets/gallery-13.jpg";
import gallery14 from "./assets/gallery-14.jpg";
import gallery15 from "./assets/gallery-15.jpg";

export interface LandingImage {
  src: StaticImageData;
  alt: string;
  aspect: string;
}

export type ProductImageKey = keyof typeof productImages;

export const heroImage = {src: hero, alt: "conejos de distintos colores tejidos", aspect: "4/5"} satisfies LandingImage;

export const brandHistoryImage = {src: brandHistory, alt: "Manos tejiendo puntadas de amigurumi", aspect: "4/3"} satisfies LandingImage;

export const productImages = {
  "destacado-1": { src: featuredProduct1, alt: "Set personalizado tejido a mano con nombre Dante de color blanco y azul", aspect: "4/5" },
  "destacado-2": { src: featuredProduct2, alt: "Móvil y accesorios tejidos a mano para bebé", aspect: "4/5" },
  "destacado-3": { src: featuredProduct3, alt: "Zorrito amigurumi tejido a mano con sonajero y accesorio", aspect: "4/5" },
  "destacado-4": { src: featuredProduct4, alt: "Set personalizado tejido a mano con nombre Camila de color blanco y rosado", aspect: "4/5" },
} satisfies Record<string, LandingImage>;

export const howWeWorkImages = {
  "design": { src: desaignStep, alt: "junte de distintos amigurumis de varios colores y motivos", aspect: "3/2" },
  "handmade": { src: handmadeStep, alt: "Detalle de puntadas y texturas en un amigurumi", aspect: "3/2" },
  "delivery": { src: deliveryStep, alt: "Paquete de envío con amigurumi listo para entregar", aspect: "3/2" },
} satisfies Record<string, LandingImage>;


export const galleryImages = {
  "gallery-01": { src: gallery01, alt: "Imagen de galería 01", aspect: "4/5" },
  "gallery-02": { src: gallery02, alt: "Imagen de galería 02", aspect: "1/1" },
  "gallery-03": { src: gallery03, alt: "Imagen de galería 03", aspect: "2/3" },
  "gallery-04": { src: gallery04, alt: "Imagen de galería 04", aspect: "4/5" },
  "gallery-05": { src: gallery05, alt: "Imagen de galería 05", aspect: "4/5" },
  "gallery-06": { src: gallery06, alt: "Imagen de galería 06", aspect: "4/5" },
  "gallery-07": { src: gallery07, alt: "Imagen de galería 07", aspect: "4/5" },
  "gallery-08": { src: gallery08, alt: "Imagen de galería 08", aspect: "4/5" },
  "gallery-09": { src: gallery09, alt: "Imagen de galería 09", aspect: "4/5" },
  "gallery-10": { src: gallery10, alt: "Imagen de galería 10", aspect: "4/5" },
  "gallery-11": { src: gallery11, alt: "Imagen de galería 11", aspect: "4/5" },
  "gallery-12": { src: gallery12, alt: "Imagen de galería 12", aspect: "4/5" },
  "gallery-13": { src: gallery13, alt: "Imagen de galería 13", aspect: "4/5" },
  "gallery-14": { src: gallery14, alt: "Imagen de galería 14", aspect: "4/5" },
  "gallery-15": { src: gallery15, alt: "Imagen de galería 15", aspect: "4/5" }
} satisfies Record<string, LandingImage>;