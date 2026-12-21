// Per-store design contract for the store template.
//
// The functional core (catalog, cart, WhatsApp checkout, admin, auth) is shared across
// every store. What changes per store is presentation: brand identity, theme tokens and
// the landing composition. This module is the single place that turns a partial, optional
// `design_config` (stored per tenant) into a fully-defaulted `StoreDesign`.
//
// It is intentionally pure: no `server-only`, React or Next imports, so it can be exercised
// from a plain node script (see scripts/test-store-design.ts) and reused on server and client.
//
// Defaults here are NEUTRAL template defaults, not any specific store's identity. A store's
// real look comes from its `design_config`; a store with no config gets a clean, generic theme
// instead of inheriting another store's brand.

export interface StoreBrand {
  // null means "not configured": callers fall back to business_settings.business_name.
  displayName: string | null;
  tagline: string | null;
  logoUrl: string | null;
  faviconUrl: string | null;
  ogImageUrl: string | null;
  locale: string;
  whatsappDefaultMessage: string | null;
}

export interface StoreThemePalette {
  background: string;
  foreground: string;
  primary: string;
  secondary: string;
  ink: string;
  accent: string;
  onPrimary: string;
  surface: string;
}

export interface StoreThemeFonts {
  // Curated font keys resolved by a font registry in store-theme.ts, not raw font-family strings.
  sans: string;
  display: string;
  // Optional editorial accent font (used sparingly for signatures/details).
  accent?: string;
}

export interface StoreTheme {
  palette: StoreThemePalette;
  fonts: StoreThemeFonts;
  radiusCard: string;
  radiusButton: string;
  shadowSoft: string;
  // Named texture keys; "none" renders a flat background.
  texture: string;
}

// Landing sections that can be ordered per store. Hero is always first and lives outside
// this list; ratings ("puntuaciones") are a testimonial modifier, not a section.
export const STORE_SECTION_KEYS = [
  "promociones",
  "historia",
  "destacados",
  "proceso",
  "galeria",
  "testimonios",
  "negocio",
  "contacto",
] as const;

export type StoreSectionKey = (typeof STORE_SECTION_KEYS)[number];

export interface StoreLayout {
  heroVariant: string;
  sectionOrder: StoreSectionKey[];
}

export interface StoreDesign {
  brand: StoreBrand;
  theme: StoreTheme;
  layout: StoreLayout;
}

export interface StoreThemeConfig {
  palette?: Partial<StoreThemePalette>;
  fonts?: Partial<StoreThemeFonts>;
  radiusCard?: string;
  radiusButton?: string;
  shadowSoft?: string;
  texture?: string;
}

export interface StoreLayoutConfig {
  heroVariant?: string;
  sectionOrder?: readonly string[];
}

export interface StoreDesignConfig {
  brand?: Partial<StoreBrand>;
  theme?: StoreThemeConfig;
  layout?: StoreLayoutConfig;
}

export const DEFAULT_SECTION_ORDER: readonly StoreSectionKey[] = [...STORE_SECTION_KEYS];

export const DEFAULT_BRAND: StoreBrand = {
  displayName: null,
  tagline: null,
  logoUrl: null,
  faviconUrl: null,
  ogImageUrl: null,
  locale: "es-AR",
  whatsappDefaultMessage: null,
};

export const DEFAULT_THEME: StoreTheme = {
  palette: {
    background: "#ffffff",
    foreground: "#111827",
    primary: "#111827",
    secondary: "#f3f4f6",
    ink: "#111827",
    accent: "#6b7280",
    onPrimary: "#ffffff",
    surface: "#ffffff",
  },
  fonts: {
    sans: "inter",
    display: "inter",
  },
  radiusCard: "1rem",
  radiusButton: "0.75rem",
  shadowSoft: "0 8px 24px rgb(17 24 39 / 0.08)",
  texture: "none",
};

export const DEFAULT_LAYOUT: StoreLayout = {
  heroVariant: "split-photo",
  sectionOrder: [...DEFAULT_SECTION_ORDER],
};

function isStoreSectionKey(value: string): value is StoreSectionKey {
  return (STORE_SECTION_KEYS as readonly string[]).includes(value);
}

// Drops keys whose value is explicitly undefined so that spreading over defaults never
// erases a default. Null is preserved on purpose: brand fields use null to mean "unset".
function defined<T extends object>(value: T | null | undefined): Partial<T> {
  if (!value) return {};
  return Object.fromEntries(
    Object.entries(value).filter(([, fieldValue]) => fieldValue !== undefined),
  ) as Partial<T>;
}

// Keeps the store's chosen order but drops unknown/duplicate keys. An empty or fully
// invalid order falls back to the default so a store never ends up with no sections.
export function normalizeSectionOrder(
  order: readonly string[] | null | undefined,
): StoreSectionKey[] {
  if (!order || order.length === 0) return [...DEFAULT_SECTION_ORDER];

  const seen = new Set<StoreSectionKey>();
  const result: StoreSectionKey[] = [];
  for (const key of order) {
    if (isStoreSectionKey(key) && !seen.has(key)) {
      seen.add(key);
      result.push(key);
    }
  }

  return result.length > 0 ? result : [...DEFAULT_SECTION_ORDER];
}

export function resolveStoreDesign(config?: StoreDesignConfig | null): StoreDesign {
  const brand = defined(config?.brand);
  const theme = config?.theme ?? {};
  const layout = config?.layout ?? {};

  return {
    brand: {
      displayName: brand.displayName ?? DEFAULT_BRAND.displayName,
      tagline: brand.tagline ?? DEFAULT_BRAND.tagline,
      logoUrl: brand.logoUrl ?? DEFAULT_BRAND.logoUrl,
      faviconUrl: brand.faviconUrl ?? DEFAULT_BRAND.faviconUrl,
      ogImageUrl: brand.ogImageUrl ?? DEFAULT_BRAND.ogImageUrl,
      locale: brand.locale ?? DEFAULT_BRAND.locale,
      whatsappDefaultMessage:
        brand.whatsappDefaultMessage ?? DEFAULT_BRAND.whatsappDefaultMessage,
    },
    theme: {
      palette: { ...DEFAULT_THEME.palette, ...defined(theme.palette) },
      fonts: { ...DEFAULT_THEME.fonts, ...defined(theme.fonts) },
      radiusCard: theme.radiusCard ?? DEFAULT_THEME.radiusCard,
      radiusButton: theme.radiusButton ?? DEFAULT_THEME.radiusButton,
      shadowSoft: theme.shadowSoft ?? DEFAULT_THEME.shadowSoft,
      texture: theme.texture ?? DEFAULT_THEME.texture,
    },
    layout: {
      heroVariant: layout.heroVariant ?? DEFAULT_LAYOUT.heroVariant,
      sectionOrder: normalizeSectionOrder(layout.sectionOrder),
    },
  };
}

// Brand with its display name already resolved to a string. Chrome (Navbar/Footer/admin) needs a
// non-empty label even when the store never configured a logo, so it never renders an empty link.
export interface ResolvedBrand extends Omit<StoreBrand, "displayName"> {
  displayName: string;
}

export const DEFAULT_BRAND_NAME = "Mi tienda";

// Priority: explicit design override -> tenant business name -> neutral template fallback.
export function resolveBrand(
  design: StoreDesign,
  businessName?: string | null,
): ResolvedBrand {
  const displayName =
    design.brand.displayName?.trim() || businessName?.trim() || DEFAULT_BRAND_NAME;
  return { ...design.brand, displayName };
}
