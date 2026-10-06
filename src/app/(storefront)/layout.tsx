import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Navbar } from "@/shared/Navbar";
import { FloatingWhatsApp } from "@/shared/FloatingWhatsApp";
import { CartProvider } from "@/features/catalogo/CartProvider";
import { CartDrawerController } from "@/features/catalogo/CartDrawerController";
import { getPublicProducts } from "@/features/catalogo/public-catalog";
import { getPublicBusinessInfo } from "@/lib/business-info";

export const metadata: Metadata = {
  applicationName: "Abrazo de Oso",
  title: {
    default: "Abrazo de Oso — Amigurumis tejidos a mano",
    template: "%s — Abrazo de Oso",
  },
  description:
    "Amigurumis tejidos a mano que cuentan historias. Regalos únicos hechos con amor, listos para abrazar.",
  keywords: [
    "amigurumis",
    "tejidos a mano",
    "regalos personalizados",
    "manta para bebés",
    "productos tejidos",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Abrazo de Oso",
    description:
      "Amigurumis y regalos tejidos a mano con un estilo cálido, personal y único.",
    url: "/",
    siteName: "Abrazo de Oso",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Abrazo de Oso — amigurumis tejidos a mano",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abrazo de Oso",
    description:
      "Amigurumis tejidos a mano, regalos personalizados y piezas hechas con cariño.",
    images: ["/og-image.svg"],
  },
};

export default async function StorefrontLayout({ children }: { children: ReactNode }) {
  const [products, info] = await Promise.all([getPublicProducts(), getPublicBusinessInfo()]);
  return (
    <CartProvider products={products} whatsappNumber={info.whatsappNumber}>
      <Navbar />
      {children}
      <CartDrawerController />
      <FloatingWhatsApp number={info.whatsappNumber} />
      {/* confirms JS pre-paint so .js .reveal can gate the hidden state (no-JS stays visible) */}
      <Script
        id="confirm-js"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.classList.add("js")`,
        }}
      />
    </CartProvider>
  );
}