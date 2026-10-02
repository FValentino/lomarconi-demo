"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { products, type Product } from "@/features/catalogo/products";
import { ProductCard } from "@/features/catalogo/ProductCard";

type SortOption =
  | "alphabetical-asc"
  | "alphabetical-desc"
  | "price-asc"
  | "price-desc";

type PriceFilter = "all" | "with-price" | "price-consult";

const categories = ["Todos", ...new Set(products.map((product) => product.category))];

function getPriceValue(product: Product) {
  return typeof product.priceFrom === "number" && product.priceFrom > 0 ? product.priceFrom : Number.POSITIVE_INFINITY;
}

export function ProductGrid() {
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("alphabetical-asc");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const nextProducts = products.filter((product) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;

      const matchesPriceFilter =
        priceFilter === "all" ||
        (priceFilter === "with-price" && typeof product.priceFrom === "number" && product.priceFrom > 0) ||
        (priceFilter === "price-consult" && (!product.priceFrom || product.priceFrom <= 0));

      return matchesSearch && matchesCategory && matchesPriceFilter;
    });

    return [...nextProducts].sort((a, b) => {
      switch (sortOption) {
        case "alphabetical-desc":
          return b.name.localeCompare(a.name, "es");
        case "price-asc":
          return getPriceValue(a) - getPriceValue(b);
        case "price-desc":
          return getPriceValue(b) - getPriceValue(a);
        case "alphabetical-asc":
        default:
          return a.name.localeCompare(b.name, "es");
      }
    });
  }, [priceFilter, search, selectedCategory, sortOption]);

  const hasFilters = search.trim().length > 0 || selectedCategory !== "Todos" || priceFilter !== "all";

  return (
    <Section
      headingId="catalogo-grid-heading"
      eyebrow="Catálogo"
      title="Todos los productos"
      lead="Elegí el tuyo: cada pieza se teje a mano y se entrega o envía a donde estés."
      align="center"
    >
      <div className="mb-8 rounded-radius-card bg-secondary/25 p-4 shadow-soft sm:p-5">
        <div className="flex flex-wrap items-center gap-2 pb-4">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-10 items-center justify-center rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-background"
                    : "border-ink/20 bg-background text-ink hover:bg-secondary/70"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Buscar</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar producto o detalle"
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-2.5 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Ordenar</span>
            <select
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value as SortOption)}
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <option value="alphabetical-asc">A–Z</option>
              <option value="alphabetical-desc">Z–A</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Categoría</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Precio</span>
            <select
              value={priceFilter}
              onChange={(event) => setPriceFilter(event.target.value as PriceFilter)}
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <option value="all">Todos</option>
              <option value="with-price">Con precio</option>
              <option value="price-consult">Precio a consultar</option>
            </select>
          </label>
        </div>

        {hasFilters ? (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("Todos");
                setPriceFilter("all");
                setSortOption("alphabetical-asc");
              }}
              className="text-sm font-medium text-ink underline underline-offset-4 hover:text-ink/80"
            >
              Limpiar filtros
            </button>
          </div>
        ) : null}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-radius-card border border-dashed border-ink/20 bg-secondary/20 px-6 py-10 text-center">
          <p className="font-display text-2xl font-semibold text-ink">No encontramos productos con esos filtros.</p>
          <p className="mt-2 text-sm text-ink/70">Probá cambiar la búsqueda o limpiar los filtros para ver más opciones.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("Todos");
              setPriceFilter("all");
              setSortOption("alphabetical-asc");
            }}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-radius-button bg-primary px-5 py-2.5 text-sm font-medium text-on-primary hover:bg-primary/80"
          >
            Ver todos los productos
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Reveal as="li" key={product.id}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  );
}