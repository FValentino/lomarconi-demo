import { ProductImageRepository } from "@/backend/repositories/productImage.repository"
import { UploadedProductImage } from "@/backend/types/product.type"
import { ProductImageMapper } from "@/backend/mappers/image.mapper"

export class ProductImageService {
  static async createForProduct(
    product_id: string,
    images: UploadedProductImage[],
    tenantId: string
  ) {
    if (!images.length) return

    const mappedImages = ProductImageMapper.toCreateMany(
      product_id,
      images
    )

    return ProductImageRepository.createMany(mappedImages, tenantId)
  }

  static async deleteMany(ids: string[], tenantId: string) {
    return ProductImageRepository.deleteMany(ids, tenantId)
  }

  static async findByProductId(id: string, tenantId: string) {
    return ProductImageRepository.findByProductId(id, tenantId)
  }

  static async findByProductIds(ids: string[], tenantId: string) {
    return ProductImageRepository.findByProductIds(ids, tenantId)
  }
}