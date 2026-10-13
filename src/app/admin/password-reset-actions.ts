"use server";

import { isAppError } from "@/backend/errors/app-error";
import { withTenant } from "@/backend/db/tenant-scope";
import { PasswordResetService } from "@/backend/services/password-reset.service";
import { requireCurrentTenant } from "@/lib/current-tenant";
import { parseInput, resetPasswordSchema } from "@/backend/validation/input";

export interface ResetPasswordState {
  error?: string;
  success?: boolean;
}

// Never distinguish invalid/expired/used tokens; the action runs before the client has
// credentials, so the response must not leak which tokens exist.
const GENERIC_RESET_ERROR = "El link es inválido o expiró. Pedí uno nuevo.";

export async function resetPasswordAction(
  _prev: ResetPasswordState,
  formData: FormData
): Promise<ResetPasswordState> {
  const token = String(formData.get("token") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (password !== confirmPassword) {
    return { error: "Las contraseñas no coinciden." };
  }

  try {
    const payload = parseInput(resetPasswordSchema, { token, password, confirmPassword });
    const tenant = await requireCurrentTenant();
    await withTenant(tenant.id, () =>
      PasswordResetService.consume(tenant.id, payload.token, payload.password)
    );
    return { success: true };
  } catch (error) {
    const reason = isAppError(error) ? error.code : error instanceof Error ? error.name : typeof error;
    console.error(`[resetPasswordAction] reset failed: ${reason}`, error);
    return { error: isAppError(error) && error.expose ? error.message : GENERIC_RESET_ERROR };
  }
}