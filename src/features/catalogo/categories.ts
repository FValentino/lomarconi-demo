export const WORK_CATEGORIES = [
  {
    name: "Novias",
    slug: "novias",
    description: "Un vestido para vivir el día a tu manera.",
  },
  {
    name: "Quinceañeras",
    slug: "quinceaneras",
    description: "Un diseño soñado, con espacio para conversar en familia.",
  },
  {
    name: "Egresadas",
    slug: "egresadas",
    description: "Una noche especial, un diseño propio.",
  },
] as const;

export type WorkCategoryName = (typeof WORK_CATEGORIES)[number]["name"];
export type WorkCategorySlug = (typeof WORK_CATEGORIES)[number]["slug"];

export function categorySlug(name: string): string {
  const curated = WORK_CATEGORIES.find((category) => category.name === name);
  if (curated) return curated.slug;

  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categoryFromSlug(slug: string): WorkCategoryName | null {
  return WORK_CATEGORIES.find((category) => category.slug === slug)?.name ?? null;
}
