import { createHash } from "node:crypto";
import { getManager } from "@/backend/db/tenant-scope";

const MAX_ATTEMPTS = 5;
const WINDOW_MINUTES = 15;
const RETENTION_HOURS = 24;

interface AttemptRow {
  attempts: number;
  blocked_until: Date | string | null;
}

function hashIdentity(email: string): string {
  return createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
}

export class AdminLoginRateLimitService {
  static async consume(tenantId: string, email: string): Promise<boolean> {
    const manager = await getManager();
    const identityHash = hashIdentity(email);

    await manager.query(
      `DELETE FROM "admin_login_rate_limits"
       WHERE "tenant_id" = $1
         AND "window_started_at" < now() - ($2::int * interval '1 hour')`,
      [tenantId, RETENTION_HOURS],
    );

    const rows = await manager.query<AttemptRow[]>(
      `INSERT INTO "admin_login_rate_limits" AS stored
         ("tenant_id", "identity_hash", "window_started_at", "attempts")
       VALUES ($1, $2, now(), 1)
       ON CONFLICT ("tenant_id", "identity_hash") DO UPDATE SET
         "window_started_at" = CASE
           WHEN (stored."blocked_until" IS NULL OR stored."blocked_until" <= now())
             AND stored."window_started_at" <= now() - ($3::int * interval '1 minute')
             THEN now()
           ELSE stored."window_started_at"
         END,
         "attempts" = CASE
           WHEN stored."blocked_until" > now() THEN stored."attempts"
           WHEN stored."window_started_at" <= now() - ($3::int * interval '1 minute') THEN 1
           ELSE stored."attempts" + 1
         END,
         "blocked_until" = CASE
           WHEN stored."blocked_until" > now() THEN stored."blocked_until"
           WHEN stored."window_started_at" <= now() - ($3::int * interval '1 minute') THEN NULL
           WHEN stored."attempts" >= $4 THEN now() + ($3::int * interval '1 minute')
           ELSE stored."blocked_until"
         END
       RETURNING "attempts", "blocked_until"`,
      [tenantId, identityHash, WINDOW_MINUTES, MAX_ATTEMPTS],
    );

    const row = rows[0];
    if (!row) throw new Error("No se pudo verificar el límite de intentos de inicio de sesión.");
    const blockedUntil = row.blocked_until ? new Date(row.blocked_until).getTime() : 0;
    return Number(row.attempts) <= MAX_ATTEMPTS && blockedUntil <= Date.now();
  }

  static async clear(tenantId: string, email: string): Promise<void> {
    const manager = await getManager();
    await manager.query(
      `DELETE FROM "admin_login_rate_limits"
       WHERE "tenant_id" = $1 AND "identity_hash" = $2`,
      [tenantId, hashIdentity(email)],
    );
  }
}
