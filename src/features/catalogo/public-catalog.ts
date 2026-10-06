import "server-only";

import { connection } from "next/server";
import { ProductService } from "@/backend/services/product.service";
import type { Product } from "@/features/catalogo/products";
import { products as fallbackProducts } from "@/features/catalogo/products";
import { waMessages } from "@/shared/whatsapp";
import { lookupCurrentTenant } from "@/lib/current-tenant";
import { withTenant } from "@/backend/db/tenant-scope";

export async function getPublicProducts(tenantId?: string): Promise<Product[]> {
  await connection();
  if (!process.env.DATABASE_URL) return fallbackProducts;

  try {
    let resolvedTenantId = tenantId;
    if (!resolvedTenantId) {
      const lookup = await lookupCurrentTenant();
      // An unreachable database serves the fallback catalog; only a reachable database with no
      // tenant for this host is a legitimate empty catalog.
      if (!lookup.reachable) return fallbackProducts;
      resolvedTenantId = lookup.tenant?.id;
    }
    if (!resolvedTenantId) return [];

    const rows = await withTenant(resolvedTenantId, () => ProductService.getAllForTenant(resolvedTenantId));
    return rows.filter((product) => product.is_active).map((product) => {
      const localProduct = fallbackProducts.find((entry) => entry.id === product.slug);
      const image = product.product_images.find((entry) => entry.is_representative) ?? product.product_images[0];
      const price = product.current_price;

      return {
        id: product.slug,
        name: product.name,
        category: product.categories?.name ?? "Otros",
        description: product.description,
        priceFrom: price > 0 ? price : undefined,
        availability: product.stock > 0 ? "a-confirmar" : "por-encargo",
        image: image?.url ?? localProduct?.image ?? fallbackProducts[0].image,
        alt: image?.url ? product.name : localProduct?.alt ?? product.name,
        aspect: localProduct?.aspect ?? "4 / 5",
        whatsappMessage: waMessages.product(product.name),
        stock: product.stock,
        isFeatured: product.is_feature,
        originalPrice: product.current_price < product.price ? product.price : undefined,
        discountPercent: product.current_price < product.price ? product.discount_percent : undefined,
      };
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[public-catalog] catalog query failed, serving fallback products: ${message}`, error);
    return fallbackProducts;
  }
}

export async function getPublicProductBySlug(slug: string) {
  return (await getPublicProducts()).find((product) => product.id === slug) ?? null;
}