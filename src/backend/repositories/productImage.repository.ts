import { getDatabase } from "@/lib/data-source";
import { ProductImage } from "@/backend/entities/ProductImage";
import { Product } from "@/backend/entities/Product";
import { DeepPartial, In } from "typeorm";

import type { CreateProductImageDTO } from "@/backend/types/product-image.type";

export class ProductImageRepository {
  private static async getRepo() {
    const db = await getDatabase();
    return db.getRepository(ProductImage);
  }

  static async findByProductId(productId: string, tenantId: string): Promise<ProductImage[]> {
    const repo = await this.getRepo();
    return await repo.find({ where: { product_id: productId, tenant_id: tenantId } });
  }

  static async findByProductIds(productIds: string[], tenantId: string): Promise<ProductImage[]> {
    const repo = await this.getRepo();
    return await repo.find({ where: { product_id: In(productIds), tenant_id: tenantId } });
  }

  static async createMany(images: CreateProductImageDTO[], tenantId: string) {
    const repo = await this.getRepo();
    const productIds = [...new Set(images.map((image) => image.product_id))];
    const productCount = await repo.manager.getRepository(Product).countBy({
      id: In(productIds),
      tenant_id: tenantId,
    });
    if (productCount !== productIds.length) {
      throw new Error("Una o más imágenes hacen referencia a productos de otra tienda");
    }

    // En TypeORM, create() puede recibir un array y save() lo persiste eficientemente
    const newImages = repo.create(images.map((image) => ({ ...image, tenant_id: tenantId })) as DeepPartial<ProductImage>[]);
    return await repo.save(newImages);
  }

  static async deleteByProduct(product_id: string, tenantId: string) {
    const repo = await this.getRepo();
    
    // delete() en TypeORM acepta un objeto con criterios de búsqueda
    return await repo.delete({ product_id, tenant_id: tenantId });
  }

  static async deleteMany(ids: string[], tenantId: string) {
    const repo = await this.getRepo();
    return await repo.delete({ id: In(ids), tenant_id: tenantId });
  }
}