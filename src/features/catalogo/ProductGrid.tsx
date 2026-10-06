"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import type { Product } from "@/features/catalogo/products";
import { ProductCard } from "@/features/catalogo/ProductCard";
import { useCart } from "@/features/catalogo/CartProvider";

type SortOption =
  | "alphabetical-asc"
  | "alphabetical-desc"
  | "price-asc"
  | "price-desc";

type PriceFilter = "all" | "with-price" | "price-consult";
interface FilterValues {
  search: string;
  sortOption: SortOption;
  selectedCategory: string;
  priceFilter: PriceFilter;
}

const DEFAULT_FILTERS: FilterValues = {
  search: "",
  sortOption: "alphabetical-asc",
  selectedCategory: "Todos",
  priceFilter: "all",
};

function getPriceValue(product: Product) {
  return typeof product.priceFrom === "number" && product.priceFrom > 0 ? product.priceFrom : Number.POSITIVE_INFINITY;
}

export function ProductGrid({ products }: { products: Product[] }) {
  const { whatsappNumber } = useCart();
  const categories = ["Todos", ...new Set(products.map((product) => product.category))];
  const [search, setSearch] = useState(DEFAULT_FILTERS.search);
  const [sortOption, setSortOption] = useState<SortOption>(DEFAULT_FILTERS.sortOption);
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_FILTERS.selectedCategory);
  const [priceFilter, setPriceFilter] = useState<PriceFilter>(DEFAULT_FILTERS.priceFilter);
  const [draftFilters, setDraftFilters] = useState<FilterValues>(DEFAULT_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterButtonRef = useRef<HTMLButtonElement>(null);
  const filterCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isFilterOpen) return;

    const previousOverflow = document.body.style.overflow;
    const filterButton = filterButtonRef.current;
    const focusTimeout = window.setTimeout(() => filterCloseRef.current?.focus(), 0);
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsFilterOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimeout);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      filterButton?.focus();
    };
  }, [isFilterOpen]);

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
  }, [priceFilter, products, search, selectedCategory, sortOption]);

  const hasFilters = search.trim().length > 0 || selectedCategory !== "Todos" || priceFilter !== "all";
  const activeFilterCount = [
    search.trim().length > 0,
    selectedCategory !== "Todos",
    priceFilter !== "all",
  ].filter(Boolean).length;

  function resetFilters() {
    setSearch(DEFAULT_FILTERS.search);
    setSelectedCategory(DEFAULT_FILTERS.selectedCategory);
    setPriceFilter(DEFAULT_FILTERS.priceFilter);
    setSortOption(DEFAULT_FILTERS.sortOption);
    setDraftFilters(DEFAULT_FILTERS);
  }

  function openFilters() {
    setDraftFilters({ search, sortOption, selectedCategory, priceFilter });
    setIsFilterOpen(true);
  }

  function applyFilters() {
    setSearch(draftFilters.search);
    setSortOption(draftFilters.sortOption);
    setSelectedCategory(draftFilters.selectedCategory);
    setPriceFilter(draftFilters.priceFilter);
    setIsFilterOpen(false);
  }

  return (
    <Section
      headingId="catalogo-grid-heading"
      eyebrow="Catálogo"
      title="Todos los productos"
      lead="Elegí el tuyo: cada pieza se teje a mano y se entrega o envía a donde estés."
      align="center"
    >
      <div className="mb-8 hidden rounded-radius-card bg-secondary/25 p-4 shadow-soft md:block sm:p-5">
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
                resetFilters();
              }}
              className="text-sm font-medium text-ink underline underline-offset-4 hover:text-ink/80"
            >
              Limpiar filtros
            </button>
          </div>
        ) : null}
      </div>

      <button
        ref={filterButtonRef}
        type="button"
        onClick={openFilters}
        aria-haspopup="dialog"
        aria-expanded={isFilterOpen}
        className="fixed bottom-5 left-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-background shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:hidden"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
          <path d="M4 7h16M7 12h10m-7 5h4" />
          <circle cx="8" cy="7" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="11" cy="17" r="1.5" fill="currentColor" stroke="none" />
        </svg>
        Filtros{activeFilterCount > 0 ? ` · ${activeFilterCount}` : ""}
      </button>

      <div
        className={`fixed inset-0 z-40 bg-ink/30 transition-opacity duration-300 md:hidden ${
          isFilterOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      >
        <button type="button" onClick={() => setIsFilterOpen(false)} className="absolute inset-0 size-full cursor-default" tabIndex={-1} aria-label="Cerrar filtros" />
      </div>

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-filters-heading"
        aria-hidden={!isFilterOpen}
        inert={!isFilterOpen}
        className={`fixed inset-x-0 bottom-0 z-50 flex max-h-[90svh] flex-col rounded-t-[1.25rem] border-t border-ink/10 bg-background shadow-[0_-20px_60px_rgba(17,17,17,0.18)] transition-transform duration-300 ease-out md:hidden ${
          isFilterOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink/60">Encontrá tu pieza</p>
            <h2 id="mobile-filters-heading" className="mt-1 font-display text-2xl font-semibold text-ink">Filtros</h2>
          </div>
          <button
            ref={filterCloseRef}
            type="button"
            onClick={() => setIsFilterOpen(false)}
            aria-label="Cerrar filtros"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/20 text-xl text-ink transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            ×
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Buscar</span>
            <input
              type="search"
              value={draftFilters.search}
              onChange={(event) => setDraftFilters((current) => ({ ...current, search: event.target.value }))}
              placeholder="Producto o detalle"
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-3 text-base text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Categoría</span>
            <select
              value={draftFilters.selectedCategory}
              onChange={(event) => setDraftFilters((current) => ({ ...current, selectedCategory: event.target.value }))}
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Precio</span>
            <select
              value={draftFilters.priceFilter}
              onChange={(event) => setDraftFilters((current) => ({ ...current, priceFilter: event.target.value as PriceFilter }))}
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <option value="all">Todos</option>
              <option value="with-price">Con precio</option>
              <option value="price-consult">Precio a consultar</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Ordenar</span>
            <select
              value={draftFilters.sortOption}
              onChange={(event) => setDraftFilters((current) => ({ ...current, sortOption: event.target.value as SortOption }))}
              className="w-full rounded-radius-button border border-ink/20 bg-background px-3 py-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <option value="alphabetical-asc">A–Z</option>
              <option value="alphabetical-desc">Z–A</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </label>
        </div>

        <div className="flex gap-3 border-t border-ink/10 bg-background px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
          <button
            type="button"
            onClick={() => setDraftFilters(DEFAULT_FILTERS)}
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-radius-button border border-ink/25 px-4 py-3 text-sm font-medium text-ink hover:bg-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Limpiar
          </button>
          <button
            type="button"
            onClick={applyFilters}
            className="inline-flex min-h-12 flex-[1.5] items-center justify-center rounded-radius-button bg-primary px-4 py-3 text-sm font-medium text-on-primary hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Aplicar filtros
          </button>
        </div>
      </aside>

      {filteredProducts.length === 0 ? (
        <div className="rounded-radius-card border border-dashed border-ink/20 bg-secondary/20 px-6 py-10 text-center">
          <p className="font-display text-2xl font-semibold text-ink">No encontramos productos con esos filtros.</p>
          <p className="mt-2 text-sm text-ink/70">Probá cambiar la búsqueda o limpiar los filtros para ver más opciones.</p>
          <button
            type="button"
            onClick={() => {
              resetFilters();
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
              <ProductCard product={product} whatsappNumber={whatsappNumber} />
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  );
}