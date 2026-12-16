"use client";

import { useEffect, useRef, useState } from "react";
import type { CatalogFilterValues } from "@/features/catalogo/catalog-filters";
import { DEFAULT_CATALOG_FILTERS } from "@/features/catalogo/catalog-filters";

interface MobileCatalogFiltersProps {
  categories: string[];
  filters: CatalogFilterValues;
  activeFilterCount: number;
  onApply: (filters: CatalogFilterValues) => void;
  onReset: () => void;
}

export function MobileCatalogFilters({
  categories,
  filters,
  activeFilterCount,
  onApply,
  onReset,
}: MobileCatalogFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(filters);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = buttonRef.current;
    const previousOverflow = document.body.style.overflow;
    const focusTimeout = window.setTimeout(() => closeRef.current?.focus(), 0);
    document.body.style.overflow = "hidden";
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimeout);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isOpen]);

  function openFilters() {
    setDraft(filters);
    setIsOpen(true);
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={openFilters}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="fixed bottom-20 left-5 z-30 inline-flex min-h-12 items-center border border-primary bg-primary px-5 text-sm font-medium text-on-primary md:hidden"
      >
        Buscar y filtrar{activeFilterCount > 0 ? ` · ${activeFilterCount}` : ""}
      </button>

      <div
        className={`fixed inset-0 z-40 bg-ink/30 transition-opacity md:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 size-full cursor-default"
          tabIndex={-1}
          aria-label="Cerrar búsqueda y filtros"
        />
      </div>

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-filters-heading"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-x-0 bottom-0 z-50 flex max-h-[90svh] flex-col border-t border-ink/10 bg-background pb-[env(safe-area-inset-bottom)] transition-transform md:hidden ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 id="mobile-filters-heading" className="font-display text-2xl font-medium text-ink">
            Buscar y filtrar
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar búsqueda y filtros"
            className="inline-flex size-11 items-center justify-center border border-ink/20 text-xl text-ink"
          >
            ×
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Buscar por nombre</span>
            <input
              type="search"
              value={draft.search}
              onChange={(event) => setDraft((current) => ({ ...current, search: event.target.value }))}
              placeholder="Nombre del trabajo"
              className="min-h-12 w-full border border-ink/20 bg-background px-3 py-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink/80">Categoría</span>
            <select
              value={draft.selectedCategory}
              onChange={(event) =>
                setDraft((current) => ({ ...current, selectedCategory: event.target.value }))
              }
              className="min-h-12 w-full border border-ink/20 bg-background px-3 py-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
        </div>

        <div className="flex gap-3 border-t border-ink/10 px-5 py-4">
          <button
            type="button"
            onClick={() => {
              setDraft(DEFAULT_CATALOG_FILTERS);
              onReset();
              setIsOpen(false);
            }}
            className="inline-flex min-h-12 flex-1 items-center justify-center border border-ink/25 px-4 text-sm font-medium text-ink"
          >
            Limpiar
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              setIsOpen(false);
            }}
            className="inline-flex min-h-12 flex-[1.5] items-center justify-center bg-primary px-4 text-sm font-medium text-on-primary"
          >
            Ver trabajos
          </button>
        </div>
      </aside>
    </>
  );
}
