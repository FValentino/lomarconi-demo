import "server-only";

import { connection } from "next/server";
import { PromotionService } from "@/backend/services/promotion.service";
import { lookupCurrentTenant } from "@/lib/current-tenant";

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

const fallbackPromotions: PublicPromotion[] = [
  {
    id: "promo-amigurumis",
    title: "Un abrazo especial",
    description: "10% de descuento en amigurumis seleccionados.",
    detail: "Promoción válida hasta agotar stock.",
    imageUrl: "/promociones/amigurumis.jpg",
    imageAlt: "Amigurumis tejidos a mano en distintos colores",
    href: "/catalogo",
    ctaText: "Ver productos",
    discountPercent: 10,
  },
  {
    id: "promo-regalos",
    title: "Un regalo hecho especialmente para vos",
    description: "Consultá por nuestros muñecos personalizados.",
    detail: "Cada pieza se teje por encargo.",
    imageUrl: null,
    imageAlt: "",
    href: "/catalogo",
    ctaText: "Consultar",
    discountPercent: 0,
  },
];

export async function getPublicPromotions(tenantId?: string): Promise<PublicPromotion[]> {
  await connection();
  if (!process.env.DATABASE_URL) return fallbackPromotions;

  try {
    let resolvedTenantId = tenantId;
    if (!resolvedTenantId) {
      const lookup = await lookupCurrentTenant();
      // An unreachable database serves the fallback promotions; only a reachable database with no
      // tenant for this host is a legitimate empty state.
      if (!lookup.reachable) return fallbackPromotions;
      resolvedTenantId = lookup.tenant?.id;
    }
    if (!resolvedTenantId) return [];

    return (await PromotionService.getAllForTenant(resolvedTenantId, true)).map((promotion) => ({
      id: promotion.id,
      title: promotion.title,
      description: promotion.description,
      detail: promotion.detail,
      imageUrl: promotion.image_url,
      imageAlt: promotion.image_alt ?? "",
      href: promotion.href,
      ctaText: promotion.cta_text,
      discountPercent: promotion.discount_percent,
    }));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[public-content] promotions query failed, serving fallback promotions: ${message}`, error);
    return fallbackPromotions;
  }
}