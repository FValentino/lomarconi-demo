import type { StaticImageData } from "next/image";

export type ProductCategory = string;

export type ProductAvailability = "por-encargo" | "a-confirmar";

export interface ProductGalleryImage {
  src: StaticImageData | string;
  alt: string;
  aspect: string;
}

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
  gallery?: ProductGalleryImage[];
  whatsappMessage: string;
  stock?: number;
  isFeatured?: boolean;
  originalPrice?: number;
  discountPercent?: number;
}

export function isProductOutOfStock(product: Pick<Product, "stock">) {
  return typeof product.stock === "number" && product.stock <= 0;
}

export function getProductAvailabilityText(
  product: Pick<Product, "availability" | "productionTime" | "stock">
) {
  const outOfStock = isProductOutOfStock(product);
  const status = outOfStock
    ? "Agenda completa"
    : product.availability === "por-encargo"
      ? "Confección a medida"
      : "Cupos a confirmar";
  const timing = product.productionTime
    ? `plazo estimado: ${product.productionTime}`
    : outOfStock
      ? "consultá por próximas fechas"
      : product.availability === "por-encargo"
        ? "tiempos a conversar"
        : "disponibilidad a consultar";

  return `${status} · ${timing}`;
}
