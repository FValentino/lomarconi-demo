import { DEFAULT_HERO_VARIANT } from "@/features/landing/hero-variants";
import {
  DEFAULT_SECTION_ORDER,
  DEFAULT_THEME,
  type StoreDesignConfig,
  type StoreThemePalette,
} from "@/lib/store-design";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function nullableText(formData: FormData, key: string): string | null {
  return text(formData, key) || null;
}

function paletteValue(formData: FormData, key: keyof StoreThemePalette): string {
  return text(formData, `theme.palette.${key}`) || DEFAULT_THEME.palette[key];
}

function palette(formData: FormData): StoreThemePalette {
  return {
    background: paletteValue(formData, "background"),
    foreground: paletteValue(formData, "foreground"),
    primary: paletteValue(formData, "primary"),
    secondary: paletteValue(formData, "secondary"),
    ink: paletteValue(formData, "ink"),
    accent: paletteValue(formData, "accent"),
    onPrimary: paletteValue(formData, "onPrimary"),
    surface: paletteValue(formData, "surface"),
  };
}

function orderedSections(formData: FormData): string[] {
  const seen = new Set<string>();
  const order: string[] = [];
  for (const value of formData.getAll("layout.sectionOrder")) {
    const key = String(value).trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    order.push(key);
  }
  return order.length > 0 ? order : [...DEFAULT_SECTION_ORDER];
}

export function parseStoreDesignForm(formData: FormData): StoreDesignConfig {
  return {
    brand: {
      displayName: nullableText(formData, "brand.displayName"),
      tagline: nullableText(formData, "brand.tagline"),
      logoUrl: nullableText(formData, "brand.logoUrl"),
      faviconUrl: nullableText(formData, "brand.faviconUrl"),
      ogImageUrl: nullableText(formData, "brand.ogImageUrl"),
      locale: text(formData, "brand.locale") || "es-AR",
      whatsappDefaultMessage: nullableText(formData, "brand.whatsappDefaultMessage"),
    },
    theme: {
      palette: palette(formData),
      fonts: {
        sans: text(formData, "theme.fonts.sans") || DEFAULT_THEME.fonts.sans,
        display: text(formData, "theme.fonts.display") || DEFAULT_THEME.fonts.display,
      },
      radiusCard: text(formData, "theme.radiusCard") || DEFAULT_THEME.radiusCard,
      radiusButton: text(formData, "theme.radiusButton") || DEFAULT_THEME.radiusButton,
      shadowSoft: text(formData, "theme.shadowSoft") || DEFAULT_THEME.shadowSoft,
      texture: text(formData, "theme.texture") || DEFAULT_THEME.texture,
    },
    layout: {
      heroVariant: text(formData, "layout.heroVariant") || DEFAULT_HERO_VARIANT,
      sectionOrder: orderedSections(formData),
    },
  };
}
