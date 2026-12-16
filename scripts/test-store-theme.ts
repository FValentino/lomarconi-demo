import assert from "node:assert/strict";
import { DEFAULT_THEME, resolveStoreDesign } from "@/lib/store-design";
import { textureClassName, themeToCssVars } from "@/lib/store-theme";

// Neutral defaults: no design_config means the template look, and both font tokens point at the
// sans font until a display font is configured.
const baseTheme = themeToCssVars(resolveStoreDesign().theme);
assert.equal(baseTheme["--background"], DEFAULT_THEME.palette.background);
assert.equal(baseTheme["--ink"], DEFAULT_THEME.palette.ink);
assert.deepEqual(DEFAULT_THEME.palette, {
  background: "#ffffff",
  foreground: "#111827",
  primary: "#111827",
  secondary: "#f3f4f6",
  ink: "#111827",
  accent: "#6b7280",
  onPrimary: "#ffffff",
  surface: "#ffffff",
});
assert.equal(baseTheme["--store-font-sans"], "var(--font-inter)");
assert.equal(baseTheme["--store-font-display"], "var(--font-inter)");
assert.equal(baseTheme["--store-radius-card"], DEFAULT_THEME.radiusCard);
assert.equal(baseTheme["--store-radius-button"], DEFAULT_THEME.radiusButton);
assert.equal(baseTheme["--store-shadow-soft"], DEFAULT_THEME.shadowSoft);

// Configured theme values land on the matching custom properties.
const themed = themeToCssVars(
  resolveStoreDesign({
    theme: {
      palette: { background: "#000000", primary: "rgb(1 2 3 / 0.5)" },
      fonts: { display: "cormorant" },
      radiusCard: "2rem",
      radiusButton: "0.5rem",
      shadowSoft: "0 2px 4px rgb(0 0 0 / 0.2)",
    },
  }).theme,
);
assert.equal(themed["--background"], "#000000");
assert.equal(themed["--primary"], "rgb(1 2 3 / 0.5)");
assert.equal(themed["--store-font-display"], "var(--font-cormorant)");
assert.equal(themed["--store-radius-card"], "2rem");
assert.equal(themed["--store-radius-button"], "0.5rem");
assert.equal(themed["--store-shadow-soft"], "0 2px 4px rgb(0 0 0 / 0.2)");

// Hostile/invalid values never reach the style attribute: they fall back to the base theme.
const hostile = themeToCssVars({
  ...DEFAULT_THEME,
  palette: {
    ...DEFAULT_THEME.palette,
    background: "red; } body { display:none",
    primary: "url(javascript:alert(1))",
  },
  fonts: { ...DEFAULT_THEME.fonts, display: "comic-sans" },
  radiusCard: "1rem; }",
  shadowSoft: "0 0 0 red; }",
});
assert.equal(hostile["--background"], DEFAULT_THEME.palette.background);
assert.equal(hostile["--primary"], DEFAULT_THEME.palette.primary);
assert.equal(hostile["--store-font-display"], "var(--font-inter)");
assert.equal(hostile["--store-radius-card"], DEFAULT_THEME.radiusCard);
assert.equal(hostile["--store-shadow-soft"], DEFAULT_THEME.shadowSoft);

// Texture keys map to the curated class set; unknown keys render no texture.
assert.equal(textureClassName("none"), "");
assert.equal(textureClassName("tejido"), "");
assert.equal(textureClassName(" LINEN "), "texture-linen");
assert.equal(textureClassName("does-not-exist"), "");

console.log("store-theme: all assertions passed");
