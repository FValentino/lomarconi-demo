import assert from "node:assert/strict";
import { AppError, isAppError, toUserMessage } from "@/backend/errors/app-error";

const FALLBACK = "No pudimos conectar con el servidor. Intentá de nuevo en un momento.";

async function main() {
  const exposed = new AppError("AUTH_INVALID_CREDENTIALS", "Credenciales inválidas", { expose: true });
  assert.equal(toUserMessage(exposed, FALLBACK), "Credenciales inválidas");

  const hidden = new AppError("AUTH_FORBIDDEN", "No autorizado", { expose: false });
  assert.equal(toUserMessage(hidden, FALLBACK), FALLBACK);

  // Not-yet-migrated throw sites must degrade to the fallback instead of leaking their message:
  // a plain Error whose text equals a real user-facing message is still not safe to show.
  assert.equal(toUserMessage(new Error("Credenciales inválidas"), FALLBACK), FALLBACK);

  for (const thrown of ["Credenciales inválidas", null, undefined, 42]) {
    assert.equal(toUserMessage(thrown, FALLBACK), FALLBACK);
  }

  assert.equal(isAppError(exposed), true);
  assert.equal(isAppError(hidden), true);
  assert.equal(isAppError(new Error("Credenciales inválidas")), false);
  for (const thrown of ["AppError", null, undefined, 42, {}, { kind: "AppError" }]) {
    assert.equal(isAppError(thrown), false);
  }

  const withCause = new AppError("INTERNAL", "Fallo interno", { expose: false, cause: new Error("ECONNREFUSED") });
  assert.equal(isAppError(withCause), true);
  assert.equal((withCause.cause as Error).message, "ECONNREFUSED");
  assert.equal(toUserMessage(withCause, FALLBACK), FALLBACK);

  const configMissing = new AppError("AUTH_CONFIG_MISSING", "AUTH_SECRET debe tener al menos 32 caracteres", { expose: true });
  assert.equal(configMissing.code, "AUTH_CONFIG_MISSING");
  assert.equal(toUserMessage(configMissing, FALLBACK), "AUTH_SECRET debe tener al menos 32 caracteres");

  const validation = new AppError("VALIDATION_FAILED", "El enlace debe ser HTTPS.", { expose: true });
  assert.equal(toUserMessage(validation, FALLBACK), "El enlace debe ser HTTPS.");

  console.info("Error mapping checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});