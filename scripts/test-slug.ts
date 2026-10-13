import assert from "node:assert/strict";
import { makeSlug, makeUniqueSlug, MAX_SLUG_LENGTH, MAX_SLUG_ATTEMPTS } from "@/backend/utils/slug";

const owned = (id: string) => ({ id });

async function main() {
  assert.equal(makeSlug("Oso Peluche"), "oso-peluche");
  assert.equal(makeSlug("  Regalo  "), "regalo");
  assert.equal(makeSlug("Café con leche"), "cafe-con-leche");
  assert.equal(makeSlug("Ñandú"), "nandu");

  for (const useless of ["???", "   ", "!!!", "---", "😀😀"]) {
    assert.equal(makeSlug(useless), "");
  }

  const long = makeSlug("a".repeat(400));
  assert.equal(long.length, MAX_SLUG_LENGTH);

  // Cortar puede dejar un guion pegado al final: hay que limpiarlo.
  // El separador tiene que existir, si no el corte cae sobre una letra y no hay guion que limpiar.
  assert.equal(makeSlug(`${"a".repeat(MAX_SLUG_LENGTH - 1)} zzz`), `${"a".repeat(MAX_SLUG_LENGTH - 1)}`);
  assert.ok(!makeSlug(`${"a".repeat(MAX_SLUG_LENGTH - 1)} zzz`).endsWith("-"));
  assert.ok(!long.endsWith("-"));

  assert.equal(await makeUniqueSlug("Oso Peluche", async () => null), "oso-peluche");
  assert.equal(await makeUniqueSlug("Oso", async (s) => (s === "oso" ? owned("A") : null)), "oso-2");
  assert.equal(
    await makeUniqueSlug("Oso", async (s) => (["oso", "oso-2"].includes(s) ? owned("A") : null)),
    "oso-3"
  );

  // Un registro no bloquea su propio slug: sin esto, editar sin renombrar
  // reescribiria la URL publica a "slug-2".
  const probes: string[] = [];
  const unchanged = await makeUniqueSlug(
    "Oso Peluche",
    async (candidate) => {
      probes.push(candidate);
      return owned("YO");
    },
    "YO"
  );
  assert.equal(unchanged, "oso-peluche");
  assert.deepEqual(probes, ["oso-peluche"]);

  // Soy "B" pero el dueno del slug base es "A": debo saltar a -2.
  // El lookup tiene que marcar ocupado solo el base, si no no hay candidato libre nunca.
  assert.equal(
    await makeUniqueSlug("Oso", async (s) => (s === "oso" ? owned("A") : null), "B"),
    "oso-2"
  );

  await assert.rejects(
    () => makeUniqueSlug("???", async () => null),
    /no genera un slug válido/
  );

  let attempts = 0;
  await assert.rejects(
    () => makeUniqueSlug("X", async () => { attempts += 1; return owned("a"); }),
    new RegExp(`${MAX_SLUG_ATTEMPTS} intentos`)
  );
  assert.equal(attempts, MAX_SLUG_ATTEMPTS);

  console.info("Slug checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});