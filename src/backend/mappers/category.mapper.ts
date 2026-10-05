import { Category } from "@/backend/entities/Category";
import { CategoryDTO } from "@/backend/types/category.type";

export function mapCategoryToDTO(category: Category): CategoryDTO {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    image: category.image,
    is_active: Boolean(category.is_active),
    product_count: 0,
  };
}

export function toDTOWithCount(category: Category & { product_count?: number }): CategoryDTO {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    image: category.image,
    is_active: Boolean(category.is_active),
    product_count: Number(category.product_count ?? 0),
  };
}
