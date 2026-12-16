export interface CatalogFilterValues {
  search: string;
  selectedCategory: string;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterValues = {
  search: "",
  selectedCategory: "Todos",
};
