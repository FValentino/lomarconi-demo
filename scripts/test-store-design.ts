import assert from "node:assert/strict";
import {
  DEFAULT_BRAND,
  DEFAULT_BRAND_NAME,
  DEFAULT_LAYOUT,
  DEFAULT_SECTION_ORDER,
  DEFAULT_THEME,
  normalizeSectionOrder,
  resolveBrand,
  resolveStoreDesign,
} from "@/lib/store-design";

// Neutral defaults: a store without design_config doesn't inherit another store's brand.
const defaults = resolveStoreDesign();
assert.deepEqual(defaults.brand, DEFAULT_BRAND);
assert.deepEqual(defaults.theme, DEFAULT_THEME);
assert.deepEqual(defaults.layout, DEFAULT_LAYOUT);
assert.equal(defaults.brand.displayName, null);
assert.equal(defaults.theme.texture, "none");
assert.equal(defaults.layout.heroVariant, "split-photo");

// null and undefined configs resolve to the same defaults.
assert.deepEqual(resolveStoreDesign(null), defaults);

// Brand: partial overrides merge; untouched identity fields stay unset (null stays null).
const branded = resolveStoreDesign({
  brand: { displayName: "Mi Tienda", logoUrl: "/logo.png" },
});
assert.equal(branded.brand.displayName, "Mi Tienda");
assert.equal(branded.brand.logoUrl, "/logo.png");
assert.equal(branded.brand.tagline, null);
assert.equal(branded.brand.locale, "es-AR");

// Brand name resolution: design override wins over the tenant business name.
assert.equal(resolveBrand(branded, "Tienda prueba").displayName, "Mi Tienda");
// No override -> tenant business name fills the gap.
assert.equal(resolveBrand(defaults, "Tienda prueba").displayName, "Tienda prueba");
// Whitespace-only inputs never leak through; the generic template name is the last resort.
assert.equal(resolveBrand(defaults, "   ").displayName, DEFAULT_BRAND_NAME);
assert.equal(resolveBrand(defaults, null).displayName, DEFAULT_BRAND_NAME);
const blankOverride = resolveStoreDesign({ brand: { displayName: "   " } });
assert.equal(resolveBrand(blankOverride, "Tienda prueba").displayName, "Tienda prueba");
// Resolution keeps the rest of the brand intact.
const resolved = resolveBrand(branded, "Tienda prueba");
assert.equal(resolved.logoUrl, "/logo.png");
assert.equal(resolved.locale, "es-AR");

// Theme: nested palette/fonts merge field by field instead of replacing the whole block.
const themed = resolveStoreDesign({
  theme: {
    palette: { primary: "#e11d48" },
    fonts: { display: "fraunces" },
    radiusCard: "2rem",
    texture: "linen",
  },
});
assert.equal(themed.theme.palette.primary, "#e11d48");
assert.equal(themed.theme.palette.background, DEFAULT_THEME.palette.background);
assert.equal(themed.theme.fonts.display, "fraunces");
assert.equal(themed.theme.fonts.sans, DEFAULT_THEME.fonts.sans);
assert.equal(themed.theme.radiusCard, "2rem");
assert.equal(themed.theme.radiusButton, DEFAULT_THEME.radiusButton);
assert.equal(themed.theme.texture, "linen");

// Layout: hero variant overrides on top of defaults.
const laidOut = resolveStoreDesign({
  layout: {
    heroVariant: "cover",
  },
});
assert.equal(laidOut.layout.heroVariant, "cover");
assert.deepEqual(laidOut.layout.sectionOrder, DEFAULT_SECTION_ORDER);

// Section order: valid keys keep the chosen order and duplicates/unknown keys are dropped.
const ordered = resolveStoreDesign({
  layout: { sectionOrder: ["galeria", "promociones", "galeria", "does-not-exist", "contacto"] },
});
assert.deepEqual(ordered.layout.sectionOrder, ["galeria", "promociones", "contacto"]);

// Empty or fully invalid orders fall back to the default order (never zero sections).
assert.deepEqual(normalizeSectionOrder([]), DEFAULT_SECTION_ORDER);
assert.deepEqual(normalizeSectionOrder(["nope", "nada"]), DEFAULT_SECTION_ORDER);
assert.deepEqual(normalizeSectionOrder(undefined), DEFAULT_SECTION_ORDER);

// Returned section orders are fresh arrays: mutating one never changes the shared defaults
// or another resolution's order.
const first = resolveStoreDesign().layout.sectionOrder;
const second = resolveStoreDesign().layout.sectionOrder;
assert.notEqual(first, second);
first.push("negocio");
assert.deepEqual(second, [...DEFAULT_SECTION_ORDER]);

console.log("store-design: all assertions passed");
