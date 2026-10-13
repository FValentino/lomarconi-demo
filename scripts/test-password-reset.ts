import assert from "node:assert/strict";
import {
  buildResetUrl,
  expiresAtFor,
  generateToken,
  hashToken,
  isUsable,
  RESET_TOKEN_TTL_HOURS_DEFAULT,
} from "@/lib/password-reset";
import { resetPasswordSchema } from "@/backend/validation/input";

async function main() {
  // hashToken: sha256 hex de 64 chars, deterministico y distinto por input.
  assert.match(hashToken("abc"), /^[0-9a-f]{64}$/);
  assert.equal(hashToken("abc"), hashToken("abc"));
  assert.notEqual(hashToken("abc"), hashToken("abd"));

  // generateToken: 64 hex chars; dos llamadas no repiten.
  assert.match(generateToken(), /^[0-9a-f]{64}$/);
  assert.notEqual(generateToken(), generateToken());

  // expiresAtFor: suma ttl horas al momento dado. El default es 48 horas.
  const now = new Date("2026-10-13T00:00:00.000Z");
  assert.equal(expiresAtFor(48, now).toISOString(), "2026-10-15T00:00:00.000Z");
  assert.equal(expiresAtFor(1, now).toISOString(), "2026-10-13T01:00:00.000Z");
  assert.equal(RESET_TOKEN_TTL_HOURS_DEFAULT, 48);

  // isUsable: usable solo si no fue usado y no expiro; el borde exacto no es usable.
  const usable = { expires_at: new Date("2026-10-15T00:00:00.000Z"), used_at: null };
  assert.equal(isUsable(usable, new Date("2026-10-13T00:00:00.000Z")), true);
  assert.equal(
    isUsable({ ...usable, used_at: new Date("2026-10-12T00:00:00.000Z") }, new Date("2026-10-13T00:00:00.000Z")),
    false,
  );
  assert.equal(
    isUsable({ ...usable, expires_at: new Date("2026-10-12T00:00:00.000Z") }, new Date("2026-10-13T00:00:00.000Z")),
    false,
  );
  assert.equal(
    isUsable({ expires_at: new Date("2026-10-13T00:00:00.000Z"), used_at: null }, new Date("2026-10-13T00:00:00.000Z")),
    false,
  );

  // buildResetUrl: incluye el dominio y el token crudo.
  assert.equal(
    buildResetUrl("mi-tienda.com", "token123"),
    "https://mi-tienda.com/admin/cambiar-contrasena?token=token123",
  );

  // Schema: acepta contraseñas >= 12, rechaza corta, token vacio y confirm distinta.
  const valid = { token: "token", password: "123456789012", confirmPassword: "123456789012" };
  assert.equal(resetPasswordSchema.safeParse(valid).success, true);
  assert.equal(resetPasswordSchema.safeParse({ ...valid, token: "" }).success, false);
  assert.equal(resetPasswordSchema.safeParse({ ...valid, password: "12345678901", confirmPassword: "12345678901" }).success, false);
  assert.equal(resetPasswordSchema.safeParse({ ...valid, confirmPassword: "123456789013" }).success, false);

  console.info("Password reset checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});