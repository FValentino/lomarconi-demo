import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NightGallery } from "@/features/landing/NightGallery";
import { getStorefrontSnapshot } from "@/storefront/data";
import { requirePublicTenant } from "@/lib/current-tenant";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title: "La noche de las clientas",
    description: "Las clientas en su evento, con su vestido a medida.",
    alternates: { canonical: new URL("/la-noche", siteUrl).toString() },
  };
}

export default async function LaNocheRoute() {
  const tenant = await requirePublicTenant();
  const { business, home } = await getStorefrontSnapshot(tenant?.id);
  if (!business.sections.galeria || home.gallery.length === 0) notFound();

  return (
    <main id="contenido" tabIndex={-1} className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-center font-display text-4xl font-normal leading-tight text-ink sm:text-5xl">
        La noche de las clientas
      </h1>
      <p className="mt-3 text-center text-base text-ink/75">El vestido puesto, en el día para el que fue hecho.</p>
      <NightGallery items={home.gallery} />
    </main>
  );
}
