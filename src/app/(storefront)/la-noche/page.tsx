import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LaNocheGallery } from "@/features/landing/LaNocheGallery";
import { getStorefrontBusiness, getStorefrontHomeContent } from "@/storefront/data";

export const metadata: Metadata = {
  title: "La noche de las clientas",
  description: "El vestido puesto, en el día para el que fue hecho.",
};

export default async function LaNochePage() {
  const [business, home] = await Promise.all([getStorefrontBusiness(), getStorefrontHomeContent()]);

  if (business.sections.galeria === false || home.gallery.length === 0) {
    notFound();
  }

  return (
    <main id="contenido" tabIndex={-1} className="bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-ink/60 sm:text-xs">La noche</p>
          <h1 className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
            La noche de las clientas
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
            El vestido puesto, en el día para el que fue hecho.
          </p>
        </div>
        <LaNocheGallery items={home.gallery} />
      </div>
    </main>
  );
}
