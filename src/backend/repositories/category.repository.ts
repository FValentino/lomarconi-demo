import { getDatabase } from "@/lib/data-source";
import { Category } from "@/backend/entities/Category";
import {
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from "@/backend/types/category.type";

export class CategoryRepository {
  private static async getRepo() {
    const db = await getDatabase();
    return db.getRepository(Category);
  }

  // =========================
  // FIND ALL (sin conteo)
  // =========================
  static async findAll(tenantId: string): Promise<Category[]> {
    const repo = await this.getRepo();

    const categories = await repo.find({
      where: { tenant_id: tenantId },
      order: { id: "DESC" },
    });

    return categories;
  }

  // =========================
  // FIND ALL + PRODUCT COUNT
  // =========================
  static async findAllWithProductCount(tenantId: string): Promise<(Category & { product_count?: number })[]> {
    const repo = await this.getRepo();

    const result = await repo
      .createQueryBuilder("category")
      .leftJoin("category.products", "product", "product.tenant_id = :tenantId", { tenantId })
      .where("category.tenant_id = :tenantId", { tenantId })
      .select("category.id", "id")
      .addSelect("category.name", "name")
      .addSelect("category.slug", "slug")
      .addSelect("category.image", "image")
      .addSelect("category.is_active", "is_active")
      .addSelect("COUNT(product.id)", "product_count")
      .groupBy("category.id")
      .orderBy("category.id", "DESC")
      .getRawAndEntities<{ product_count: string }>();

    return result.entities.map((category, index) => ({
      ...category,
      product_count: Number(result.raw[index]?.product_count ?? 0),
    }));
  }

  // =========================
  // FIND BY ID
  // =========================
  static async findById(id: string, tenantId: string): Promise<Category | null> {
    const repo = await this.getRepo();

    const category = await repo.findOne({
      where: { id, tenant_id: tenantId },
    });

    return category;
  }

  // =========================
  // FIND BY SLUG
  // =========================
  static async findBySlug(slug: string, tenantId: string): Promise<Category | null> {
    const repo = await this.getRepo();

    const category = await repo.findOne({
      where: { slug, tenant_id: tenantId },
    });

    return category;
  }

  // =========================
  // CREATE
  // =========================
  static async create(data: CreateCategoryDTO, tenantId: string): Promise<Category> {
    const repo = await this.getRepo();

    const category = repo.create({
      ...data,
      tenant_id: tenantId,
    });

    return await repo.save(category);
  }

  // =========================
  // UPDATE
  // =========================
  static async update(
    tenantId: string,
    id: string,
    data: UpdateCategoryDTO
  ): Promise<Category | null> {
    const repo = await this.getRepo();

    const category = await repo.findOne({
      where: { id, tenant_id: tenantId },
    });

    if (!category) return null;

    repo.merge(category, data);

    return await repo.save(category);
  }

  // =========================
  // TOGGLE ACTIVE
  // =========================
  static async toggleActive(id: string, tenantId: string): Promise<Category> {
    const repo = await this.getRepo();

    const category = await repo.findOne({
      where: { id, tenant_id: tenantId },
    });

    if (!category) {
      throw new Error("Category not found");
    }

    category.is_active = !category.is_active;

    return await repo.save(category);
  }

  // =========================
  // DELETE
  // =========================
  static async delete(id: string, tenantId: string): Promise<void> {
    const repo = await this.getRepo();
    const productCount = await repo
      .createQueryBuilder("category")
      .leftJoin("category.products", "product", "product.tenant_id = :tenantId", { tenantId })
      .where("category.id = :id AND category.tenant_id = :tenantId", { id, tenantId })
      .select("COUNT(product.id)", "count")
      .getRawOne<{ count: string }>();
    if (Number(productCount?.count ?? 0) > 0) {
      throw new Error("No se puede eliminar una categoría que tiene productos asignados");
    }
    await repo.delete({ id, tenant_id: tenantId });
  }
}
