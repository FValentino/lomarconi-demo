import { mapBusinessSettingsToDTO } from "@/backend/mappers/business-settings.mapper";
import { BusinessSettingsRepository, normalizeDomain } from "@/backend/repositories/business-settings.repository";
import type { BusinessSettingsDTO, SectionVisibilityKey, UpdateBusinessSettingsDTO } from "@/backend/types/business-settings.type";
import type { StoreDesignConfig } from "@/lib/store-design";
import { businessSettingsUpdateSchema, parseInput, storeDesignConfigSchema } from "@/backend/validation/input";

export class BusinessSettingsService {
  static async get(tenantId: string): Promise<BusinessSettingsDTO> {
    return mapBusinessSettingsToDTO(await BusinessSettingsRepository.get(tenantId));
  }

  static async getByDomain(domain: string): Promise<BusinessSettingsDTO | null> {
    const normalized = normalizeDomain(domain);
    const settings = await BusinessSettingsRepository.getByDomain(normalized);
    return settings ? mapBusinessSettingsToDTO(settings) : null;
  }

  static async resolveByHost(host: string | null | undefined): Promise<BusinessSettingsDTO | null> {
    if (!host?.trim()) return null;
    return this.getByDomain(host);
  }

  static async update(tenantId: string, data: UpdateBusinessSettingsDTO): Promise<BusinessSettingsDTO> {
    data = parseInput(businessSettingsUpdateSchema, data);
    return mapBusinessSettingsToDTO(await BusinessSettingsRepository.update(tenantId, data));
  }

  static async setSectionVisibility(tenantId: string, key: SectionVisibilityKey, visible: boolean): Promise<BusinessSettingsDTO> {
    return mapBusinessSettingsToDTO(await BusinessSettingsRepository.setSectionVisibility(tenantId, key, visible));
  }

  static async setDesignConfig(tenantId: string, config: StoreDesignConfig): Promise<BusinessSettingsDTO> {
    const parsed = parseInput(storeDesignConfigSchema, config);
    return mapBusinessSettingsToDTO(await BusinessSettingsRepository.setDesignConfig(tenantId, parsed));
  }
}