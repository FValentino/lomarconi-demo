import "server-only";

import { getPublicBusinessInfo } from "@/lib/business-info";
import { getPublicHomeContent } from "@/features/landing/public-home-content";
import { getPublicProductBySlug, getPublicProducts } from "@/features/catalogo/public-catalog";
import { getPublicPromotions } from "@/features/landing/public-content";
import type { StorefrontSnapshot } from "@/storefront/types";

export async function getStorefrontBusiness() {
  return getPublicBusinessInfo();
}

export async function getStorefrontHomeContent() {
  return getPublicHomeContent();
}

export async function getStorefrontProducts(tenantId?: string) {
  return getPublicProducts(tenantId);
}

export async function getStorefrontProduct(slug: string) {
  return getPublicProductBySlug(slug);
}

export async function getStorefrontPromotions(tenantId?: string) {
  return getPublicPromotions(tenantId);
}

export async function getStorefrontSnapshot(tenantId?: string): Promise<StorefrontSnapshot> {
  const [business, home, products, promotions] = await Promise.all([
    getStorefrontBusiness(),
    getStorefrontHomeContent(),
    getStorefrontProducts(tenantId),
    getStorefrontPromotions(tenantId),
  ]);

  return { business, home, products, promotions };
}
