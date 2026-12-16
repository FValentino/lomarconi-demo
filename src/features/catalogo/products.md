# Catalog product contract

Shared product shape and display helpers for the public catalog.

## Responsibilities

- `Product` is the boundary the storefront renders. It is already tenant-scoped and mapped from
  persistence; components never receive ORM entities.
- `isProductOutOfStock` centralizes the availability rule (`stock <= 0`).
- `getProductAvailabilityText` turns the internal availability values into the visible label.

## Where the data comes from

Product rows live in PostgreSQL and are exposed through `public-catalog.ts`. The static demo
catalog was removed so a new tenant never renders another store's products or photos.

When a tenant product has no image, `public-catalog.ts` uses `/placeholder-image.svg`. The old
per-slug image fallback is intentionally gone: it leaked the original store's assets into every
tenant.

## Product shape notes

- `availability` is an order mode (`"a-confirmar" | "por-encargo"`), not an availability flag.
  The configured count is separate so the UI can show "Agenda completa" and the SEO layer can
  emit `OutOfStock`.
- `image` accepts a remote URL or a `StaticImageData`. Remote URLs are rendered with `unoptimized`
  because they already come from the storage/CDN pipeline.
- `whatsappMessage` is built where the product is mapped, so the message always names the same
  product shown in the UI.

## Related files

- `src/features/catalogo/public-catalog.ts` — DB read, tenant scoping and placeholder mapping.
- `src/backend/services/product.service.ts` — product CRUD and validation.
- `scripts/test-security-inputs.ts` — image URL validation coverage.
