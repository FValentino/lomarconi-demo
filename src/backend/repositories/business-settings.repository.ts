import { getRepo as getScopedRepo } from "@/backend/db/tenant-scope";
import { BusinessSettings } from "@/backend/entities/BusinessSettings";
import type { SectionVisibilityKey, UpdateBusinessSettingsDTO } from "@/backend/types/business-settings.type";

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

export class BusinessSettingsRepository {
  private static async getRepo() {
    return getScopedRepo(BusinessSettings);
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
    return repo.save(repo.merge(settings, { ...data, domain: normalizeDomain(data.domain) }));
  }

  // Targeted single-column update: only the given section flag changes, so overlapping
  // autosaves of different flags can't resurrect each other's values.
  static async setSectionVisibility(tenantId: string, key: SectionVisibilityKey, visible: boolean): Promise<BusinessSettings> {
    const repo = await this.getRepo();
    const patch: Partial<Record<SectionVisibilityKey, boolean>> = { [key]: visible };
    await repo.update({ id: tenantId, is_active: true }, patch);
    return this.get(tenantId);
  }
}