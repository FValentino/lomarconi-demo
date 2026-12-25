import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Navbar, SideRail } from "@/shared/Navbar";
import { Footer } from "@/shared/Footer";
import { FloatingWhatsApp } from "@/shared/FloatingWhatsApp";
import { CartProvider } from "@/features/catalogo/CartProvider";
import { getStorefrontBusiness, getStorefrontProducts } from "@/storefront/data";
import { getRequestSiteUrl } from "@/lib/request-site-url";
import { textureClassName, themeToCssVars } from "@/lib/store-theme";
import { waMessages } from "@/shared/whatsapp";
import { DEMO_WHATSAPP_NUMBER, isStorefrontDemoMode } from "@/storefront/demo";

export async function generateMetadata(): Promise<Metadata> {
  const info = await getStorefrontBusiness();
  const { displayName, tagline, locale, ogImageUrl, faviconUrl } = info.brand;
  const description = tagline?.trim() || `${displayName}: vestidos a medida y contacto directo por WhatsApp.`;
  const ogImage = ogImageUrl?.trim() || null;
  const favicon = faviconUrl?.trim() || null;

  return {
    metadataBase: await getRequestSiteUrl(),
    applicationName: displayName,
    title: {
      default: displayName,
      template: `%s — ${displayName}`,
    },
    description,
    alternates: {
      canonical: "/",
    },
    ...(favicon
      ? { icons: { icon: favicon, shortcut: favicon, apple: favicon } }
      : {}),
    openGraph: {
      title: displayName,
      description,
      url: "/",
      siteName: displayName,
      locale: locale.replace("-", "_"),
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage, alt: displayName }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: displayName,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function StorefrontLayout({ children }: { children: ReactNode }) {
  const [products, info] = await Promise.all([getStorefrontProducts(), getStorefrontBusiness()]);
  const themeStyle = themeToCssVars(info.design.theme) as CSSProperties;
  const textureClass = textureClassName(info.design.theme.texture);
  const generalMessage = info.brand.whatsappDefaultMessage?.trim() || waMessages.general;
  const hiddenHrefs = info.sections.galeria ? [] : ["/la-noche"];
  const wrapperClassName = ["flex flex-1 flex-col bg-background font-sans text-ink lg:pl-32", textureClass]
    .filter(Boolean)
    .join(" ");

  return (
    <CartProvider products={products} whatsappNumber={info.whatsappNumber}>
      <div style={themeStyle} className={wrapperClassName}>
        {isStorefrontDemoMode ? (
          <p
            id="demo-banner"
            className="flex h-14 items-center justify-center border-b border-ink/10 bg-secondary/70 px-4 text-center text-[0.7rem] leading-snug tracking-[0.06em] text-ink/80 sm:h-9 sm:text-xs"
          >
            <span className="line-clamp-2 sm:line-clamp-1">
              Demo local · Las imágenes y los diseños son de referencia. El contenido marcado como placeholder se reemplaza antes de publicar.
            </span>
          </p>
        ) : null}
        <SideRail displayName={info.brand.displayName} hiddenHrefs={hiddenHrefs} />
        <Navbar brand={info.brand} hiddenHrefs={hiddenHrefs} />
        {children}
        <Footer info={info} hiddenHrefs={hiddenHrefs} />
        <FloatingWhatsApp number={info.whatsappNumber ?? (isStorefrontDemoMode ? DEMO_WHATSAPP_NUMBER : null)} message={generalMessage} />
      </div>
    </CartProvider>
  );
}