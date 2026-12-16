import type { Metadata } from "next";
import { ProcessPage } from "@/features/landing/ProcessPage";
import { getStorefrontBusiness, getStorefrontHomeContent } from "@/storefront/data";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title: "Cómo trabajamos",
    description: "Conocé el proceso, las pruebas y los tiempos para crear tu vestido a medida.",
    alternates: { canonical: new URL("/como-trabajamos", siteUrl).toString() },
  };
}

export default async function ComoTrabajamosRoute() {
  const [home, info] = await Promise.all([getStorefrontHomeContent(), getStorefrontBusiness()]);
  const message = info.brand.whatsappDefaultMessage?.trim() || waMessages.general;
  return <ProcessPage steps={home.process} waHref={buildWaLink(message, info.whatsappNumber)} />;
}
