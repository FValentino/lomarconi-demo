import { Hero } from "@/features/landing/Hero";
import { Promociones } from "@/features/landing/Promociones";
import { BrandStory } from "@/features/landing/BrandStory";
import { FeaturedProducts } from "@/features/landing/FeaturedProducts";
import { Process } from "@/features/landing/Process";
import { Gallery } from "@/features/landing/Gallery";
import { Testimonials } from "@/features/landing/Testimonials";
import { BusinessInfo } from "@/features/landing/BusinessInfo";
import { FinalCta } from "@/features/landing/FinalCta";
import { getPublicPromotions } from "@/features/landing/public-content";
import { getPublicHomeContent } from "@/features/landing/public-home-content";
import { buildSiteJsonLd } from "@/features/landing/seo";
import { getPublicProducts } from "@/features/catalogo/public-catalog";
import { getPublicBusinessInfo } from "@/lib/business-info";
import { requirePublicTenant } from "@/lib/current-tenant";
import { JsonLd } from "@/shared/seo/JsonLd";
import { buildWaLink, waMessages } from "@/shared/whatsapp";

// Section order fixed by the landing-page spec (hero → ... → CTA final); Hero owns the only h1
export default async function Home() {
  const tenant = await requirePublicTenant();
  const [promotions, products, info, homeContent] = await Promise.all([
    getPublicPromotions(tenant?.id),
    getPublicProducts(tenant?.id),
    getPublicBusinessInfo(),
    getPublicHomeContent(),
  ]);
  const featuredProducts = process.env.DATABASE_URL
    ? products.filter((product) => product.isFeatured)
    : undefined;
  const waHref = buildWaLink(waMessages.general, info.whatsappNumber);
  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={buildSiteJsonLd(info)} />
      <Hero waHref={waHref} />
      <Promociones promociones={promotions} />
      <BrandStory story={homeContent.brandStory} />
      {featuredProducts === undefined || featuredProducts.length > 0 ? (
        <FeaturedProducts products={featuredProducts} whatsappNumber={info.whatsappNumber} />
      ) : null}
      <Process steps={homeContent.process} />
      <Gallery items={homeContent.gallery} />
      <Testimonials testimonials={homeContent.testimonials} />
      <BusinessInfo businessHours={info.businessHours} address={info.address} />
      <FinalCta waHref={waHref} socialLinks={info.socialLinks} content={homeContent.finalCta} />
    </main>
  );
}