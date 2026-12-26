import type { Metadata } from "next";
import { CustomOrderCta } from "@/features/catalogo/CustomOrderCta";
import { ProductGrid } from "@/features/catalogo/ProductGrid";
import { getStorefrontBusiness, getStorefrontProducts } from "@/storefront/data";
import { requirePublicTenant } from "@/lib/current-tenant";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export async function generateMetadata(): Promise<Metadata> {
  const [info, siteUrl] = await Promise.all([getStorefrontBusiness(), getRequestSiteUrl()]);
  const description =
    info.brand.tagline?.trim() || "Trabajos de vestidos a medida de Lo marconi Alta Costura.";
  return {
    title: "Trabajos",
    description,
    alternates: { canonical: new URL("/trabajos", siteUrl).toString() },
  };
}

export default async function TrabajosRoute() {
  const tenant = await requirePublicTenant();
  const [products, info] = await Promise.all([
    getStorefrontProducts(tenant?.id),
    getStorefrontBusiness(),
  ]);
  return (
    <main id="contenido" tabIndex={-1}>
      <ProductGrid products={products} />
      <CustomOrderCta waHref={buildWaLink(waMessages.customOrder, info.whatsappNumber)} />
    </main>
  );
}
