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
import { makeUniqueSlug } from "@/backend/utils/slug";
import { categoryCreateSchema, categoryUpdateSchema, parseInput } from "@/backend/validation/input";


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
    data = parseInput(categoryCreateSchema, data);
    const explicitSlug = data.slug?.trim();
    let slug = explicitSlug;
    if (explicitSlug) {
      // Un slug explícito conserva el contrato estricto para seeds y scripts.
      const existing = await CategoryRepository.findBySlug(explicitSlug, tenantId);
      if (existing) {
        throw new Error("Ya existe una categoría con ese slug");
      }
    } else {
      slug = await makeUniqueSlug(data.name, (candidate) =>
        CategoryRepository.findBySlug(candidate, tenantId)
      );
    }

    const category = await CategoryRepository.create({ ...data, slug }, tenantId);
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
    data = parseInput(categoryUpdateSchema, data);
    if (data.slug?.trim()) {
      const existing = await CategoryRepository.findBySlug(data.slug.trim(), tenantId);
      if (existing && existing.id !== id) {
        throw new Error("Ya existe una categoría con ese slug");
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
            (candidate) => CategoryRepository.findBySlug(candidate, tenantId),
            id
          )
        : undefined);

    const category = await CategoryRepository.update(
      tenantId,
      id,
      { ...data, ...(slug ? { slug } : {}) }
    );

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
