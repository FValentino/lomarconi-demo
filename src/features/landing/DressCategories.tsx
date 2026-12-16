import Image from "next/image";
import Link from "next/link";
import { Section } from "@/shared/Section";
import type { Product } from "@/features/catalogo/products";
import { WORK_CATEGORIES } from "@/features/catalogo/categories";
import { isStorefrontDemoMode } from "@/storefront/demo";

export function DressCategories({ products }: { products: Product[] }) {
  return (
    <Section
      headingId="categories-heading"
      eyebrow="Vestidos a medida"
      title="Tres momentos, infinitas formas de ser vos."
      lead="Elegí por dónde empezar. Cada diseño es una referencia que conversamos y adaptamos en la entrevista."
    >
      <ul className="grid gap-5 sm:grid-cols-3 sm:gap-4 lg:gap-6">
        {WORK_CATEGORIES.map((category, index) => {
          const product = products.find((entry) => entry.category === category.name);
          const image = product?.image ?? (isStorefrontDemoMode ? "/demo/atelier-detail.jpg" : null);
          const imageAlt = product?.alt ?? `Imagen de referencia de vestidos para ${category.name.toLowerCase()}.`;

          return (
            <li key={category.slug}>
              <Link
                href={`/trabajos/${category.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                  {image ? (
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 33vw, 100vw"
                      unoptimized={typeof image === "string"}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      priority={index === 0}
                    />
                  ) : (
                    <div className="flex h-full items-end bg-secondary p-6">
                      <span className="font-display text-4xl text-ink/40">{category.name}</span>
                    </div>
                  )}
                  <span className="absolute inset-x-0 bottom-0 bg-primary/90 px-5 pb-5 pt-10 text-on-primary">
                    <span className="block font-display text-3xl font-medium">{category.name}</span>
                    <span className="mt-1 block max-w-xs text-sm text-on-primary/85">
                      {category.description}
                    </span>
                  </span>
                </div>
                <span className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-accent/70 underline-offset-4">
                  Ver trabajos
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
