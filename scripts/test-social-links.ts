import assert from "node:assert/strict";
import { resolveSocialLinks, INSTAGRAM_PROFILE_URL, type SocialLink } from "@/lib/social-links";
import type { BusinessSettingsDTO } from "@/backend/types/business-settings.type";

// Simula una fila completa; los overrides permiten dejar show_* sin definir para reproducir
// una fila anterior a la migracion (Undefined/old row debe comportarse como visible).
const row = (overrides: Partial<BusinessSettingsDTO> = {}): BusinessSettingsDTO => ({
  id: "00000000-0000-0000-0000-000000000000",
  domain: "mi-tienda.com",
  is_active: true,
  business_name: "Tienda de prueba",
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
  show_puntuaciones: true,
  show_negocio: true,
  show_contacto: true,
  design_config: {},
  updated_at: new Date("2026-10-07T00:00:00.000Z"),
  ...overrides,
});

const links = (overrides: Partial<BusinessSettingsDTO>): SocialLink[] =>
  resolveSocialLinks(row(overrides));

async function main() {
  // Instagram oculto con URL cargada: no aparece el fallback al perfil.
  assert.deepEqual(
    links({ show_instagram: false, instagram_url: "https://www.instagram.com/tienda" }),
    []
  );

  // Facebook oculta con URL cargada: se omite por completo.
  assert.deepEqual(
    links({ show_instagram: false, show_facebook: false, facebook_url: "https://www.facebook.com/tienda" }),
    []
  );
  assert.deepEqual(
    links({ show_facebook: false, facebook_url: "https://www.facebook.com/tienda" }),
    [{ label: "Instagram", href: INSTAGRAM_PROFILE_URL }]
  );

  // Instagram visible con URL vacía: usa el perfil confirmado en el brief.
  assert.deepEqual(
    links({ show_facebook: false, instagram_url: null }),
    [{ label: "Instagram", href: INSTAGRAM_PROFILE_URL }]
  );
  assert.equal(INSTAGRAM_PROFILE_URL, "https://www.instagram.com/lomarconi.altacostura/");

  // Facebook visible sin URL: no tiene default, asi que no genera ancla que no lleva a ninguna parte.
  assert.deepEqual(links({ show_instagram: false, facebook_url: null }), []);

  // Fila vieja (columnas ausentes): ambas redes quedan visibles con sus URL.
  assert.deepEqual(
    links({
      show_instagram: undefined,
      show_facebook: undefined,
      instagram_url: "https://www.instagram.com/tienda",
      facebook_url: "https://www.facebook.com/tienda",
    }),
    [
      { label: "Instagram", href: "https://www.instagram.com/tienda" },
      { label: "Facebook", href: "https://www.facebook.com/tienda" },
    ]
  );

  // Ambas ocultas con URL cargada: lista vacia.
  assert.deepEqual(
    links({
      show_instagram: false,
      show_facebook: false,
      instagram_url: "https://www.instagram.com/tienda",
      facebook_url: "https://www.facebook.com/tienda",
    }),
    []
  );

  // Ambas visibles con URL: exactamente 2 enlaces, en orden y con sus labels.
  assert.deepEqual(
    links({
      instagram_url: "https://www.instagram.com/tienda",
      facebook_url: "https://www.facebook.com/tienda",
    }),
    [
      { label: "Instagram", href: "https://www.instagram.com/tienda" },
      { label: "Facebook", href: "https://www.facebook.com/tienda" },
    ]
  );

  // URL no-HTTPS o malformada con el toggle encendido: safeHttpsUrl la filtra y no hay link.
  // Ojo: al estar la URL en blanco-but-seteada NO se cae al home de Instagram, se omite.
  assert.deepEqual(links({ show_facebook: false, instagram_url: "http://insecure.example/x" }), []);
  assert.deepEqual(links({ show_facebook: false, instagram_url: "javascript:alert(1)" }), []);
  assert.deepEqual(links({ show_instagram: false, facebook_url: "facebook.com/perfil" }), []);

  // settings = null (camino del fallback sin base de datos): perfil de Instagram y nada de Facebook,
  // igual que el fallback de getPublicBusinessInfo.
  assert.deepEqual(resolveSocialLinks(null), [{ label: "Instagram", href: INSTAGRAM_PROFILE_URL }]);

  console.info("Social links checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
