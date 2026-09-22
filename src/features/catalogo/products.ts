import type { StaticImageData } from "next/image";
import { waMessages } from "@/shared/whatsapp";
import { productImages } from "@/features/catalogo/images";
import type { ProductImageKey } from "@/features/catalogo/images";

// Domain contract from design.md. image/alt/aspect resolve from the images
// registry so a photo swap (one edit in images.ts) never touches this module
// or any component.
export interface Product {
  id: string;
  name: string;
  description: string;
  priceFrom?: number;
  image: StaticImageData;
  alt: string;
  aspect: string;
  whatsappMessage: string;
}

// Catalog identity only; the registry stays the single source for image/alt/aspect.
// A mistyped imageKey is a compile error because the keys are a closed union.
type ProductDraft = Omit<Product, "image" | "alt" | "aspect" | "whatsappMessage"> & {
  imageKey: ProductImageKey;
};

const drafts: ProductDraft[] = [
  // Amigurumis
  {
    id: "oso-clasico",
    imageKey: "oso-clasico",
    name: "Oso Amigurumi Clásico",
    description:
      "El clásico que abraza de verdad: tejido a mano, puntada por puntada, con lana súper suave.",
    priceFrom: 24000,
  },
  {
    id: "conejita-luna",
    imageKey: "conejita-luna",
    name: "Conejita Luna",
    description:
      "Una conejita de orejas largas, ideal para regalar y que la abracen cada noche.",
    priceFrom: 26000,
  },
  {
    id: "dinosaurio-tejido",
    imageKey: "dinosaurio-tejido",
    name: "Dinosaurio Tejido",
    description:
      "Un dinosaurio amigable con detalles bordados a mano: un compañero de juegos único.",
    priceFrom: 28000,
  },
  // Sonajeros
  {
    id: "sonajero-estrella",
    imageKey: "sonajero-estrella",
    name: "Sonajero Estrella",
    description:
      "Su sonido suave acompaña la exploración de los más chicos, con una textura que invita a tocar.",
    priceFrom: 12000,
  },
  {
    id: "sonajero-ovejita",
    imageKey: "sonajero-ovejita",
    name: "Sonajero Ovejita",
    description:
      "Una ovejita lanuda con cascabel: cada pieza se teje por encargo según la historia de la familia.",
  },
  // Regalos personalizados
  {
    id: "amigurumi-personalizado",
    imageKey: "amigurumi-personalizado",
    name: "Amigurumi a Pedido",
    description:
      "Contanos la idea: personaje, colores y tamaño. Lo tejemos especialmente para vos.",
  },
  {
    id: "kit-abrazo-doble",
    imageKey: "kit-abrazo-doble",
    name: "Kit Abrazo Doble",
    description:
      "Dos amigurumis a juego para regalar en dúo: hermanitos de lana listos para abrazarse.",
    priceFrom: 42000,
  },
  // Productos para bebés
  {
    id: "manta-bebe",
    imageKey: "manta-bebe",
    name: "Manta Para Bebés",
    description:
      "Manta tejida a mano en punto calado, suave y cálida, perfecta para los primeros meses.",
    priceFrom: 36000,
  },
  {
    id: "movil-cuna",
    imageKey: "movil-cuna",
    name: "Móvil de Cuna",
    description:
      "Móvil con amigurumis colgantes que giran con el aire: acompaña las siestas con calma.",
    priceFrom: 32000,
  },
  {
    id: "pelota-blandita",
    imageKey: "pelota-blandita",
    name: "Pelota Blandita",
    description:
      "Una pelota tejida, liviana y aferrable, para jugar adentro sin miedo.",
    priceFrom: 15000,
  },
];

export const products: Product[] = drafts.map(({ imageKey, ...rest }) => {
  const registry = productImages[imageKey];
  return {
    ...rest,
    image: registry.src,
    alt: registry.alt,
    aspect: registry.aspect,
    // Derived from the name so the message can never drift from the product
    whatsappMessage: waMessages.product(rest.name),
  };
});