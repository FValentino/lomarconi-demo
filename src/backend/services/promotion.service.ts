import { mapPromotionToDTO } from "@/backend/mappers/promotion.mapper";
import { PromotionRepository } from "@/backend/repositories/promotion.repository";
import type { CreatePromotionDTO, PromotionDTO, UpdatePromotionDTO } from "@/backend/types/promotion.type";
import { parseInput, promotionCreateSchema, promotionUpdateSchema } from "@/backend/validation/input";

export class PromotionService {
  static async getAllForTenant(tenantId: string, activeOnly = false): Promise<PromotionDTO[]> {
    return (await PromotionRepository.findAllForTenant(tenantId, activeOnly)).map(mapPromotionToDTO);
  }

  static async getById(id: string, tenantId: string): Promise<PromotionDTO | null> {
    const promotion = await PromotionRepository.findById(id, tenantId);
    return promotion ? mapPromotionToDTO(promotion) : null;
  }

  static async create(data: CreatePromotionDTO, tenantId: string): Promise<PromotionDTO> {
    data = parseInput(promotionCreateSchema, data);
    return mapPromotionToDTO(await PromotionRepository.create(data, tenantId));
  }

  static async update(id: string, data: UpdatePromotionDTO, tenantId: string): Promise<PromotionDTO> {
    if (!id || typeof id !== "string") throw new Error("ID de promoción inválido");
    data = parseInput(promotionUpdateSchema, data);
    const promotion = await PromotionRepository.update(id, data, tenantId);
    if (!promotion) throw new Error("Promoción no encontrada");
    return mapPromotionToDTO(promotion);
  }

  static async delete(id: string, tenantId: string): Promise<void> {
    if (!id || typeof id !== "string") throw new Error("ID de promoción inválido");
    await PromotionRepository.delete(id, tenantId);
  }
}