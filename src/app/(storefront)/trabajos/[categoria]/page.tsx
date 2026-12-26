import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomOrderCta } from "@/features/catalogo/CustomOrderCta";
import { ProductGrid } from "@/features/catalogo/ProductGrid";
import { WORK_CATEGORIES, categoryFromSlug } from "@/features/catalogo/categories";
import { getStorefrontBusiness, getStorefrontProducts } from "@/storefront/data";
import { requirePublicTenant } from "@/lib/current-tenant";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import { getRequestSiteUrl } from "@/lib/request-site-url";

interface CategoryRouteProps {
  params: Promise<{ categoria: string }>;
}

export async function generateMetadata({ params }: CategoryRouteProps): Promise<Metadata> {
  const { categoria } = await params;
  const siteUrl = await getRequestSiteUrl();
  const category = categoryFromSlug(categoria) ?? categoria;
  return {
    title: category,
    description: `Trabajos de ${category.toLowerCase()} creados a medida por Lo marconi Alta Costura.`,
    alternates: { canonical: new URL(`/trabajos/${categoria}`, siteUrl).toString() },
  };
}

export default async function TrabajosCategoriaRoute({ params }: CategoryRouteProps) {
  const { categoria } = await params;
  const categoryName = categoryFromSlug(categoria);
  if (!categoryName) notFound();

  const tenant = await requirePublicTenant();
  const [products, info] = await Promise.all([
    getStorefrontProducts(tenant?.id),
    getStorefrontBusiness(),
  ]);
  const categoryProducts = products.filter((product) => product.category === categoryName);
  const curated = WORK_CATEGORIES.find((category) => category.name === categoryName);

  return (
    <main id="contenido" tabIndex={-1}>
      <ProductGrid
        products={categoryProducts}
        initialCategory={categoryName}
        title={`${categoryName}, hechos a medida.`}
        lead={curated?.description ?? "Cada diseño es un punto de partida para conversar en la entrevista."}
      />
      <CustomOrderCta waHref={buildWaLink(waMessages.customOrder, info.whatsappNumber)} />
    </main>
  );
}
