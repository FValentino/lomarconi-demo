export const HERO_VARIANTS = ["split-photo", "centered", "minimal"] as const;

export type HeroVariant = (typeof HERO_VARIANTS)[number];

export const DEFAULT_HERO_VARIANT: HeroVariant = "split-photo";

/** Unknown or empty config values fall back to the default variant. */
export function resolveHeroVariant(value: string): HeroVariant {
  const normalized = value.trim().toLowerCase();
  return (HERO_VARIANTS as readonly string[]).includes(normalized)
    ? (normalized as HeroVariant)
    : DEFAULT_HERO_VARIANT;
}
