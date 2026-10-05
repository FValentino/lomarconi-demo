export interface ProductImageDTO {
  id: string;
  product_id: string;
  url: string;
  is_representative: boolean;
}

export interface CreateProductImageDTO {
  product_id: string;
  url: string;
  is_representative: boolean;
}

export interface UploadedProductImage {
  url: string;
  is_representative: boolean;
}
