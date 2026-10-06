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
    return await repo.find({
      where: { product_id: productId, tenant_id: tenantId },
      order: { sort_order: "ASC", id: "ASC" },
    });
  }

  static async findByProductIds(productIds: string[], tenantId: string): Promise<ProductImage[]> {
    const repo = await this.getRepo();
    return await repo.find({
      where: { product_id: In(productIds), tenant_id: tenantId },
      order: { sort_order: "ASC", id: "ASC" },
    });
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

    // Append, not incoming-array index: existing rows were backfilled to
    // 0..n-1 per product, so index-based offsets would collide and interleave.
    const maxRows = await repo
      .createQueryBuilder("image")
      .select("image.product_id", "product_id")
      .addSelect("MAX(image.sort_order)", "max_sort_order")
      .where("image.product_id IN (:...productIds)", { productIds })
      .andWhere("image.tenant_id = :tenantId", { tenantId })
      .groupBy("image.product_id")
      .getRawMany<{ product_id: string; max_sort_order: string | null }>();

    const nextOffsets = new Map<string, number>(productIds.map((productId) => [productId, 0]));
    for (const row of maxRows) {
      nextOffsets.set(row.product_id, Number(row.max_sort_order ?? -1) + 1);
    }

    // En TypeORM, create() puede recibir un array y save() lo persiste eficientemente
    const newImages = repo.create(
      images.map((image) => {
        const offset = nextOffsets.get(image.product_id) ?? 0;
        nextOffsets.set(image.product_id, offset + 1);
        return { ...image, tenant_id: tenantId, sort_order: offset };
      }) as DeepPartial<ProductImage>[]
    );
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