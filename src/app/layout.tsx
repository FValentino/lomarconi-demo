import type { Metadata } from "next";
import { Alex_Brush, Bodoni_Moda, Bricolage_Grotesque, Cormorant_Garamond } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
  subsets: ["latin"],
  weight: "400",
});

// Only cross-cutting metadata lives here. Storefront titles/OG and the admin title are set by the
// segment layouts, so this root stays valid for /admin without leaking marketing copy into it.
// The favicon is per-tenant (design_config.brand.faviconUrl) in the storefront metadata; the root
// intentionally does not pin a store's logo so a new clone starts neutral.
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${cormorant.variable} ${bodoniModa.variable} ${alexBrush.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}