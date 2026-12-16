import assert from "node:assert/strict";
import { storeDesignConfigSchema } from "@/backend/validation/input";
import { parseStoreDesignForm } from "@/features/admin/store-design-form-data";
import { HERO_VARIANTS } from "@/features/landing/hero-variants";
import { DEFAULT_SECTION_ORDER, DEFAULT_THEME, STORE_SECTION_KEYS } from "@/lib/store-design";
import { STORE_FONT_KEYS, STORE_TEXTURE_KEYS } from "@/lib/store-theme";

function expectRejected(input: unknown, label: string) {
  assert.equal(storeDesignConfigSchema.safeParse(input).success, false, label);
}

async function main() {
  // An untouched form resolves every empty field to the neutral defaults.
  const empty = parseStoreDesignForm(new FormData());
  assert.equal(empty.brand?.displayName, null);
  assert.equal(empty.brand?.locale, "es-AR");
  assert.equal(empty.theme?.palette?.background, DEFAULT_THEME.palette.background);
  assert.equal(empty.theme?.fonts?.sans, DEFAULT_THEME.fonts.sans);
  assert.equal(empty.layout?.heroVariant, "split-photo");
  assert.deepEqual(empty.layout?.sectionOrder, [...DEFAULT_SECTION_ORDER]);
  assert.equal(storeDesignConfigSchema.safeParse(empty).success, true);

  // Values are trimmed, empty brand fields become null and the full palette survives parsing.
  const form = new FormData();
  form.set("brand.displayName", "  Tienda de prueba  ");
  form.set("brand.tagline", "Vestidos a medida");
  form.set("brand.locale", "en-US");
  form.set("brand.whatsappDefaultMessage", "Hola, quiero consultar.");
  form.set("theme.palette.background", "#F7F0EC");
  form.set("theme.palette.primary", "#7c3aed");
  form.set("theme.fonts.sans", "cormorant");
  form.set("theme.fonts.display", "inter");
  form.set("theme.radiusCard", "2rem");
  form.set("theme.radiusButton", "1rem");
  form.set("theme.shadowSoft", "0 10px 30px rgb(0 0 0 / 0.1)");
  form.set("theme.texture", "linen");
  form.set("layout.heroVariant", "minimal");
  for (const key of STORE_SECTION_KEYS) form.append("layout.sectionOrder", key);

  const parsed = parseStoreDesignForm(form);
  assert.equal(parsed.brand?.displayName, "Tienda de prueba");
  assert.equal(parsed.brand?.locale, "en-US");
  assert.equal(parsed.theme?.palette?.background, "#F7F0EC");
  assert.equal(parsed.theme?.palette?.primary, "#7c3aed");
  assert.equal(parsed.theme?.palette?.surface, DEFAULT_THEME.palette.surface);
  assert.equal(parsed.theme?.fonts?.sans, "cormorant");
  assert.equal(parsed.layout?.heroVariant, "minimal");
  assert.deepEqual(parsed.layout?.sectionOrder, [...STORE_SECTION_KEYS]);

  const validated = storeDesignConfigSchema.parse(parsed);
  assert.equal(validated.theme?.fonts?.sans, "cormorant");

  // Reordered hidden inputs keep their order and duplicates are dropped.
  const reordered = new FormData();
  reordered.append("layout.sectionOrder", "contacto");
  reordered.append("layout.sectionOrder", "contacto");
  reordered.append("layout.sectionOrder", "promociones");
  assert.deepEqual(parseStoreDesignForm(reordered).layout?.sectionOrder, ["contacto", "promociones"]);

  // Every registered hero variant, font and texture must stay valid.
  for (const value of HERO_VARIANTS) {
    assert.equal(storeDesignConfigSchema.safeParse({ layout: { heroVariant: value } }).success, true, value);
  }
  for (const value of STORE_FONT_KEYS) {
    assert.equal(storeDesignConfigSchema.safeParse({ theme: { fonts: { sans: value, display: value } } }).success, true, value);
  }
  for (const value of STORE_TEXTURE_KEYS) {
    assert.equal(storeDesignConfigSchema.safeParse({ theme: { texture: value } }).success, true, value);
  }

  // Palette accepts the same color syntax the storefront sanitizer accepts.
  for (const color of ["#fff", "#ffffff", "#ffffffcc", "rgb(17 24 39 / 0.08)", "hsl(220 10% 20%)"]) {
    assert.equal(
      storeDesignConfigSchema.safeParse({ theme: { palette: { background: color } } }).success,
      true,
      color,
    );
  }

  // Image fields accept internal paths and HTTPS, never unsafe schemes.
  for (const url of ["/logo.png", "https://cdn.example.com/logo.png"]) {
    assert.equal(storeDesignConfigSchema.safeParse({ brand: { logoUrl: url } }).success, true, url);
  }

  expectRejected({ brand: { logoUrl: "javascript:alert(1)" } }, "javascript image URL");
  expectRejected({ brand: { logoUrl: "http://insecure.example.com/logo.png" } }, "http image URL");
  expectRejected({ brand: { locale: "spanish" } }, "invalid locale");
  expectRejected({ theme: { palette: { background: "url(javascript:alert(1))" } } }, "unsafe color");
  expectRejected({ theme: { fonts: { sans: "comic-sans" } } }, "unknown font");
  expectRejected({ theme: { radiusCard: "calc(1rem)" } }, "unsafe length");
  expectRejected({ theme: { shadowSoft: "url(https://evil.test/x)" } }, "unsafe shadow");
  expectRejected({ theme: { texture: "noise" } }, "unknown texture");
  expectRejected({ theme: { texture: "tejido" } }, "removed crochet texture");
  expectRejected({ layout: { heroVariant: "carousel" } }, "unknown hero variant");
  expectRejected({ layout: { sectionOrder: ["puntuaciones"] } }, "ratings are not a section");

  console.info("Store design admin checks passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
