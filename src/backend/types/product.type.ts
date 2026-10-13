export interface ProductImageDTO {
  id: string;
  product_id: string;
  url: string;
  is_representative: boolean;
}

export interface UploadedProductImage {
  url: string;
  is_representative: boolean;
}

export interface CreateProductImageDTO {
  product_id: string;
  url: string;
  is_representative: boolean;
}

export interface CategorySimpleDTO {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  is_active: boolean;
  product_count: number;
}

export interface ProductDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  current_price: number;
  discount_percent: number;
  active_promotion: { id: string; title: string } | null;
  stock: number;
  category_id: string;
  is_active: boolean;
  is_feature: boolean;
  in_sale: boolean;
  sale: number | null;
  slug: string;
  product_images: ProductImageDTO[];
  categories: CategorySimpleDTO | null;
}

export interface GenericProductListDTO {
  id: string;
  name: string;
  price: number;
  is_active: boolean;
  product_image: {
    id: string;
    url: string;
  };
}

export interface CreateProductDTO {
  name: string;
  description?: string | null;
  price: number;
  stock?: number | null;
  category_id: string;
  is_active?: boolean | null;
  is_feature?: boolean | null;
  in_sale?: boolean | null;
  sale?: number | null;
  slug?: string;
  submission_id?: string | null;
}

export interface UpdateProductDTO {
  name?: string;
  description?: string | null;
  price?: number;
  stock?: number | null;
  category_id?: string;
  is_active?: boolean | null;
  is_feature?: boolean | null;
  in_sale?: boolean | null;
  sale?: number | null;
  slug?: string;
}
