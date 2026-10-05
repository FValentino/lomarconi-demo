import { Hero } from "@/features/landing/Hero";
import { Promociones } from "@/features/landing/Promociones";
import { BrandStory } from "@/features/landing/BrandStory";
import { FeaturedProducts } from "@/features/landing/FeaturedProducts";
import { Process } from "@/features/landing/Process";
import { Gallery } from "@/features/landing/Gallery";
import { Testimonials } from "@/features/landing/Testimonials";
import { FinalCta } from "@/features/landing/FinalCta";
import { getPublicPromotions } from "@/features/landing/public-content";
import { getPublicProducts } from "@/features/catalogo/public-catalog";
import { requirePublicTenant } from "@/lib/current-tenant";

// Section order fixed by the landing-page spec (hero → ... → CTA final); Hero owns the only h1
export default async function Home() {
  const tenant = await requirePublicTenant();
  const [promotions, products] = await Promise.all([
    getPublicPromotions(tenant?.id),
    getPublicProducts(tenant?.id),
  ]);
  const featuredProducts = process.env.DATABASE_URL
    ? products.filter((product) => product.isFeatured)
    : undefined;
  return (
    <main id="contenido" tabIndex={-1}>
      <Hero />
      <Promociones promociones={promotions} />
      <BrandStory />
      {featuredProducts === undefined || featuredProducts.length > 0 ? (
        <FeaturedProducts products={featuredProducts} />
      ) : null}
      <Process />
      <Gallery />
      <Testimonials />
      <FinalCta />
    </main>
  );
}
