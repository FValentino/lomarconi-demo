import assert from "node:assert/strict";
import { resolveStoreSections, ALL_SECTIONS_VISIBLE, type StoreSections } from "@/lib/store-sections";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

// Simula una fila completa; los overrides permiten dejar show_* sin definir para reproducir
// una fila anterior a la migracion (Undefined/old row debe comportarse como visible).
const row = (overrides: Partial<BusinessSettingsDTO> = {}): BusinessSettingsDTO => ({
  id: "00000000-0000-0000-0000-000000000000",
  domain: "mi-tienda.com",
  is_active: true,
  business_name: "Abrazo de Oso",
  whatsapp_number: null,
  instagram_url: null,
  show_instagram: true,
  facebook_url: null,
  show_facebook: true,
  business_hours: null,
  address: null,
  description: null,
  show_promociones: true,
  show_historia: true,
  show_destacados: true,
  show_proceso: true,
  show_galeria: true,
  show_testimonios: true,
  show_negocio: true,
  show_contacto: true,
  updated_at: new Date("2026-10-09T00:00:00.000Z"),
  ...overrides,
});

const SECTION_KEYS: (keyof StoreSections)[] = [
  "promociones",
  "historia",
  "destacados",
  "proceso",
  "galeria",
  "testimonios",
  "negocio",
  "contacto",
];

function assertAllVisible(sections: StoreSections, message: string) {
  assert.deepEqual(sections, ALL_SECTIONS_VISIBLE, message);
}

async function main() {
  // Sin base de datos (settings = null): todas las secciones visibles.
  assertAllVisible(resolveStoreSections(null), "null settings must keep every section visible");

  // Fila vieja (columnas ausentes): todas las secciones visibles.
  assertAllVisible(
    resolveStoreSections(row({
      show_promociones: undefined,
      show_historia: undefined,
      show_destacados: undefined,
      show_proceso: undefined,
      show_galeria: undefined,
      show_testimonios: undefined,
      show_negocio: undefined,
      show_contacto: undefined,
    })),
    "undefined flags must default to visible"
  );

  // Fila actual con todo en true: todas visibles.
  assertAllVisible(resolveStoreSections(row()), "explicit true must keep every section visible");

  // Un flag en false oculta SOLO esa seccion; el resto sigue visible.
  for (const key of SECTION_KEYS) {
    const sections = resolveStoreSections(row({ [`show_${key}`]: false } as Partial<BusinessSettingsDTO>));
    assert.equal(sections[key], false, `show_${key}=false must hide ${key}`);
    for (const other of SECTION_KEYS) {
      if (other !== key) assert.equal(sections[other], true, `show_${key}=false must not affect ${other}`);
    }
  }

  // Todos en false: nada visible.
  const allHidden = resolveStoreSections(row({
    show_promociones: false,
    show_historia: false,
    show_destacados: false,
    show_proceso: false,
    show_galeria: false,
    show_testimonios: false,
    show_negocio: false,
    show_contacto: false,
  }));
  for (const key of SECTION_KEYS) assert.equal(allHidden[key], false, `${key} must be hidden`);

  // Un flag explicito en true con el resto en false: solo esa seccion visible.
  const onlyGallery = resolveStoreSections(row({
    show_promociones: false,
    show_historia: false,
    show_destacados: false,
    show_proceso: false,
    show_galeria: true,
    show_testimonios: false,
    show_negocio: false,
    show_contacto: false,
  }));
  assert.equal(onlyGallery.galeria, true);
  assert.equal(SECTION_KEYS.filter((key) => onlyGallery[key]).length, 1);

  console.info("Store section visibility checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
