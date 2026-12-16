import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Navbar } from "@/shared/Navbar";
import { Footer } from "@/shared/Footer";
import { FloatingWhatsApp } from "@/shared/FloatingWhatsApp";
import { CartProvider } from "@/features/catalogo/CartProvider";
import { getStorefrontBusiness, getStorefrontProducts } from "@/storefront/data";
import { getRequestSiteUrl } from "@/lib/request-site-url";
import { textureClassName, themeToCssVars } from "@/lib/store-theme";
import { waMessages } from "@/shared/whatsapp";
import { isStorefrontDemoMode } from "@/storefront/demo";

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
  const wrapperClassName = ["flex flex-1 flex-col bg-background font-sans text-ink", textureClass]
    .filter(Boolean)
    .join(" ");

  return (
    <CartProvider products={products} whatsappNumber={info.whatsappNumber}>
      <div style={themeStyle} className={wrapperClassName}>
        {isStorefrontDemoMode ? (
          <p id="demo-banner" className="bg-primary px-4 py-2 text-center text-xs leading-relaxed text-on-primary">
            Demo local · Las imágenes y los diseños son de referencia. El contenido marcado como placeholder se reemplaza antes de publicar.
          </p>
        ) : null}
        <Navbar brand={info.brand} whatsappNumber={info.whatsappNumber} />
        {children}
        <Footer info={info} />
        <FloatingWhatsApp number={info.whatsappNumber} message={generalMessage} />
      </div>
    </CartProvider>
  );
}