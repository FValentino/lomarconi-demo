import { getRepo as getScopedRepo } from "@/backend/db/tenant-scope";
import { HomeContent } from "@/backend/entities/HomeContent";

export class HomeContentRepository {
  private static async getRepo() {
    return getScopedRepo(HomeContent);
  }

  static async getByTenant(tenantId: string): Promise<HomeContent | null> {
    const repo = await this.getRepo();
    return repo.findOne({ where: { tenant_id: tenantId } });
  }

  // One row per tenant is enforced by UQ_home_content_tenant; with synchronize off, the
  // read-then-write lives in repo logic so the tenant_id is always set explicitly and
  // scoped by the RLS-checked repository.
  static async upsert(tenantId: string, content: Record<string, unknown>): Promise<HomeContent> {
    const repo = await this.getRepo();
    const existing = await repo.findOne({ where: { tenant_id: tenantId } });
    if (existing) {
      existing.content = content;
      return repo.save(existing);
    }
    return repo.save(repo.create({ tenant_id: tenantId, content }));
  }
}
