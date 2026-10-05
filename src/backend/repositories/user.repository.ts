import { getDatabase } from "@/lib/data-source";
import { User } from "@/backend/entities/User";

export class UserRepository {
  private static async getRepo() {
    const db = await getDatabase();
    return db.getRepository(User);
  }

  static async findByEmail(email: string, tenantId: string) {
    const repo = await this.getRepo();
    return await repo.findOne({
      where: { email: email.toLowerCase().trim(), tenant_id: tenantId },
      select: { id: true, email: true, password: true, name: true, role: true, is_active: true, tenant_id: true },
    });
  }

  static async findAll(tenantId: string) {
    return (await this.getRepo()).find({ where: { tenant_id: tenantId }, order: { created_at: "DESC" } });
  }

  static async findById(id: string, tenantId: string) {
    const repo = await this.getRepo();
    return await repo.findOne({ where: { id, tenant_id: tenantId } });
  }

  static async create(data: Pick<User, "email" | "password" | "name" | "role" | "tenant_id">) {
    const repo = await this.getRepo();
    return repo.save(repo.create(data));
  }

  static async setActive(id: string, isActive: boolean, tenantId: string) {
    const repo = await this.getRepo();
    const user = await repo.findOneBy({ id, tenant_id: tenantId });
    if (!user) return null;
    user.is_active = isActive;
    return repo.save(user);
  }
}
