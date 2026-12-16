import type { Metadata } from "next";
import { LorenaPage } from "@/features/about/LorenaPage";
import { getStorefrontBusiness } from "@/storefront/data";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title: "Lorena",
    description: "Conocé la historia de Lorena Marconi y su forma de crear vestidos a medida.",
    alternates: { canonical: new URL("/lorena", siteUrl).toString() },
  };
}

export default async function LorenaRoute() {
  const info = await getStorefrontBusiness();
  const message = info.brand.whatsappDefaultMessage?.trim() || waMessages.general;
  return <LorenaPage waHref={buildWaLink(message, info.whatsappNumber)} />;
}
