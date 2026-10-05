import { CategoryRepository } from "@/backend/repositories/category.repository";
import {
  mapCategoryToDTO,
  toDTOWithCount,
} from "../mappers/category.mapper";
import {
  CreateCategoryDTO,
  UpdateCategoryDTO,
  CategoryDTO,
} from "@/backend/types/category.type";


export class CategoryService {
  // =========================
  // GET ALL (sin conteo)
  // =========================
  static async getAll(tenantId: string): Promise<CategoryDTO[]> {
    const categories = await CategoryRepository.findAll(tenantId);
    return categories.map(mapCategoryToDTO);
  }

  // =========================
  // GET ALL + PRODUCT COUNT
  // =========================
  static async getAllWithProducts(tenantId: string): Promise<CategoryDTO[]> {
    const categories = await CategoryRepository.findAllWithProductCount(tenantId);
    return categories.map(toDTOWithCount);
  }

  // =========================
  // GET BY ID
  // =========================
  static async getById(id: string, tenantId: string): Promise<CategoryDTO | null> {
    const category = await CategoryRepository.findById(id, tenantId);
    return category ? mapCategoryToDTO(category) : null;
  }

  // =========================
  // GET BY SLUG
  // =========================
  static async getBySlug(slug: string, tenantId: string): Promise<CategoryDTO | null> {
    const category = await CategoryRepository.findBySlug(slug, tenantId);
    return category ? mapCategoryToDTO(category) : null;
  }

  // =========================
  // CREATE
  // =========================
  static async create(data: CreateCategoryDTO, tenantId: string): Promise<CategoryDTO> {
    const existing = await CategoryRepository.findBySlug(data.slug, tenantId);
    if (existing) {
      throw new Error("Ya existe una categoría con ese slug");
    }

    const category = await CategoryRepository.create(data, tenantId);
    return mapCategoryToDTO(category);
  }

  // =========================
  // UPDATE
  // =========================
  static async update(
    id: string,
    data: UpdateCategoryDTO,
    tenantId: string
  ): Promise<CategoryDTO> {
    if (data.slug) {
      const existing = await CategoryRepository.findBySlug(data.slug, tenantId);
      if (existing && existing.id !== id) {
        throw new Error("Ya existe una categoría con ese slug");
      }
    }

    const category = await CategoryRepository.update(tenantId, id, data);

    if (!category) {
      throw new Error("Category not found");
    }

    return mapCategoryToDTO(category);
  }

  // =========================
  // TOGGLE ACTIVE
  // =========================
  static async toggleActive(id: string, tenantId: string): Promise<CategoryDTO> {
    const category = await CategoryRepository.toggleActive(id, tenantId);
    return mapCategoryToDTO(category);
  }

  // =========================
  // DELETE
  // =========================
  static async delete(id: string, tenantId: string): Promise<void> {
    await CategoryRepository.delete(id, tenantId);
  }
}
