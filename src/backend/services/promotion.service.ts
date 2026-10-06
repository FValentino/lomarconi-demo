import { mapPromotionToDTO } from "@/backend/mappers/promotion.mapper";
import { PromotionRepository } from "@/backend/repositories/promotion.repository";
import type { CreatePromotionDTO, PromotionDTO, UpdatePromotionDTO } from "@/backend/types/promotion.type";

function validate(data: CreatePromotionDTO | UpdatePromotionDTO) {
  if (data.title !== undefined && !data.title.trim()) throw new Error("El título es obligatorio");
  if (data.description !== undefined && !data.description.trim()) throw new Error("La descripción es obligatoria");
  if (data.href !== undefined && !data.href.startsWith("/") && !/^https:\/\//i.test(data.href)) {
    throw new Error("El enlace debe ser interno o usar HTTPS");
  }
  if (data.discount_percent !== undefined && (!Number.isFinite(data.discount_percent) || data.discount_percent < 0 || data.discount_percent >= 100)) {
    throw new Error("El descuento debe estar entre 0% y 99,99%");
  }
  if (data.sort_order !== undefined && (!Number.isInteger(data.sort_order) || data.sort_order < 0)) {
    throw new Error("El orden debe ser un número entero no negativo");
  }
  if (data.product_ids !== undefined && new Set(data.product_ids).size !== data.product_ids.length) {
    throw new Error("No repitas productos dentro de la promoción");
  }
}

export class PromotionService {
  static async getAllForTenant(tenantId: string, activeOnly = false): Promise<PromotionDTO[]> {
    return (await PromotionRepository.findAllForTenant(tenantId, activeOnly)).map(mapPromotionToDTO);
  }

  static async getById(id: string, tenantId: string): Promise<PromotionDTO | null> {
    const promotion = await PromotionRepository.findById(id, tenantId);
    return promotion ? mapPromotionToDTO(promotion) : null;
  }

  static async create(data: CreatePromotionDTO, tenantId: string): Promise<PromotionDTO> {
    validate(data);
    return mapPromotionToDTO(await PromotionRepository.create(data, tenantId));
  }

  static async update(id: string, data: UpdatePromotionDTO, tenantId: string): Promise<PromotionDTO> {
    if (!id || typeof id !== "string") throw new Error("ID de promoción inválido");
    validate(data);
    const promotion = await PromotionRepository.update(id, data, tenantId);
    if (!promotion) throw new Error("Promoción no encontrada");
    return mapPromotionToDTO(promotion);
  }

  static async delete(id: string, tenantId: string): Promise<void> {
    if (!id || typeof id !== "string") throw new Error("ID de promoción inválido");
    await PromotionRepository.delete(id, tenantId);
  }
}