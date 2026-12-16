import "server-only";

import { connection } from "next/server";
import { PromotionService } from "@/backend/services/promotion.service";
import { lookupCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";
import { isSafePromotionHref } from "@/backend/validation/input";
import { isStorefrontDemoMode } from "@/storefront/demo";

export interface PublicPromotion {
  id: string | number;
  title: string;
  description: string;
  detail: string | null;
  imageUrl: string | null;
  imageAlt: string;
  href: string;
  ctaText: string;
  discountPercent: number;
}

export async function getPublicPromotions(tenantId?: string): Promise<PublicPromotion[]> {
  await connection();
  if (isStorefrontDemoMode) return [];
  if (!process.env.DATABASE_URL) return [];

  try {
    let resolvedTenantId = tenantId;
    if (!resolvedTenantId) {
      const lookup = await lookupCurrentTenant();
      // An unreachable database serves an empty promotions list instead of demo content.
      if (!lookup.reachable) return [];
      resolvedTenantId = lookup.tenant?.id;
    }
    if (!resolvedTenantId) return [];

    const promotions = await withTenant(resolvedTenantId, () =>
      PromotionService.getAllForTenant(resolvedTenantId, true)
    );
    return promotions.map((promotion) => ({
      id: promotion.id,
      title: promotion.title,
      description: promotion.description,
      detail: promotion.detail,
      imageUrl: promotion.image_url,
      imageAlt: promotion.image_alt ?? "",
      href: isSafePromotionHref(promotion.href) ? promotion.href : "/trabajos",
      ctaText: promotion.cta_text,
      discountPercent: promotion.discount_percent,
    }));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[public-content] promotions query failed, serving an empty list: ${message}`, error);
    return [];
  }
}