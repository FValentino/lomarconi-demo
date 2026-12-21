"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import type { Product } from "@/features/catalogo/products";
import { ProductCard } from "@/features/catalogo/ProductCard";
import { buildWaLink, waMessages } from "@/shared/whatsapp";
import { useCart } from "@/features/catalogo/CartProvider";
import type { CatalogFilterValues } from "@/features/catalogo/catalog-filters";
import { DEFAULT_CATALOG_FILTERS } from "@/features/catalogo/catalog-filters";
import { MobileCatalogFilters } from "@/features/catalogo/MobileCatalogFilters";

interface ProductGridProps {
  products: Product[];
  initialCategory?: string;
  title?: string;
  lead?: string;
}

export function ProductGrid({
  products,
  initialCategory,
  title = "Trabajos hechos a medida.",
  lead = "Cada diseño es un punto de partida. Mirá, guardá los que te inspiran y contanos tu idea.",
}: ProductGridProps) {
  const { whatsappNumber } = useCart();
  const categories = useMemo(
    () => ["Todos", ...new Set(products.map((product) => product.category))],
    [products],
  );
  const [filters, setFilters] = useState<CatalogFilterValues>(() =>
    categories.includes(initialCategory ?? "")
      ? { ...DEFAULT_CATALOG_FILTERS, selectedCategory: initialCategory ?? "Todos" }
      : DEFAULT_CATALOG_FILTERS,
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        !normalizedSearch || product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        filters.selectedCategory === "Todos" || product.category === filters.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [filters, products]);

  const activeFilterCount = Number(filters.search.trim().length > 0) +
    Number(filters.selectedCategory !== "Todos");
  const waHref = buildWaLink(waMessages.customOrder, whatsappNumber);

  function resetFilters() {
    setFilters(DEFAULT_CATALOG_FILTERS);
  }

  return (
    <Section headingId="catalogo-grid-heading" title={title} lead={lead}>
      <div className="mb-8 border-y border-ink/15 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
            {categories.map((category) => {
              const active = filters.selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilters((current) => ({ ...current, selectedCategory: category }))}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center border px-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ink/25 bg-background text-ink hover:bg-secondary/50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <label className="block md:w-64">
            <span className="sr-only">Buscar por nombre</span>
            <input
              type="search"
              value={filters.search}
              onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
              placeholder="Buscar por nombre"
              className="min-h-11 w-full border border-ink/20 bg-background px-3 py-2 text-sm text-ink placeholder:text-ink/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
          </label>
        </div>
        {activeFilterCount > 0 ? (
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-ink underline underline-offset-4"
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>

      <MobileCatalogFilters
        categories={categories}
        filters={filters}
        activeFilterCount={activeFilterCount}
        onApply={setFilters}
        onReset={resetFilters}
      />

      {filteredProducts.length === 0 ? (
        <div role="status" className="border-y border-ink/20 px-6 py-12 text-center">
          <p className="font-display text-3xl font-medium text-ink">No encontramos trabajos con ese nombre.</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            Probá con otra búsqueda o contanos directamente qué vestido estás imaginando.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-6">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-11 items-center border-b border-ink text-sm font-medium text-ink"
            >
              Ver todos los trabajos
            </button>
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border-b border-ink/35 text-sm font-medium text-ink"
              >
                Contanos tu idea por WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {filteredProducts.map((product, index) => {
            const isLead = index % 5 === 0;
            return (
              <Reveal
                as="li"
                key={product.id}
                className={isLead ? "col-span-2 md:col-span-2 xl:col-span-2" : "mx-auto w-full max-w-[20rem] md:max-w-none"}
              >
                <ProductCard
                  product={product}
                  priority={index < 2}
                  aspectClassName={isLead ? "aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/3]" : "aspect-[4/5]"}
                />
              </Reveal>
            );
          })}
        </ul>
      )}
      <p className="mt-10 text-center text-sm text-ink/60">
        {filteredProducts.length} {filteredProducts.length === 1 ? "trabajo" : "trabajos"} para mirar.
      </p>
      <Link href="/mi-consulta" className="sr-only">Ir a mi consulta</Link>
    </Section>
  );
}
