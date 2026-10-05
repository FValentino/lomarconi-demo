import { mapBusinessSettingsToDTO } from "@/backend/mappers/business-settings.mapper";
import { BusinessSettingsRepository, normalizeDomain } from "@/backend/repositories/business-settings.repository";
import type { BusinessSettingsDTO, UpdateBusinessSettingsDTO } from "@/backend/types/business-settings.type";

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
    if (!data.domain?.trim()) throw new Error("El dominio del negocio es obligatorio");
    if (!data.business_name.trim()) throw new Error("El nombre del negocio es obligatorio");
    if (data.whatsapp_number && !/^\+?[\d\s()-]{8,20}$/.test(data.whatsapp_number)) {
      throw new Error("El número de WhatsApp no es válido");
    }
    for (const url of [data.instagram_url, data.facebook_url]) {
      if (url && !/^https:\/\//i.test(url)) throw new Error("Las redes sociales deben usar HTTPS");
    }
    return mapBusinessSettingsToDTO(await BusinessSettingsRepository.update(tenantId, data));
  }
}