import { IsNull } from "typeorm";
import { getRepo as getScopedRepo } from "@/backend/db/tenant-scope";
import { PasswordResetToken } from "@/backend/entities/PasswordResetToken";

export class PasswordResetTokenRepository {
  private static async getRepo() {
    return getScopedRepo(PasswordResetToken);
  }

  static async create(
    data: Pick<PasswordResetToken, "tenant_id" | "user_id" | "token_hash" | "expires_at">
  ): Promise<PasswordResetToken> {
    const repo = await this.getRepo();
    return repo.save(repo.create(data));
  }

  // Atomic one-shot claim: the conditional UPDATE is the whole single-use guarantee.
  // A check-then-act (find + isUsable + update) lets two concurrent requests read
  // used_at = null and both reset; here Postgres serializes the row and only the first
  // UPDATE matches used_at IS NULL, so exactly one caller gets a row back.
  static async claim(
    tokenHash: string,
    tenantId: string
  ): Promise<{ id: string; user_id: string } | null> {
    const repo = await this.getRepo();
    // Raw query() returns [rows, affectedCount] for UPDATE ... RETURNING, not a bare
    // rows array: destructure both or the row lookup silently reads the empty container.
    const [rows, affected] = (await repo.query(
      `UPDATE password_reset_tokens
          SET used_at = now()
        WHERE token_hash = $1
          AND tenant_id = $2
          AND used_at IS NULL
          AND expires_at > now()
        RETURNING id, user_id`,
      [tokenHash, tenantId]
    )) as [Array<{ id: string; user_id: string }>, number];
    if (!affected) return null;
    return rows[0] ?? null;
  }

  static async invalidateUnusedForUser(userId: string, tenantId: string): Promise<void> {
    const repo = await this.getRepo();
    await repo.update(
      { user_id: userId, tenant_id: tenantId, used_at: IsNull() },
      { used_at: new Date() },
    );
  }
}