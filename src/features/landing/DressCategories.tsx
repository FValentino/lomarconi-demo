import Image from "next/image";
import Link from "next/link";
import { Section } from "@/shared/Section";
import type { Product } from "@/features/catalogo/products";
import { WORK_CATEGORIES } from "@/features/catalogo/categories";
import { isStorefrontDemoMode } from "@/storefront/demo";

export function DressCategories({ products }: { products: Product[] }) {
  return (
    <Section
      id="categorias"
      headingId="categories-heading"
      eyebrow="Vestidos a medida"
      title="Tres momentos, infinitas formas de ser vos."
      lead="Elegí por dónde empezar. Cada diseño es una referencia que conversamos y adaptamos en la entrevista."
      className="bg-background !py-10 sm:!py-14 lg:!py-16 [&>div>div:last-child]:!mt-8"
    >
      <ul className="grid gap-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
        {WORK_CATEGORIES.map((category, index) => {
          const product = products.find((entry) => entry.category === category.name);
          const image = product?.image ?? (isStorefrontDemoMode ? "/demo/atelier-detail.jpg" : null);
          const imageAlt = product?.alt ?? `Imagen de referencia de vestidos para ${category.name.toLowerCase()}.`;
          const href = `/trabajos/${category.slug}`;
          const isMiddle = index === 1;

          return (
            <li
              key={category.slug}
              className={`mx-auto flex w-full max-w-[20rem] flex-col sm:max-w-none ${isMiddle ? "lg:pt-7" : ""}`.trim()}
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[76%] bg-secondary/35"
                />
                <div className="relative px-4 pt-4 sm:px-5 sm:pt-5">
                  <Link
                    href={href}
                    aria-label={`Ver trabajos de ${category.name.toLowerCase()}`}
                    className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <div className="relative aspect-[4/5] max-h-[46vh] w-full overflow-hidden bg-secondary/50 sm:aspect-[5/6] sm:max-h-[50vh] lg:max-h-[54vh]">
                      {image ? (
                        <Image
                          src={image}
                          alt={imageAlt}
                          fill
                          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 78vw"
                          unoptimized={typeof image === "string"}
                          className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:transform-none group-hover:scale-[1.04]"
                          priority={index === 0}
                        />
                      ) : (
                        <div className="flex h-full w-full items-end bg-secondary/60 p-6">
                          <span className="font-display text-4xl text-ink/40">{category.name}</span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent opacity-60 transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-100"
                      />
                    </div>
                  </Link>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-4 pt-4 sm:px-5">
                <div className="flex flex-1 flex-col border-t border-ink/20 pt-4">
                  <div className="flex items-center gap-3">
                    <p className="text-[0.74rem] font-medium uppercase tracking-[0.24em] text-ink/75">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <span aria-hidden="true" className="h-px w-14 bg-accent/90" />
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-normal leading-none tracking-[-0.02em] text-ink sm:text-[2rem]">
                    {category.name}
                  </h3>
                  <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-ink/80">
                    {category.description}
                  </p>
                  <Link
                    href={href}
                    className="group/link mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-4 text-sm font-medium tracking-[0.01em] text-ink"
                  >
                    <span className="border-b border-ink/35 pb-0.5 transition-colors duration-300 group-hover/link:border-ink">
                      Ver trabajos
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-ink/70 transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:transform-none group-hover/link:translate-x-1 group-hover/link:text-ink"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
