import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Navbar } from "@/shared/Navbar";
import { FloatingWhatsApp } from "@/shared/FloatingWhatsApp";
import { CartProvider } from "@/features/catalogo/CartProvider";
import { CartDrawerController } from "@/features/catalogo/CartDrawerController";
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

export const metadata: Metadata = {
  title: {
    default: "Abrazo de Oso — Amigurumis tejidos a mano",
    template: "%s — Abrazo de Oso",
  },
  description:
    "Amigurumis tejidos a mano que cuentan historias. Regalos únicos hechos con amor, listos para abrazar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <CartProvider>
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
