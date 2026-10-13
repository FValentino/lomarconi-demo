import { AppError } from "@/backend/errors/app-error";
import { PasswordResetTokenRepository } from "@/backend/repositories/password-reset-token.repository";
import { UserService } from "@/backend/services/user.service";
import {
  expiresAtFor,
  generateToken,
  hashToken,
  RESET_TOKEN_TTL_HOURS_DEFAULT,
} from "@/lib/password-reset";

export class PasswordResetService {
  // Returns the raw token exactly once: it goes into the link printed by the CLI and
  // never touches the database. Only its sha256 is persisted.
  static async createLink(
    tenantId: string,
    userId: string,
    ttlHours: number = RESET_TOKEN_TTL_HOURS_DEFAULT
  ): Promise<string> {
    await PasswordResetTokenRepository.invalidateUnusedForUser(userId, tenantId);
    const rawToken = generateToken();
    await PasswordResetTokenRepository.create({
      tenant_id: tenantId,
      user_id: userId,
      token_hash: hashToken(rawToken),
      expires_at: expiresAtFor(ttlHours),
    });
    return rawToken;
  }

  static async consume(tenantId: string, rawToken: string, newPassword: string): Promise<void> {
    // Claim before touching the password so a replay/concurrent request cannot reset twice.
    const claimed = await PasswordResetTokenRepository.claim(hashToken(rawToken), tenantId);
    // One generic message for missing, expired and already-used tokens: telling the
    // difference would let an attacker test tokens through the form.
    if (!claimed) {
      throw new AppError("RESET_LINK_INVALID", "El link es inválido o expiró. Pedí uno nuevo.", {
        expose: true,
      });
    }
    await UserService.updatePassword(claimed.user_id, tenantId, newPassword);
  }
}