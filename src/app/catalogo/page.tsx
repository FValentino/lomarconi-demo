import type { Metadata } from "next";
import { CatalogHero } from "@/features/catalogo/CatalogHero";
import { CustomOrderCta } from "@/features/catalogo/CustomOrderCta";
import { ProductGrid } from "@/features/catalogo/ProductGrid";

// lang="es" is inherited from the root layout; the title template appends
// "— Abrazo de Oso". Home and catalog each carry exactly one h1.
export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de amigurumis y productos tejidos a mano: amigurumis, sonajeros, regalos personalizados y productos para bebés.",
};

export default function CatalogoPage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <CatalogHero />
      <ProductGrid />
      <CustomOrderCta />
    </main>
  );
}
