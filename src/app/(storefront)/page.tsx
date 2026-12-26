import type { Metadata } from "next";
import { Hero } from "@/features/landing/Hero";
import { BrandStory } from "@/features/landing/BrandStory";
import { FeaturedProducts } from "@/features/landing/FeaturedProducts";
import { Process } from "@/features/landing/Process";
import { ContactSection } from "@/features/landing/ContactSection";
import { getStorefrontSnapshot } from "@/storefront/data";
import { buildSiteJsonLd } from "@/features/landing/seo";
import { getRequestSiteUrl } from "@/lib/request-site-url";
import { requirePublicTenant } from "@/lib/current-tenant";
import { JsonLd } from "@/shared/seo/JsonLd";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import { DEMO_WHATSAPP_NUMBER, isStorefrontDemoMode } from "@/storefront/demo";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return { alternates: { canonical: new URL("/", siteUrl).toString() } };
}

export default async function Home() {
  const tenant = await requirePublicTenant();
  const [{ business: info, home: homeContent, products }, siteUrl] = await Promise.all([
    getStorefrontSnapshot(tenant?.id),
    getRequestSiteUrl(),
  ]);
  const featuredProducts = products.filter((product) => product.isFeatured);
  const { sections } = info;
  const interviewNumber = info.whatsappNumber ?? (isStorefrontDemoMode ? DEMO_WHATSAPP_NUMBER : null);
  const interviewWaHref = buildWaLink(waMessages.interview, interviewNumber);
  const showContact = sections.negocio || sections.contacto;

  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={buildSiteJsonLd(info, siteUrl)} />
      <Hero
        content={homeContent.hero}
        variant={info.design.layout.heroVariant}
        brandName={info.brand.displayName}
      />
      {sections.proceso ? <Process /> : null}
      {sections.historia ? <BrandStory story={homeContent.brandStory} /> : null}
      {sections.destacados && featuredProducts.length > 0 ? <FeaturedProducts products={featuredProducts} showGallery={sections.galeria} /> : null}
      {showContact ? (
        <ContactSection
          businessHours={info.businessHours}
          waHref={interviewWaHref}
          socialLinks={info.socialLinks}
          content={homeContent.finalCta}
        />
      ) : null}
    </main>
  );
}