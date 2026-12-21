import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import { Hero } from "@/features/landing/Hero";
import { DressCategories } from "@/features/landing/DressCategories";
import { Promociones } from "@/features/landing/Promociones";
import { BrandStory } from "@/features/landing/BrandStory";
import { FeaturedProducts } from "@/features/landing/FeaturedProducts";
import { Process } from "@/features/landing/Process";
import { Gallery } from "@/features/landing/Gallery";
import { Testimonials } from "@/features/landing/Testimonials";
import { ContactSection } from "@/features/landing/ContactSection";
import { getStorefrontSnapshot } from "@/storefront/data";
import { buildSiteJsonLd } from "@/features/landing/seo";
import { getRequestSiteUrl } from "@/lib/request-site-url";
import { requirePublicTenant } from "@/lib/current-tenant";
import { JsonLd } from "@/shared/seo/JsonLd";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import type { StoreSectionKey } from "@/lib/store-design";
import { DEMO_WHATSAPP_NUMBER, isStorefrontDemoMode } from "@/storefront/demo";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return { alternates: { canonical: new URL("/", siteUrl).toString() } };
}

// The landing order comes from design_config.layout.sectionOrder; the legacy spec order is the
// default. Hero is always first and owns the only h1. Each section still honors its show_* flag.
export default async function Home() {
  const tenant = await requirePublicTenant();
  const [{ business: info, home: homeContent, products, promotions }, siteUrl] = await Promise.all([
    getStorefrontSnapshot(tenant?.id),
    getRequestSiteUrl(),
  ]);
  const featuredProducts = products.filter((product) => product.isFeatured);
  const generalMessage = info.brand.whatsappDefaultMessage?.trim() || waMessages.general;
  const waHref = buildWaLink(generalMessage, info.whatsappNumber);
  const { sections } = info;
  const contactAnchor = info.design.layout.sectionOrder.find(
    (key) => (key === "negocio" && sections.negocio) || (key === "contacto" && sections.contacto),
  );
  const interviewNumber = info.whatsappNumber ?? (isStorefrontDemoMode ? DEMO_WHATSAPP_NUMBER : null);
  const interviewWaHref = buildWaLink(waMessages.interview, interviewNumber);
  const showDemoBanner = isStorefrontDemoMode;

  const sectionNodes: Record<StoreSectionKey, ReactNode> = {
    promociones: sections.promociones ? (
      <Promociones promociones={promotions} cupoNotice={null} waHref={waHref} tone="nude" />
    ) : null,
    historia: sections.historia ? <BrandStory story={homeContent.brandStory} /> : null,
    destacados:
      sections.destacados && featuredProducts.length > 0 ? (
        <FeaturedProducts products={featuredProducts} />
      ) : null,
    proceso: sections.proceso ? <Process steps={homeContent.process} waHref={waHref} /> : null,
    galeria: sections.galeria && homeContent.gallery.length > 0 ? (
      <Gallery items={homeContent.gallery} />
    ) : null,
    testimonios: sections.testimonios && homeContent.testimonials.length > 0 ? (
      <Testimonials testimonials={homeContent.testimonials} showRatings={sections.puntuaciones} />
    ) : null,
    negocio: contactAnchor === "negocio" ? (
      <ContactSection
        businessHours={info.businessHours}
        waHref={interviewWaHref}
        socialLinks={info.socialLinks}
        content={homeContent.finalCta}
      />
    ) : null,
    contacto: contactAnchor === "contacto" ? (
      <ContactSection
        businessHours={info.businessHours}
        waHref={interviewWaHref}
        socialLinks={info.socialLinks}
        content={homeContent.finalCta}
      />
    ) : null,
  };

  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={buildSiteJsonLd(info, siteUrl)} />
      <Hero
        content={homeContent.hero}
        variant={info.design.layout.heroVariant}
        waHref={waHref}
        showDemoBanner={showDemoBanner}
      />
      <DressCategories products={products} />
      {info.design.layout.sectionOrder.map((key) => (
        <Fragment key={key}>{sectionNodes[key]}</Fragment>
      ))}
    </main>
  );
}