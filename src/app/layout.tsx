import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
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

// Only cross-cutting metadata lives here. Storefront titles/OG and the admin title are set by the
// segment layouts, so this root stays valid for /admin without leaking marketing copy into it.
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  icons: {
    icon: "/logo-window.png",
    shortcut: "/logo-window.png",
    apple: "/logo-window.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}