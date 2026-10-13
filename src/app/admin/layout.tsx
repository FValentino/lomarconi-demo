import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Abrazo de Oso - Panel de Administración",
    template: "%s — Panel de Administración",
  },
  description: "Gestión de productos, categorías y promociones.",
  robots: { index: false, follow: false },
};

// Plain nested layout (no <html>/<body>): it exists only to override the storefront metadata
// without becoming a second root layout, which would force a full page load on navigation.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}