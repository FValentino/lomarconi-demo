import { getRepo as getScopedRepo, runTransaction } from "@/backend/db/tenant-scope";
import { Product } from "@/backend/entities/Product";
import { Category } from "@/backend/entities/Category";
import {
  CreateProductDTO,
  GenericProductListDTO,
  UpdateProductDTO,
} from "@/backend/types/product.type";
import { DeepPartial, In } from "typeorm";
import { mapToListDTO } from "../mappers/product.mapper";

export class ProductRepository {
  private static async getRepo() {
    return getScopedRepo(Product);
  }

  /* =========================
      READ
     ========================= */

  static async findAll(tenantId: string): Promise<Product[]> {
    return this.findAllForTenant(tenantId);
  }

  private static async tenantQuery(tenantId: string) {
    const repo = await this.getRepo();
    return repo
      .createQueryBuilder("product")
      .leftJoinAndSelect("product.product_images", "image", "image.tenant_id = :tenantId", { tenantId })
      .leftJoinAndSelect("product.category", "category", "category.tenant_id = :tenantId", { tenantId })
      .leftJoinAndSelect("product.promotions", "promotion", "promotion.tenant_id = :tenantId", { tenantId })
      .where("product.tenant_id = :tenantId", { tenantId })
      // product.id stays primary; image sort_order is only a tiebreak within
      // each product's rows. The id tiebreak keeps rows sharing sort_order 0
      // deterministic instead of shuffled by Postgres.
      .orderBy("product.id", "DESC")
      .addOrderBy("image.sort_order", "ASC")
      .addOrderBy("image.id", "ASC");
  }

  static async findAllForTenant(tenantId: string): Promise<Product[]> {
    return (await this.tenantQuery(tenantId)).getMany();
  }

  static async findById(id: string, tenantId: string): Promise<Product | null> {
    return (await this.tenantQuery(tenantId)).andWhere("product.id = :id", { id }).getOne();
  }

  static async findBySlug(slug: string, tenantId: string): Promise<Product | null> {
    return (await this.tenantQuery(tenantId)).andWhere("product.slug = :slug", { slug }).getOne();
  }

  static async findBySubmissionId(submissionId: string, tenantId: string): Promise<Product | null> {
    return (await this.tenantQuery(tenantId))
      .andWhere("product.submission_id = :submissionId", { submissionId })
      .getOne();
  }

  static async findForBulkPrice(tenantId: string): Promise<GenericProductListDTO[]> {
  const repo = await this.getRepo();

  const products = await repo
    .createQueryBuilder("product")
    .leftJoinAndSelect(
      "product.product_images",
      "image",
      "image.is_representative = :rep AND image.tenant_id = :tenantId",
      { rep: true, tenantId }
    )
    .where("product.tenant_id = :tenantId", { tenantId })
    .select([
      "product.id",
      "product.name",
      "product.price",
      "product.is_active",
      "image.id",
      "image.url",
    ])
    .orderBy("product.name", "ASC")
    .getMany();

  return products.map( (product: Product) => mapToListDTO(product) );
}

  /* =========================
      CREATE
     ========================= */

  static async create(data: CreateProductDTO, tenantId: string): Promise<Product> {
    const repo = await this.getRepo();
    const category = await repo.manager.getRepository(Category).findOne({
      where: { id: data.category_id, tenant_id: tenantId },
    });
    if (!category) throw new Error("La categoría no pertenece a esta tienda");
    
    // TypeORM maneja los valores por defecto definidos en la entidad
    const product = repo.create({
      ...data,
      tenant_id: tenantId,
      description: data.description ?? "",
      stock: data.stock ?? 0,
      is_active: data.is_active ?? true,
      is_feature: data.is_feature ?? false,
      in_sale: data.in_sale ?? false,
      sale: data.sale ?? 0,
    } as unknown as DeepPartial<Product>);

    const saved = await repo.save(product);
    const fullProduct = await this.findById(saved.id, tenantId);
    if (!fullProduct) {
      throw new Error("Producto no encontrado");
    }
    return fullProduct;
  }

  /* =========================
      UPDATE
     ========================= */

  static async update(id: string, data: UpdateProductDTO, tenantId: string): Promise<Product> {
    const repo = await this.getRepo();
    if (data.category_id) {
      const category = await repo.manager.getRepository(Category).findOne({
        where: { id: data.category_id, tenant_id: tenantId },
      });
      if (!category) throw new Error("La categoría no pertenece a esta tienda");
    }
    await repo.update({ id, tenant_id: tenantId }, data as DeepPartial<Product>);
    
    const updated = await this.findById(id, tenantId);
    if (!updated) {
      throw new Error("Producto no encontrado");
    }
    return updated;
  }

  static async bulkUpdatePrices(tenantId: string, { productIds, mode, value }: {
    productIds: string[];
    mode: "PERCENTAGE" | "FIXED";
    value: number;
  }) {
    return runTransaction(async (manager) => {
      // En TypeORM no hay un "multiply" directo en el .update() de repo
      // La forma más eficiente es mediante QueryBuilder
      const query = manager.createQueryBuilder()
        .update(Product)
        .where({ id: In(productIds), tenant_id: tenantId });

      if (mode === "PERCENTAGE") {
        const factor = 1 + value / 100;
        await query.set({ price: () => `price * ${factor}` }).execute();
      } else {
        await query.set({ price: () => `price + ${value}` }).execute();
      }
    });
  }

  /* =========================
      TOGGLE ACTIVE / FEATURED
     ========================= */

  static async toggleActive(id: string, tenantId: string): Promise<Product> {
    const repo = await this.getRepo();
    const current = await repo.findOne({ where: { id, tenant_id: tenantId } });

    if (!current) throw new Error("Producto no encontrado");

    await repo.update({ id, tenant_id: tenantId }, { is_active: !current.is_active });
    const updated = await this.findById(id, tenantId);
    if (!updated) {
      throw new Error("Producto no encontrado");
    }
    return updated;
  }

  static async toggleFeatured(id: string, isFeatured: boolean, tenantId: string): Promise<Product> {
    const repo = await this.getRepo();
    await repo.update({ id, tenant_id: tenantId }, { is_feature: isFeatured });
    const updated = await this.findById(id, tenantId);
    if (!updated) {
      throw new Error("Producto no encontrado");
    }
    return updated;
  }

  /* =========================
      DELETE
     ========================= */

  static async delete(id: string, tenantId: string): Promise<void> {
    const repo = await this.getRepo();
    await repo.delete({ id, tenant_id: tenantId });
  }

  static async deleteByIds(productIds: string[], tenantId: string): Promise<void> {
    const repo = await this.getRepo();
    await repo.delete({ id: In(productIds), tenant_id: tenantId });
  }
}