import { ProductRepository } from "@/backend/repositories/product.repository";
import {
  CreateProductDTO,
  UpdateProductDTO,
  ProductDTO,
  UploadedProductImage,
} from "@/backend/types/product.type";
import { ProductImageService } from "@/backend/services/productImage.service";
import { mapProductToDTO } from "@/backend/mappers/product.mapper";
import { makeUniqueSlug } from "@/backend/utils/slug";

export class ProductService {
  /* =========================
      READ
     ========================= */

  static async getAll(tenantId: string): Promise<ProductDTO[]> {
    const products = await ProductRepository.findAll(tenantId);
    return products.map(mapProductToDTO);
  }

  static async getAllForTenant(tenantId: string): Promise<ProductDTO[]> {
    const products = await ProductRepository.findAll(tenantId);
    return products.map(mapProductToDTO);
  }

  static async getById(id: string, tenantId: string): Promise<ProductDTO | null> {
    const product = await ProductRepository.findById(id, tenantId);
    return product ? mapProductToDTO(product) : null;
  }

  static async getBySlug(slug: string, tenantId: string): Promise<ProductDTO | null> {
    const product = await ProductRepository.findBySlug(slug, tenantId);
    return product ? mapProductToDTO(product) : null;
  }

  static async getProductsForBulkPrice(tenantId: string) {
    return await ProductRepository.findForBulkPrice(tenantId);
  }

  /* =========================
      CREATE
     ========================= */

  static async create(data: CreateProductDTO, tenantId: string): Promise<ProductDTO> {
    if (!data.name?.trim()) throw new Error("El nombre del producto es obligatorio");
    if (data.price <= 0) throw new Error("El precio debe ser mayor a 0");
    if (data.sale !== undefined && data.sale !== null && (data.sale < 0 || data.sale >= 100)) {
      throw new Error("El descuento heredado debe estar entre 0% y 99,99%");
    }

    const explicitSlug = data.slug?.trim();
    let slug = explicitSlug;
    if (explicitSlug) {
      // Un slug explícito conserva el contrato estricto para seeds y scripts.
      const existing = await ProductRepository.findBySlug(explicitSlug, tenantId);
      if (existing) throw new Error("Ya existe un producto con ese slug");
    } else {
      slug = await makeUniqueSlug(data.name, (candidate) =>
        ProductRepository.findBySlug(candidate, tenantId)
      );
    }

    const product = await ProductRepository.create({ ...data, slug }, tenantId);
    return mapProductToDTO(product);
  }

  /* =========================
      UPDATE
     ========================= */

  static async update(
    tenantId: string,
    id: string,
    data: UpdateProductDTO,
    newImages: UploadedProductImage[] = [],
    deletedImageIds: string[] = []
  ): Promise<ProductDTO> {
    if (!id) throw new Error("ID de producto inválido");
    if (data.price !== undefined && data.price <= 0) throw new Error("El precio debe ser mayor a 0");
    if (data.sale !== undefined && data.sale !== null && (data.sale < 0 || data.sale >= 100)) {
      throw new Error("El descuento heredado debe estar entre 0% y 99,99%");
    }

    if (data.slug?.trim()) {
      const existing = await ProductRepository.findBySlug(data.slug.trim(), tenantId);
      if (existing && existing.id !== id) {
        throw new Error("Ya existe un producto con ese slug");
      }
    }

    // Sin slug explícito el nombre manda, igual que antes, pero con sufijo
    // automático y sin poder empujarse a sí mismo.
    const explicitSlug = data.slug?.trim();
    const slug =
      explicitSlug ??
      (data.name
        ? await makeUniqueSlug(
            data.name,
            (candidate) => ProductRepository.findBySlug(candidate, tenantId),
            id
          )
        : undefined);

    await ProductRepository.update(id, { ...data, ...(slug ? { slug } : {}) }, tenantId);

    // Manejar imágenes
    if (deletedImageIds.length > 0) {
      await ProductImageService.deleteMany(deletedImageIds, tenantId);
    }

    if (newImages.length > 0) {
      await ProductImageService.createForProduct(id, newImages, tenantId);
    }

    // Retornar producto actualizado
    const updated = await ProductRepository.findById(id, tenantId);
    if (!updated) throw new Error("Producto no encontrado");
    return mapProductToDTO(updated);
  }

  static async bulkUpdatePrices(tenantId: string, data: {
    productIds: string[];
    mode: "PERCENTAGE" | "FIXED";
    value: number;
  }) {
    return await ProductRepository.bulkUpdatePrices(tenantId, data);
  }

  /* =========================
      TOGGLE ACTIVE / FEATURED
     ========================= */

  static async toggleActive(id: string, tenantId: string): Promise<ProductDTO> {
    if (!id) throw new Error("ID inválido");
    const product = await ProductRepository.toggleActive(id, tenantId);
    return mapProductToDTO(product);
  }

  static async toggleFeatured(id: string, tenantId: string): Promise<ProductDTO> {
    const product = await ProductRepository.findById(id, tenantId);
    if (!product) throw new Error("Product not found");

    const updated = await ProductRepository.toggleFeatured(id, !product.is_feature, tenantId);
    return mapProductToDTO(updated);
  }

  /* =========================
      DELETE
     ========================= */

  static async delete(id: string, tenantId: string): Promise<void> {
    if (!id) throw new Error("ID de producto inválido");
    await ProductRepository.delete(id, tenantId);
  }

  static async deleteMany(productIds: string[], tenantId: string): Promise<void> {
    if (!productIds.length) return;
    if (productIds.some((id) => !id || typeof id !== "string")) throw new Error("Hay IDs de producto inválidos");
    await ProductRepository.deleteByIds(productIds, tenantId);
  }
}