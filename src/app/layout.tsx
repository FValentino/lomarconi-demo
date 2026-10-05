import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Navbar } from "@/shared/Navbar";
import { FloatingWhatsApp } from "@/shared/FloatingWhatsApp";
import { CartProvider } from "@/features/catalogo/CartProvider";
import { CartDrawerController } from "@/features/catalogo/CartDrawerController";
import { getPublicProducts } from "@/features/catalogo/public-catalog";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Cormorant Garamond is non-variable, so weights must be explicit
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const products = await getPublicProducts();
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <CartProvider products={products}>
          <Navbar />
          {children}
          <CartDrawerController />
          <FloatingWhatsApp />
          {/* confirms JS pre-paint so .js .reveal can gate the hidden state (no-JS stays visible) */}
          <Script
            id="confirm-js"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: `document.documentElement.classList.add("js")`,
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
