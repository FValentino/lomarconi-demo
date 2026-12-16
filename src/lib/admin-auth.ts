import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { AppError } from "@/backend/errors/app-error";
import { UserService } from "@/backend/services/user.service";
import { UserRole } from "@/backend/entities/user-role";
import { withTenant } from "@/backend/db/tenant-scope";
import { getCurrentTenant } from "@/lib/current-tenant";
import type { UserDTO } from "@/backend/types/user.type";

const COOKIE_NAME = "store_admin_session";
const SESSION_SECONDS = 60 * 60 * 8;

interface SessionPayload {
  userId: string;
  expiresAt: number;
  v: number;
}

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new AppError("AUTH_CONFIG_MISSING", "AUTH_SECRET debe tener al menos 32 caracteres", { expose: true });
  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export async function createAdminSession(userId: string, sessionVersion: number) {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = Buffer.from(JSON.stringify({ userId, expiresAt, v: sessionVersion } satisfies SessionPayload)).toString("base64url");
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function clearAdminSession() {
  (await cookies()).delete(COOKIE_NAME);
}

export async function getAdminUser(): Promise<(UserDTO & { tenant_id: string }) | null> {
  const tenant = await getCurrentTenant();
  if (!tenant) return null;

  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const [payload, signature, ...extra] = token.split(".");
    if (!payload || !signature || extra.length) return null;
    const expected = Buffer.from(sign(payload));
    const received = Buffer.from(signature);
    if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;

    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionPayload;
    // A missing v means a cookie minted before versioning existed: reject it so the
    // user re-logs in once and picks up a versioned session.
    if (
      !session.userId ||
      typeof session.userId !== "string" ||
      typeof session.v !== "number" ||
      session.expiresAt <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    const user = await withTenant(tenant.id, () => UserService.getById(session.userId, tenant.id));
    if (!user || user.tenant_id !== tenant.id || !user.is_active || user.role !== UserRole.ADMIN) return null;
    // Password change bumped the stored marker: every session older than that bump is dead.
    if (session.v !== user.session_version) return null;
    return user as UserDTO & { tenant_id: string };
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<UserDTO & { tenant_id: string }> {
  const user = await getAdminUser();
  if (!user) throw new AppError("AUTH_FORBIDDEN", "No autorizado", { expose: false });
  return user;
}