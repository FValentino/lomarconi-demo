import { DEFAULT_THEME, type StoreTheme } from "@/lib/store-design";

// CSS custom properties consumed by the `@theme inline` tokens in globals.css. Overriding these
// on the storefront wrapper re-themes every `bg-background`/`text-ink`/`font-display` descendant
// without touching component classes.
export interface StoreCssVars {
  "--background": string;
  "--foreground": string;
  "--primary": string;
  "--secondary": string;
  "--ink": string;
  "--accent": string;
  "--on-primary": string;
  "--surface": string;
  "--store-font-sans": string;
  "--store-font-display": string;
  "--store-font-accent": string;
  "--store-radius-card": string;
  "--store-radius-button": string;
  "--store-shadow-soft": string;
}

// next/font loads fonts at build time, so tenants pick from a curated registry instead of
// arbitrary font-family strings that would silently fail to load. The admin select and the
// backend validation schema both consume these keys, so the registry stays the single source.
export const STORE_FONT_KEYS = [
  "inter",
  "dm-sans",
  "cormorant",
  "cormorant-garamond",
  "agrandir",
  "the-seasons",
  "safira-march",
  "alex-brush",
] as const;
export type StoreFontKey = (typeof STORE_FONT_KEYS)[number];

export const STORE_FONT_OPTIONS: { value: StoreFontKey; label: string }[] = [
  { value: "agrandir", label: "Bricolage Grotesque (Agrandir alt.)" },
  { value: "the-seasons", label: "Cormorant Garamond (The Seasons alt.)" },
  { value: "safira-march", label: "Bodoni Moda (Safira March alt.)" },
  { value: "alex-brush", label: "Alex Brush" },
  { value: "dm-sans", label: "Bricolage Grotesque (legacy key)" },
  { value: "inter", label: "Bricolage Grotesque (legacy key)" },
  { value: "cormorant", label: "Cormorant Garamond" },
];

export const STORE_TEXTURE_KEYS = ["none", "linen"] as const;
export type StoreTextureKey = (typeof STORE_TEXTURE_KEYS)[number];

export const STORE_TEXTURE_OPTIONS: { value: StoreTextureKey; label: string }[] = [
  { value: "none", label: "Sin textura" },
  { value: "linen", label: "Lino" },
];

const BRICOLAGE_STACK =
  'var(--font-bricolage-grotesque), "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif';
const CORMORANT_STACK =
  'var(--font-cormorant), "Cormorant Garamond", Georgia, "Times New Roman", serif';
const BODONI_MODA_STACK =
  'var(--font-bodoni-moda), "Bodoni Moda", "Cormorant Garamond", Georgia, "Times New Roman", serif';
const ALEX_BRUSH_STACK = 'var(--font-alex-brush), "Alex Brush", cursive';

const FONT_REGISTRY = {
  inter: BRICOLAGE_STACK,
  "dm-sans": BRICOLAGE_STACK,
  agrandir: BRICOLAGE_STACK,
  cormorant: CORMORANT_STACK,
  "cormorant-garamond": CORMORANT_STACK,
  "the-seasons": CORMORANT_STACK,
  "safira-march": BODONI_MODA_STACK,
  "alex-brush": ALEX_BRUSH_STACK,
} as const;

const TEXTURE_REGISTRY = {
  none: "",
  linen: "texture-linen",
} satisfies Record<StoreTextureKey, string>;

// Values come from the DB (admin-editable), so they are untrusted CSS. These checks are an
// allowlist for colors/lengths/fonts and a conservative charset for shadows; anything else falls
// back to the safe theme default instead of reaching the style attribute.
const HEX_COLOR = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const COLOR_FUNCTION = /^(?:rgb|rgba|hsl|hsla)\(\s*[0-9.,%\s/+-]+\)$/i;
const LENGTH = /^(?:\d+|\d*\.\d+)(?:px|rem|em|%|vw|vh|ch)?$/;
const SHADOW_CHARS = /^[0-9a-zA-Z#.,%/()\s+-]+$/;
const UNSAFE_SHADOW = /url\s*\(|expression\s*\(|javascript:/i;

export function isSafeColor(value: string): boolean {
  const candidate = value?.trim() ?? "";
  return candidate.length > 0 && (HEX_COLOR.test(candidate) || COLOR_FUNCTION.test(candidate));
}

export function isSafeLength(value: string): boolean {
  const candidate = value?.trim() ?? "";
  return candidate.length > 0 && LENGTH.test(candidate);
}

export function isSafeShadow(value: string): boolean {
  const candidate = value?.trim() ?? "";
  if (!candidate || candidate.length > 200 || UNSAFE_SHADOW.test(candidate)) return false;
  return SHADOW_CHARS.test(candidate);
}

function safeColor(value: string, fallback: string): string {
  return isSafeColor(value) ? value.trim() : fallback;
}

function safeLength(value: string, fallback: string): string {
  return isSafeLength(value) ? value.trim() : fallback;
}

function safeShadow(value: string, fallback: string): string {
  return isSafeShadow(value) ? value.trim() : fallback;
}

function resolveFont(value: string, fallbackKey: string): string {
  const key = value?.trim().toLowerCase() ?? "";
  const fonts = FONT_REGISTRY as Record<string, string>;
  const fallback = fonts[fallbackKey] ?? BRICOLAGE_STACK;
  return fonts[key] ?? fallback;
}

export function themeToCssVars(theme: StoreTheme): StoreCssVars {
  const palette = theme.palette;
  const defaults = DEFAULT_THEME.palette;
  const accentFont = theme.fonts.accent ?? "alex-brush";

  return {
    "--background": safeColor(palette.background, defaults.background),
    "--foreground": safeColor(palette.foreground, defaults.foreground),
    "--primary": safeColor(palette.primary, defaults.primary),
    "--secondary": safeColor(palette.secondary, defaults.secondary),
    "--ink": safeColor(palette.ink, defaults.ink),
    "--accent": safeColor(palette.accent, defaults.accent),
    "--on-primary": safeColor(palette.onPrimary, defaults.onPrimary),
    "--surface": safeColor(palette.surface, defaults.surface),
    "--store-font-sans": resolveFont(theme.fonts.sans, DEFAULT_THEME.fonts.sans),
    "--store-font-display": resolveFont(theme.fonts.display, DEFAULT_THEME.fonts.display),
    "--store-font-accent": resolveFont(accentFont, "alex-brush"),
    "--store-radius-card": safeLength(theme.radiusCard, DEFAULT_THEME.radiusCard),
    "--store-radius-button": safeLength(theme.radiusButton, DEFAULT_THEME.radiusButton),
    "--store-shadow-soft": safeShadow(theme.shadowSoft, DEFAULT_THEME.shadowSoft),
  };
}

export function textureClassName(texture: string): string {
  const key = texture?.trim().toLowerCase() ?? "";
  return TEXTURE_REGISTRY[key as StoreTextureKey] ?? "";
}
