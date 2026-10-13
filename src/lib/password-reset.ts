import { createHash, randomBytes } from "node:crypto";

export const RESET_TOKEN_TTL_HOURS_DEFAULT = 48;

// The token travels raw only in the reset link (printed once by the CLI); the database
// stores only its sha256 so a leak of the table does not leak usable links.
export function hashToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

export function generateToken(): string {
  return randomBytes(32).toString("hex");
}

export function expiresAtFor(ttlHours: number, now = new Date()): Date {
  return new Date(now.getTime() + ttlHours * 60 * 60 * 1000);
}

export function isUsable(
  row: { expires_at: Date; used_at: Date | null },
  now = new Date()
): boolean {
  return row.used_at === null && row.expires_at.getTime() > now.getTime();
}

export function buildResetUrl(domain: string, rawToken: string): string {
  return `https://${domain}/admin/cambiar-contrasena?token=${rawToken}`;
}