import type { Metadata } from "next";
import { FaqPage } from "@/features/faq/FaqPage";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title: "Preguntas frecuentes",
    description: "Conocé el proceso, los tiempos y las pruebas para crear tu vestido a medida.",
    alternates: { canonical: new URL("/preguntas-frecuentes", siteUrl).toString() },
  };
}

export default function PreguntasFrecuentesRoute() {
  return <FaqPage />;
}
