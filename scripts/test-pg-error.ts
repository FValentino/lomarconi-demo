import assert from "node:assert/strict";
import { isUniqueViolation } from "@/backend/utils/pg-error";

const CONSTRAINT = "UQ_products_tenant_submission";

async function main() {
  // Codigo 23505 en el error de nivel superior: violacion unica sin importar la restriccion.
  assert.equal(isUniqueViolation({ code: "23505" }), true, "top-level 23505 must be a unique violation");

  // Estilo TypeORM: el codigo real vive en driverError, con el nombre de la restriccion.
  assert.equal(
    isUniqueViolation({ driverError: { code: "23505", constraint: CONSTRAINT } }, CONSTRAINT),
    true,
    "driverError 23505 with matching constraint must count"
  );
  assert.equal(
    isUniqueViolation({ driverError: { code: "23505", constraint: CONSTRAINT } }),
    true,
    "driverError 23505 without constraint filter must count"
  );

  // Restriccion distinta (ej. slug): NO se debe tragar como replay.
  assert.equal(
    isUniqueViolation({ driverError: { code: "23505", constraint: "UQ_products_tenant_slug" } }, CONSTRAINT),
    false,
    "a different unique constraint must not match"
  );
  assert.equal(
    isUniqueViolation({ code: "23505", constraint: "UQ_products_tenant_slug" }, CONSTRAINT),
    false,
    "top-level mismatching constraint must not match"
  );

  // Sin nombre de restriccion reportado, con filtro: no hay match -> false.
  assert.equal(
    isUniqueViolation({ code: "23505" }, CONSTRAINT),
    false,
    "missing constraint info must not match a filtered constraint"
  );

  // El nombre puede venir dentro del mensaje del driver.
  assert.equal(
    isUniqueViolation(
      { driverError: { code: "23505", message: `duplicate key value violates unique constraint "${CONSTRAINT}"` } },
      CONSTRAINT
    ),
    true,
    "constraint name inside the driver message must count"
  );
  assert.equal(
    isUniqueViolation(
      { driverError: { code: "23505", message: 'duplicate key value violates unique constraint "UQ_products_tenant_slug"' } },
      CONSTRAINT
    ),
    false,
    "a different constraint in the message must not match"
  );

  // Otros errores de Postgres / de aplicacion: false.
  assert.equal(isUniqueViolation({ code: "23503" }), false, "foreign key violation is not unique");
  assert.equal(isUniqueViolation(new Error("boom")), false, "plain Error is not a unique violation");
  assert.equal(isUniqueViolation({ driverError: { code: "42P01" } }), false, "undefined table is not unique");

  // Ausencia de error: false.
  assert.equal(isUniqueViolation(null), false, "null is not a unique violation");
  assert.equal(isUniqueViolation(undefined), false, "undefined is not a unique violation");

  console.info("pg-error checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
