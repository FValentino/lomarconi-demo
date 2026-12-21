"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { featuredSection } from "@/features/landing/data/copy";
import type { Product } from "@/features/catalogo/products";

const FILTERS = ["Todas", "Novias", "Quinceañeras", "Egresadas"] as const;

type CategoryFilter = (typeof FILTERS)[number];

export function FeaturedProducts({ products }: { products: Product[] }) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("Todas");

  const categories = useMemo(() => {
    const available = new Set(products.map((product) => product.category));
    return FILTERS.filter((filter) => filter === "Todas" || available.has(filter));
  }, [products]);

  const filteredProducts = useMemo(
    () => (activeFilter === "Todas" ? products : products.filter((product) => product.category === activeFilter)),
    [activeFilter, products],
  );

  return (
    <Section
      id="trabajos"
      headingId="featured-heading"
      eyebrow={featuredSection.eyebrow}
      title={featuredSection.title}
      lead={featuredSection.lead}
      align="center"
      className="bg-[#F7F3EE] !py-8 sm:!py-10 lg:!py-12 [&>div>div:last-child]:!mt-6"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {categories.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
              aria-pressed={isActive}
              className={`relative min-h-11 px-1 text-sm font-medium tracking-[0.02em] transition-colors duration-300 ${
                isActive ? "text-ink" : "text-ink/55 hover:text-ink"
              }`}
            >
              {category}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-px bg-accent transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8">
        {filteredProducts.map((product, index) => (
          <Reveal as="li" key={product.id} className="mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-[21rem]">
            <article className="group">
              <Link
                href={`/trabajo/${product.id}`}
                aria-label={`Ver detalle de ${product.name}`}
                className="relative block aspect-[4/5] max-h-[46vh] w-full overflow-hidden bg-secondary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:max-h-[50vh] lg:max-h-[52vh]"
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  priority={index < 3}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 36vw, 72vw"
                  unoptimized={typeof product.image === "string"}
                  className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:transform-none group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink/0 transition-colors duration-500 motion-reduce:transition-none group-hover:bg-ink/18"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-center bg-gradient-to-t from-ink/45 to-transparent px-4 pb-5 pt-16 opacity-0 transition-all duration-500 motion-reduce:transition-none motion-reduce:translate-y-0 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-2 border-b border-white/70 pb-0.5 text-sm font-medium tracking-[0.01em] text-white">
                    Ver detalle
                    <span className="transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
              <div className="pt-3 text-center">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ink/60">
                  {product.category}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-normal leading-none tracking-[-0.02em] text-ink sm:text-3xl">
                  <Link
                    href={`/trabajo/${product.id}`}
                    className="transition-colors duration-300 hover:text-ink/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    {product.name}
                  </Link>
                </h3>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      {filteredProducts.length === 0 ? (
        <p role="status" className="mt-10 text-center text-sm leading-relaxed text-ink/70">
          No hay piezas en esta categoría por ahora.
        </p>
      ) : null}
    </Section>
  );
}
