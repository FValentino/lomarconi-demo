import { getRepo as getScopedRepo } from "@/backend/db/tenant-scope";
import { User } from "@/backend/entities/User";
import { UserRole } from "@/backend/entities/user-role";

export class UserRepository {
  private static async getRepo() {
    return getScopedRepo(User);
  }

  static async findByEmail(email: string, tenantId: string) {
    const repo = await this.getRepo();
    return await repo.findOne({
      where: { email: email.toLowerCase().trim(), tenant_id: tenantId },
      select: { id: true, email: true, password: true, name: true, role: true, is_active: true, tenant_id: true, session_version: true },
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

  static async updatePassword(
    userId: string,
    tenantId: string,
    hashedPassword: string
  ): Promise<boolean> {
    const repo = await this.getRepo();
    // Only an active admin may be reset: if the token's user was demoted or disabled
    // after the link was issued, the reset must not touch the account.
    const result = await repo.update(
      { id: userId, tenant_id: tenantId, role: UserRole.ADMIN, is_active: true },
      // Same UPDATE as the password so bumping the marker and rotating the hash are
      // atomic: no window where a fresh password coexists with live old sessions.
      { password: hashedPassword, session_version: () => "session_version + 1" }
    );
    return (result.affected ?? 0) > 0;
  }
}
