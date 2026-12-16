import type { Metadata } from "next";
import { CartPage } from "@/features/catalogo/CartPage";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title: "Mi consulta",
    description: "Revisá los trabajos que te inspiran y coordiná una entrevista por WhatsApp.",
    alternates: { canonical: new URL("/mi-consulta", siteUrl).toString() },
  };
}

export default function MiConsultaRoute() {
  return <CartPage />;
}
