import type { Metadata } from "next";
import { CustomOrderCta } from "@/features/catalogo/CustomOrderCta";
import { ProductGrid } from "@/features/catalogo/ProductGrid";
import { getPublicProducts } from "@/features/catalogo/public-catalog";
import { getPublicBusinessInfo } from "@/lib/business-info";
import { requirePublicTenant } from "@/lib/current-tenant";
import { buildWaLink, waMessages } from "@/shared/whatsapp";

// lang="es" is inherited from the root layout; the title template appends
// "— Abrazo de Oso". Home and catalog each carry exactly one h1.
export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de amigurumis y productos tejidos a mano: amigurumis, sonajeros, regalos personalizados y productos para bebés.",
};

export default async function CatalogoPage() {
  const tenant = await requirePublicTenant();
  const [products, info] = await Promise.all([
    getPublicProducts(tenant?.id),
    getPublicBusinessInfo(),
  ]);
  return (
    <main id="contenido" tabIndex={-1}>
      <ProductGrid products={products} />
      <CustomOrderCta waHref={buildWaLink(waMessages.customOrder, info.whatsappNumber)} />
    </main>
  );
}
