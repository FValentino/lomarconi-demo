import { getRepo as getScopedRepo } from "@/backend/db/tenant-scope";
import { BusinessSettings } from "@/backend/entities/BusinessSettings";
import type { SectionVisibilityKey, UpdateBusinessSettingsDTO } from "@/backend/types/business-settings.type";
import type { StoreDesignConfig } from "@/lib/store-design";

export function normalizeDomain(domain: string): string {
  const value = domain.trim().toLowerCase().split(",")[0]?.trim();
  if (!value) return "";

  try {
    const url = new URL(value.includes("://") ? value : `http://${value}`);
    return url.hostname.replace(/^www\./, "").replace(/\.$/, "");
  } catch {
    return "";
  }
}

export interface CreateBusinessSettingsInput {
  domain: string;
  businessName: string;
  whatsappNumber?: string | null;
}

export class BusinessSettingsRepository {
  private static async getRepo() {
    return getScopedRepo(BusinessSettings);
  }

  static async create(data: CreateBusinessSettingsInput): Promise<BusinessSettings> {
    const repo = await this.getRepo();
    const domain = normalizeDomain(data.domain);
    if (!domain) throw new Error("El dominio de la tienda no es válido");

    const existing = await repo.findOne({ where: { domain } });
    if (existing) throw new Error(`Ya existe una tienda para el dominio ${domain}`);

    const settings = repo.create({
      domain,
      business_name: data.businessName.trim() || "Mi tienda",
      whatsapp_number: data.whatsappNumber?.trim() || null,
      is_active: true,
    });
    return repo.save(settings);
  }

  static async get(tenantId: string): Promise<BusinessSettings> {
    const repo = await this.getRepo();
    const settings = await repo.findOne({ where: { id: tenantId, is_active: true } });
    if (!settings) throw new Error("La tienda no existe o está inactiva");
    return settings;
  }

  static async getByDomain(domain: string): Promise<BusinessSettings | null> {
    const repo = await this.getRepo();
    const normalizedDomain = normalizeDomain(domain);
    if (!normalizedDomain) return null;

    return repo.findOne({ where: { domain: normalizedDomain, is_active: true } });
  }

  static async update(tenantId: string, data: UpdateBusinessSettingsDTO): Promise<BusinessSettings> {
    const repo = await this.getRepo();
    const settings = await this.get(tenantId);
    return repo.save(repo.merge(settings, {
      ...data,
      domain: normalizeDomain(data.domain),
    }));
  }

  // Targeted single-column update: only the given section flag changes, so overlapping
  // autosaves of different flags can't resurrect each other's values.
  static async setSectionVisibility(tenantId: string, key: SectionVisibilityKey, visible: boolean): Promise<BusinessSettings> {
    const repo = await this.getRepo();
    const patch = { [key]: visible } as Partial<BusinessSettings>;
    await repo.update({ id: tenantId, is_active: true }, patch);
    return this.get(tenantId);
  }

  // Targeted single-column update for the per-store design config, mirroring
  // setSectionVisibility so a design save can't clobber the business form (and vice versa).
  static async setDesignConfig(tenantId: string, config: StoreDesignConfig): Promise<BusinessSettings> {
    const repo = await this.getRepo();
    await repo.update({ id: tenantId, is_active: true }, { design_config: config });
    return this.get(tenantId);
  }
}