# Store design contract

Resolves the per-store design configuration into a fully-defaulted `StoreDesign`:
brand identity, theme tokens and landing layout. It is the presentation counterpart of
`store-sections.ts`: the functional core (catalog, cart, WhatsApp checkout, admin, auth)
is shared across every store; this module owns what *looks* different.

## Why it lives here

Cross-cutting like `current-tenant.ts` and `business-info.ts`: the storefront layout, the
landing page and the admin design editor all need the same resolved shape. It is a pure
module — no `server-only`, React or Next imports — so it can be tested from a plain node
script (`pnpm test:store-design`) and reused on the server and the client.

## Inputs and neutrality

Configuration arrives as an optional, deeply-partial `StoreDesignConfig`, mirroring the
`design_config` jsonb that will be stored per tenant on `business_settings`. Every field is
optional. `resolveStoreDesign(config)` merges it over `DEFAULT_*` and always returns a
complete object.

The defaults are **neutral template defaults**, not any specific store's identity: a clean
grayscale palette, a single `inter` font, `texture: "none"`, `heroVariant: "split-photo"`
and the canonical section order. Real stores get their look from their own `design_config`.
A store with no config must never inherit another store's brand.

A `null` value is preserved on purpose: brand fields (`displayName`, `logoUrl`, `tagline`,
`whatsappDefaultMessage`) use `null` to mean "unset, caller decides the fallback" — usually
falling back to `business_settings.business_name` or a generic label. Only `undefined` is
treated as "keep the default".

## Shapes

- `brand`: display name, tagline, logo, favicon, OG image, locale, default WhatsApp message.
- `theme`: palette (background/foreground/primary/secondary/ink/accent/onPrimary/surface),
  fonts (`sans`/`display` are curated keys resolved by a font registry, not raw CSS), radii,
  soft shadow and texture key.
- `layout`: `heroVariant` key and `sectionOrder` (ordered list of landing sections).

## Section order rules

`normalizeSectionOrder` keeps the store's chosen order, drops unknown and duplicate keys,
and falls back to `DEFAULT_SECTION_ORDER` when the result would be empty. Hero is always
first and lives outside the order; ratings (`puntuaciones`) are a testimonial modifier, not a
section. Section visibility still comes from the legacy `show_*` flags (`store-sections.ts`);
`sectionOrder` decides presentation order for the sections that are visible.

## How it is applied

`store-theme.ts` maps the resolved theme to CSS custom properties (`--background`, `--ink`,
`--store-font-sans`, `--store-radius-card`, `--store-shadow-soft`, ...). The storefront layout sets
them on a wrapper element, so every `bg-background`/`text-ink`/`font-display` descendant re-resolves
against the active tenant while the admin panel keeps the `:root` tokens — no theme leaks across
tenants. `globals.css` consumes each slot with a fallback (`var(--store-font-sans,
var(--font-inter))`), so the admin and any unthemed subtree stay on the neutral defaults.

Fonts are curated keys resolved through a build-time registry (`inter`, `cormorant`); an unknown
key falls back to the sans font. Texture keys map to the existing CSS classes (`none`, `linen`).
Both registries are extended by adding the font/class and a mapping entry. This module only
defines and resolves the contract; it renders nothing on its own.

## Admin editor

`/admin/diseno` (`StoreDesignForm`) edits the same `design_config` through a dedicated
server action (`updateDesignConfigAction`), never through the generic business settings
form. That keeps a "Negocio" save from wiping the design by omission, and gives the design
its own validation path.

- `store-design-form-data.ts` turns the submitted `FormData` into a `StoreDesignConfig`.
  Empty optional fields fall back to the neutral defaults, brand text fields become `null`
  when cleared, and repeated `layout.sectionOrder` inputs preserve the visual order.
- `storeDesignConfigSchema` (backend validation) is the trust boundary. It rejects unsafe
  colors, lengths and shadows, unknown font/texture/hero keys, insecure image URLs and any
  section key outside `STORE_SECTION_KEYS`. `BusinessSettingsService.setDesignConfig`
  parses before persisting, so every caller gets the same guarantees.
- Logo, favicon and OG image use the existing image uploader with the `brand` target
  (`marca/{tenant_id}/{archivo}`). The form can host three uploaders safely because the
  busy context tracks a set of uploader ids instead of a single boolean.
- The section reorder control always shows every key in `STORE_SECTION_KEYS`, even if the
  stored config omitted some. Visibility remains owned by the `show_*` toggles in
  `/admin/inicio`; ordering only decides how the visible sections are presented.
