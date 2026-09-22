# Catalog products

Typed, self-contained product dataset for `/catalogo` (catalogo spec D1 — typed local
arrays, no CMS/DB). The catalog page renders `products` directly.

## Adding or removing a product

Edit one entry in the `drafts` array in this module — nothing else changes:

- **With price**: set `priceFrom` (ARS). The card shows `desde $X` via `formatPriceFrom`.
- **No price**: omit `priceFrom`. The card shows `Precio a consultar`.
- **New product needs a photo**: add an asset under `./assets/` plus a `productImages`
  entry in `images.ts` (registry closed union compile-checks the key).

## Why a `ProductDraft` + map

`Product` (design.md contract) carries `image`, `alt`, `aspect` and `whatsappMessage`,
but the registry in `images.ts` is the single source for image metadata (brand-foundation
"Image Registry"). The map resolves the registry entry once, at module load:

- `image` / `alt` / `aspect` — copied from `productImages[imageKey]`. A photo swap is
  one edit in `images.ts`; this module and all components stay untouched.
- `whatsappMessage` — derived as `waMessages.product(name)` so the WhatsApp message
  always names the product and can never drift from its display name.

The registry keys are a closed union (`ProductImageKey`), so a mistyped `imageKey` is a
compile error rather than a runtime `undefined`.

## Copy

Descriptions are Rioplatense Spanish (voseo), matching the brand voice; prices are
whole ARS pesos. Four brand categories: Amigurumis, Sonajeros, Regalos personalizados,
Productos para bebés. Two products intentionally have no `priceFrom` to exercise the
"Precio a consultar" edge case.