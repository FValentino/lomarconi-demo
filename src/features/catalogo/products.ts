import type { StaticImageData } from "next/image";
import { waMessages } from "@/shared/whatsapp";
import { productImages } from "@/features/catalogo/images";
import type { ProductImageKey } from "@/features/catalogo/images";

// Domain contract from design.md. image/alt/aspect resolve from the images
// registry so a photo swap (one edit in images.ts) never touches this module
// or any component.
export type ProductCategory = string;

export type ProductAvailability = "por-encargo" | "a-confirmar";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  priceFrom?: number;
  availability: ProductAvailability;
  productionTime?: string;
  image: StaticImageData | string;
  alt: string;
  aspect: string;
  whatsappMessage: string;
  stock?: number;
  isFeatured?: boolean;
  originalPrice?: number;
  discountPercent?: number;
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
    category: "Amigurumis",
    name: "Oso Amigurumi Clásico",
    description:
      "El clásico que abraza de verdad: tejido a mano, puntada por puntada, con lana súper suave.",
    priceFrom: 24000,
    availability: "a-confirmar",
  },
  {
    id: "conejita-luna",
    imageKey: "conejita-luna",
    category: "Amigurumis",
    name: "Conejita Luna",
    description:
      "Una conejita de orejas largas, ideal para regalar y que la abracen cada noche.",
    priceFrom: 26000,
    availability: "a-confirmar",
  },
  {
    id: "dinosaurio-tejido",
    imageKey: "dinosaurio-tejido",
    category: "Amigurumis",
    name: "Dinosaurio Tejido",
    description:
      "Un dinosaurio amigable con detalles bordados a mano: un compañero de juegos único.",
    priceFrom: 28000,
    availability: "a-confirmar",
  },
  // Sonajeros
  {
    id: "sonajero-estrella",
    imageKey: "sonajero-estrella",
    category: "Sonajeros",
    name: "Sonajero Estrella",
    description:
      "Su sonido suave acompaña la exploración de los más chicos, con una textura que invita a tocar.",
    priceFrom: 12000,
    availability: "a-confirmar",
  },
  {
    id: "sonajero-ovejita",
    imageKey: "sonajero-ovejita",
    category: "Sonajeros",
    name: "Sonajero Ovejita",
    description:
      "Una ovejita lanuda con cascabel: cada pieza se teje por encargo según la historia de la familia.",
    availability: "por-encargo",
  },
  // Regalos personalizados
  {
    id: "amigurumi-personalizado",
    imageKey: "amigurumi-personalizado",
    category: "Regalos personalizados",
    name: "Amigurumi a Pedido",
    description:
      "Contanos la idea: personaje, colores y tamaño. Lo tejemos especialmente para vos.",
    availability: "por-encargo",
  },
  {
    id: "kit-abrazo-doble",
    imageKey: "kit-abrazo-doble",
    category: "Regalos personalizados",
    name: "Kit Abrazo Doble",
    description:
      "Dos amigurumis a juego para regalar en dúo: hermanitos de lana listos para abrazarse.",
    priceFrom: 42000,
    availability: "a-confirmar",
  },
  // Productos para bebés
  {
    id: "manta-bebe",
    imageKey: "manta-bebe",
    category: "Bebés",
    name: "Manta Para Bebés",
    description:
      "Manta tejida a mano en punto calado, suave y cálida, perfecta para los primeros meses.",
    priceFrom: 36000,
    availability: "a-confirmar",
  },
  {
    id: "movil-cuna",
    imageKey: "movil-cuna",
    category: "Bebés",
    name: "Móvil de Cuna",
    description:
      "Móvil con amigurumis colgantes que giran con el aire: acompaña las siestas con calma.",
    priceFrom: 32000,
    availability: "a-confirmar",
  },
  {
    id: "pelota-blandita",
    imageKey: "pelota-blandita",
    category: "Bebés",
    name: "Pelota Blandita",
    description:
      "Una pelota tejida, liviana y aferrable, para jugar adentro sin miedo.",
    priceFrom: 15000,
    availability: "a-confirmar",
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

export function isProductOutOfStock(product: Pick<Product, "stock">) {
  return typeof product.stock === "number" && product.stock <= 0;
}

export function getProductAvailabilityText(product: Pick<Product, "availability" | "productionTime" | "stock">) {
  const outOfStock = isProductOutOfStock(product);
  const status = outOfStock
    ? "Sin stock"
    : product.availability === "por-encargo"
      ? "Por encargo"
      : "Disponibilidad a confirmar";
  const timing = product.productionTime
    ? `elaboración estimada: ${product.productionTime}`
    : outOfStock
      ? "consultá por disponibilidad"
      : product.availability === "por-encargo"
        ? "plazo a coordinar"
        : "plazo a confirmar";

  return `${status} · ${timing}`;
}