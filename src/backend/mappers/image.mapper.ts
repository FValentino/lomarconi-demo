// mappers/productImage.mapper.ts
import { CreateProductImageDTO, UploadedProductImage } from "@/backend/types/product.type"

export class ProductImageMapper {
  static toCreateMany(
    product_id: string,
    images: UploadedProductImage[]
  ): CreateProductImageDTO[] {
    return images.map((img) => ({
      product_id,
      url: img.url,
      is_representative: img.is_representative,
    }))
  }
}
