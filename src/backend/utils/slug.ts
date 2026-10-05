export function makeSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ensureCategorySlugUnique(
  existingSlug: { id: string } | string | null | undefined,
  currentId?: string
): void {
  if (existingSlug && typeof existingSlug === "object" && (!currentId || existingSlug.id !== currentId)) {
    throw new Error("Ya existe una categoría con ese slug");
  }
  if (existingSlug && typeof existingSlug === "string" && currentId) {
    // If we get a string slug back when checking for different id, treat as conflict in context
    throw new Error("Ya existe una categoría con ese slug");
  }
}

export function ensureProductSlugUnique(
  existingSlug: { id: string } | string | null | undefined,
  currentId?: string
): void {
  if (existingSlug && typeof existingSlug === "object" && (!currentId || existingSlug.id !== currentId)) {
    throw new Error("Ya existe un producto con ese slug");
  }
  if (existingSlug && typeof existingSlug === "string" && currentId) {
    throw new Error("Ya existe un producto con ese slug");
  }
}
