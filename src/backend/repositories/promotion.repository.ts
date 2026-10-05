import { getDatabase } from "@/lib/data-source";
import { Promotion } from "@/backend/entities/Promotion";
import { Product } from "@/backend/entities/Product";
import { Category } from "@/backend/entities/Category";
import type { CreatePromotionDTO, UpdatePromotionDTO } from "@/backend/types/promotion.type";
import { In, type Repository } from "typeorm";

export class PromotionRepository {
  private static async getRepo() {
    return (await getDatabase()).getRepository(Promotion);
  }

  static async findAllForTenant(tenantId: string, activeOnly = false): Promise<Promotion[]> {
    const repo = await this.getRepo();
    const query = repo
      .createQueryBuilder("promotion")
      .leftJoinAndSelect("promotion.products", "product", "product.tenant_id = :tenantId", { tenantId })
      .where("promotion.tenant_id = :tenantId", { tenantId })
      .orderBy("promotion.sort_order", "ASC")
      .addOrderBy("promotion.id", "DESC");

    if (activeOnly) query.andWhere("promotion.is_active = true");
    return query.getMany();
  }

  static async findById(id: string, tenantId: string): Promise<Promotion | null> {
    const repo = await this.getRepo();
    return repo
      .createQueryBuilder("promotion")
      .leftJoinAndSelect("promotion.products", "product", "product.tenant_id = :tenantId", { tenantId })
      .where("promotion.id = :id AND promotion.tenant_id = :tenantId", { id, tenantId })
      .getOne();
  }

  static async create(data: CreatePromotionDTO, tenantId: string): Promise<Promotion> {
    const db = await getDatabase();
    const { product_ids, ...fields } = data;
    return db.transaction(async (manager) => {
      const products = await this.findProducts(manager.getRepository(Product), product_ids, tenantId);
      if (fields.category_id) {
        const category = await manager.getRepository(Category).findOne({
          where: { id: fields.category_id, tenant_id: tenantId },
        });
        if (!category) throw new Error("La categoría no pertenece a esta tienda");
      }
      if (Number(data.discount_percent) > 0 && products.length === 0) {
        throw new Error("Asociá al menos un producto para aplicar el descuento");
      }

      const repo = manager.getRepository(Promotion);
      return repo.save(repo.create({ ...fields, tenant_id: tenantId, products }));
    });
  }

  static async update(id: string, data: UpdatePromotionDTO, tenantId: string): Promise<Promotion | null> {
    const db = await getDatabase();
    const { product_ids, ...fields } = data;
    return db.transaction(async (manager) => {
      const repo = manager.getRepository(Promotion);
      const promotion = await repo
        .createQueryBuilder("promotion")
        .leftJoinAndSelect("promotion.products", "product", "product.tenant_id = :tenantId", { tenantId })
        .where("promotion.id = :id AND promotion.tenant_id = :tenantId", { id, tenantId })
        .getOne();
      if (!promotion) return null;

      const products = product_ids === undefined
        ? promotion.products
        : await this.findProducts(manager.getRepository(Product), product_ids, tenantId);
      if (fields.category_id) {
        const category = await manager.getRepository(Category).findOne({
          where: { id: fields.category_id, tenant_id: tenantId },
        });
        if (!category) throw new Error("La categoría no pertenece a esta tienda");
      }

      const discount = Number(fields.discount_percent ?? promotion.discount_percent);
      if (discount > 0 && products.length === 0) {
        throw new Error("Asociá al menos un producto para aplicar el descuento");
      }

      repo.merge(promotion, fields);
      promotion.products = products;
      return repo.save(promotion);
    });
  }

  static async delete(id: string, tenantId: string): Promise<void> {
    await (await this.getRepo()).delete({ id, tenant_id: tenantId });
  }

  private static async findProducts(repository: Repository<Product>, ids: string[], tenantId: string) {
    const uniqueIds = [...new Set(ids)];
    if (uniqueIds.some((id) => !id || typeof id !== "string")) throw new Error("Hay productos seleccionados inválidos");
    if (uniqueIds.length === 0) return [];
    const products = await repository.findBy({ id: In(uniqueIds), tenant_id: tenantId });
    if (products.length !== uniqueIds.length) throw new Error("Uno o más productos no existen en esta tienda");
    return products;
  }
}