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
      <div className="bg-secondary/40 px-4 py-4 sm:px-6 sm:py-5">
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
          {WORK_CATEGORIES.map((category, index) => {
            const product = products.find((entry) => entry.category === category.name);
            const image = product?.image ?? (isStorefrontDemoMode ? "/demo/atelier-detail.jpg" : null);
            const imageAlt = product?.alt ?? `Imagen de referencia de vestidos para ${category.name.toLowerCase()}.`;

            return (
              <li key={category.slug} className="mx-auto w-full max-w-[18rem] lg:max-w-none">
                <div className="group mx-auto block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                  <div className="relative mx-auto aspect-[4/5] w-[62%] overflow-hidden sm:w-[66%]">
                    {image ? (
                      <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 24vw, 58vw"
                        unoptimized={typeof image === "string"}
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        priority={index === 0}
                      />
                    ) : (
                      <div className="flex h-full w-full items-end bg-secondary/60 p-6">
                        <span className="font-display text-4xl text-ink/40">{category.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <ul className="mt-4 hidden sm:grid sm:grid-cols-2  lg:grid-cols-3">
        {WORK_CATEGORIES.map((category, index) => (
          <li key={`${category.slug}-detail`} className="mx-auto w-full max-w-[18rem] lg:max-w-none">
            <div className="mx-auto w-[80%] border-t border-ink/15 pt-2">
              <div className="flex items-center gap-3">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ink/60">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-accent" />
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-normal leading-none tracking-[-0.02em] text-ink lg:text-3xl">
                {category.name}
              </h3>
              <Link
                href={`/trabajos/${category.slug}`}
                className="mt-2 inline-flex min-h-11 w-fit items-center text-sm font-medium text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Ver trabajos
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
