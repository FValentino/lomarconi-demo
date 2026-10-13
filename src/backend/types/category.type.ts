export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  is_active: boolean;
  product_count: number;
}

export interface CreateCategoryDTO {
  name: string;
  slug?: string;
  image?: string | null;
  is_active?: boolean | null;
}

export interface UpdateCategoryDTO {
  name?: string;
  slug?: string;
  image?: string | null;
  is_active?: boolean | null;
}
