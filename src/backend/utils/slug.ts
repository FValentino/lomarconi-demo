// El corte evita URLs absurdas: la columna slug no tiene tope, asi que un nombre
// descriptivo de parrafo generaba una URL de cientos de caracteres.
export const MAX_SLUG_LENGTH = 100;

export function makeSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/-+$/, "");
}

export const MAX_SLUG_ATTEMPTS = 100;

export type SlugOwnerLookup = (slug: string) => Promise<{ id: string } | null | undefined>;

export async function makeUniqueSlug(
  name: string,
  lookupBySlug: SlugOwnerLookup,
  currentId?: string
): Promise<string> {
  const base = makeSlug(name);
  if (!base) {
    throw new Error(
      `El nombre "${name}" no genera un slug válido. Escribí un nombre con letras o números.`
    );
  }

  for (let attempt = 1; attempt <= MAX_SLUG_ATTEMPTS; attempt += 1) {
    const candidate = attempt === 1 ? base : `${base}-${attempt}`;
    const owner = await lookupBySlug(candidate);
    // Un registro nunca bloquea su propio slug: sin esto, editar sin renombrar
    // reescribiría la URL pública a "slug-2".
    if (!owner || (currentId !== undefined && owner.id === currentId)) return candidate;
  }

  throw new Error(
    `No se pudo generar un slug único para "${name}" después de ${MAX_SLUG_ATTEMPTS} intentos.`
  );
}
