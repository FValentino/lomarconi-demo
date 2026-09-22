# Tasks: Landing Page & Catálogo — Abrazo de Oso

## Review Workload Forecast

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain
400-line budget risk: High

| PR | Branch (base develop) | Est. | Risk |
|----|------------------------|------|------|
| 1 foundation | `feat/landing-foundation` | ~400 | Med |
| 2a home-core | `feat/landing-home` | ~420 | Med |
| 2b home-sections | `feat/landing-home-sections` | ~430 | Med |
| 3 catálogo | `feat/landing-catalogo` | ~330 | Low |

Home as one PR ≈ 850 → split. Branches merge to `develop`; rebase children after parents. No tracker.

## Slice A — Foundation (PR 1)

Start `globals.css` → end `.env.example`. Verify: `npm run lint && npx tsc --noEmit && npm run build` + spot-check. Rollback: `git revert <PR1-merge>`.

- [x] A1 [BF-tokens] `globals.css`: `@theme` colors (#C8A58A, #E9D7CF, #FAF7F4, #4A3A33, #D98E8E), radii 16–24px, `--shadow-soft`; `.texture-linen` (gradients + feTurbulence); `.reveal`; `focus-visible` ring; reduced-motion visible; no white-on-primary text.
- [x] A2 [BF-typography] `layout.tsx`: Cormorant Garamond 500/600/700 + Inter (`next/font/google`), `lang="es"`, Spanish metadata.
- [x] A3 [WA-number/builder] `shared/whatsapp.ts` + `.md`: `NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT`, `buildWaLink` (digits, `encodeURIComponent`), general/customOrder/product msgs.
- [x] A4 [WA-number] `.env.example`: document the var.
- [x] A5 Verify A: lint+tsc+build; hexes, `lang="es"`, fonts no shift; commit. *(commit deferred by explicit user override — work left uncommitted on `feat/landing-foundation` for review)*

## Slice B — Home (PRs 2a + 2b)

2a `feat/landing-home`; 2b `feat/landing-home-sections` (rebase on `develop` after 2a). Rollback: `git revert <merge>`.

- [x] B1 [BF-primitives] `shared/Button.tsx`: anchor-or-button, 44px min, 16–24px radius, `#4A3A33` on `#C8A58A` (4.7:1), `focus-visible`.
- [x] B2 [BF-primitives] `shared/Section.tsx`: `<section aria-labelledby>` + SectionHeading.
- [x] B3 [LP-motion] `shared/use-reveal/`: hook (0.15, −40px, once, unobserve) + `Reveal` + `.md`; reduced-motion visible.
- [x] B4 [LP-sections] `features/landing/data/copy.ts`: copy VERBATIM from LP spec — h1 "Amigurumis tejidos a mano que cuentan historias", CTAs "Ver catálogo"/"Consultar por WhatsApp", 4 featured, 3 steps, final "¿Buscás un regalo único?".
- [x] B5 [BF-registry] `data/gallery.ts`, `data/testimonials.ts`, `images.ts` (keys, aspect, es alt; swap = one edit).
- [x] B6 Verify 2a: lint+tsc+build; commit. *(commit deferred by explicit user override — work left uncommitted on `feat/landing-home` for review)*
- [x] B7 [LP-sections] `Hero.tsx` (one h1), `BrandStory.tsx`, `FeaturedProducts.tsx`, `Process.tsx` (3 steps).
- [x] B8 [LP-sections][BF-registry] `Gallery.tsx` (`columns-*` + `break-inside-avoid`), `Testimonials.tsx` (initial avatars), `FinalCta.tsx`.
- [x] B9 [LP-sections] `page.tsx`: 7 sections in order, one h1.
- [x] B10 [LP-responsive/a11y] 320/640/1024 no h-scroll; 44px targets; es alt; tab+`focus-visible`; reduced-motion.
- [x] B11 Verify 2b: lint+tsc+build; walk LP scenarios (order, hero-ctas, reveal, grids, SR, keyboard); commit. *(commit deferred by explicit user override — work left uncommitted on `feat/landing-home-sections` for review)*

## Slice C — Catálogo (PR 3)

Start `features/catalogo/` → end `app/catalogo/page.tsx`. Verify: lint+tsc+build, scenarios. Rollback: `git revert <PR3-merge>`.

- [x] C1 [CAT-route/data][CAT-prices] `products.ts`: `Product` interface (no `any`) + array; `format.ts` es-AR `Intl.NumberFormat` → "desde $12.000"; no price → "Precio a consultar".
- [x] C2 [CAT-route/data][BF-registry] `catalogo/images.ts` registry.
- [x] C3 [CAT-wa] `ProductCard.tsx`: registry alt; "desde $X" or "Precio a consultar"; anchor `aria-label`, `target="_blank"`, `rel="noopener noreferrer"`, focus, Enter.
- [x] C4 [CAT-layout] `ProductGrid.tsx` (1/2/3 cols), `CatalogHero.tsx`, `app/catalogo/page.tsx` metadata "Catálogo".
- [x] C5 Verify C: listing, accents, prices, message, keyboard, grids 320/1024; commit. *(commit deferred by explicit user override — work left uncommitted on `feat/landing-catalogo` for review)*

Legend: BF=brand-foundation, LP=landing-page, CAT=catalogo, WA=whatsapp-cta. ADRs final.