import type { PublicBusinessInfo } from "@/lib/business-info";
import type { PublicPromotion } from "@/features/landing/public-content";
import type { PublicHomeContent } from "@/features/landing/public-home-content";
import type { Product } from "@/features/catalogo/products";

export type StorefrontBusiness = PublicBusinessInfo;
export type StorefrontHomeContent = PublicHomeContent;
export type StorefrontProduct = Product;
export type StorefrontPromotion = PublicPromotion;

export type StorefrontMediaType = "image" | "video" | "embed";

export interface StorefrontMedia {
  type: StorefrontMediaType;
  src: string;
  alt: string;
  aspect: string;
  poster?: string;
}

export interface StorefrontSnapshot {
  business: StorefrontBusiness;
  home: StorefrontHomeContent;
  products: StorefrontProduct[];
  promotions: StorefrontPromotion[];
}
