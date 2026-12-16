import "server-only";

import { connection } from "next/server";
import { ProductService } from "@/backend/services/product.service";
import type { Product } from "@/features/catalogo/products";
import { waMessages } from "@/shared/whatsapp";
import { lookupCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";
import { demoProducts, isStorefrontDemoMode } from "@/storefront/demo";

const PLACEHOLDER_IMAGE = "/placeholder-image.svg";

export async function getPublicProducts(tenantId?: string): Promise<Product[]> {
  await connection();
  if (isStorefrontDemoMode) return demoProducts;
  if (!process.env.DATABASE_URL) return isStorefrontDemoMode ? demoProducts : [];

  try {
    let resolvedTenantId = tenantId;
    if (!resolvedTenantId) {
      const lookup = await lookupCurrentTenant();
      // An unreachable database serves an empty catalog instead of another store's demo data.
      if (!lookup.reachable) return [];
      resolvedTenantId = lookup.tenant?.id;
    }
    if (!resolvedTenantId) return [];

    const rows = await withTenant(resolvedTenantId, () => ProductService.getAllForTenant(resolvedTenantId));
    return rows.filter((product) => product.is_active).map((product) => {
      const image = product.product_images.find((entry) => entry.is_representative) ?? product.product_images[0];

      return {
        id: product.slug,
        name: product.name,
        category: product.categories?.name ?? "Otros",
        description: product.description,
        availability: "por-encargo",
        image: image?.url ?? PLACEHOLDER_IMAGE,
        alt: image?.url ? product.name : `Imagen no disponible de ${product.name}`,
        aspect: "4 / 5",
        whatsappMessage: waMessages.product(product.name),
        isFeatured: product.is_feature,
      };
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[public-catalog] catalog query failed, serving an empty catalog: ${message}`, error);
    return [];
  }
}

export async function getPublicProductBySlug(slug: string) {
  return (await getPublicProducts()).find((product) => product.id === slug) ?? null;
}
