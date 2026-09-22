# Verification Report — landing-catalogo

**Change**: landing-catalogo
**Version**: specs v1 (brand-foundation, landing-page, catalogo, whatsapp-cta)
**Mode**: Standard (strict TDD off — `openspec/config.yaml`; no test runner)
**Date**: 2026-09-21

## Re-verify Status (remediation pass)

Previous verdict (earlier today): **PASS WITH WARNINGS** — 2 WARNINGs open:

- **WARNING 1 — secondary-text contrast below AA** → **CLOSED**. All four named surfaces bumped `text-ink/50|60|70` → `text-ink/80` (Section eyebrow `Section.tsx:23`, CatalogHero eyebrow `CatalogHero.tsx:7`, Process step numbers `Process.tsx:77`, ProductCard price `ProductCard.tsx:34`). Grep across `src/` and rendered HTML: zero remaining `text-ink/50|60|70`. Computed ratios (WCAG relative luminance): 5.67:1 on page bg, 5.38:1 on `bg-secondary/30` card bg, 5.33:1 on the custom-order `bg-primary/15` band — all ≥ 4.5:1 for small text. Spec-mandated surfaces unchanged (body 10.12:1, primary button 4.73:1, accent never text foreground).
- **WARNING 2 — custom-order scenario PARTIAL** → **CLOSED**. New `src/features/catalogo/CustomOrderCta.tsx` (38 lines, < 300) renders a live CTA on `/catalogo` (`src/app/catalogo/page.tsx:19`). Runtime anchor evidence: `href="https://wa.me/5491100000000?text=%C2%A1Hola!%20Quiero%20encargar%20un%20amigurumi%20personalizado."`, `aria-label="Consultar por WhatsApp para encargar un diseño personalizado"`, `target="_blank"`, `rel="noopener noreferrer"`, plain anchor (no form). Decode round-trip → `¡Hola! Quiero encargar un amigurumi personalizado.` — exact spec example. `PrimaryButton` auto-adds target/rel for external `https:` hrefs (`Button.tsx:36-44`); message comes from `waMessages.customOrder` (`whatsapp.ts:12`).

No other source files changed outside the remediation set (git: 5 modified + 1 new file, uncommitted on `develop`). Home page untouched.

## Completeness

| Metric | Value |
|--------|-------|
| Tasks total | 21 |
| Tasks complete | 21 |
| Tasks incomplete | 0 |

Every task (A1–A5, B1–B11, C1–C5) maps to a concrete, source-verified artifact; see Task Traceability.

## Build & Tests Execution

**Build**: ✅ Passed (re-run on remediation set)
```text
$ npm run lint            → clean (exit 0)
$ npx tsc --noEmit        → exit 0
$ npm run build           → exit 0; Next.js 16.3.5 (Turbopack)
  Route (app)
  ┌ ○ /
  ├ ○ /_not-found
  └ ○ /catalogo
  ○ (Static) prerendered as static content
```

**Runtime (production server, `npm run start` on port 3100)**:
```text
GET /          → 200
GET /catalogo  → 200
```

**Tests**: ➖ None — no test runner configured (config.yaml: `strict_tdd: false`, `runner: none`). Verification = lint + tsc + build + manual scenario walks, per project config. No browser tooling (playwright/puppeteer/chromium) available in this environment; viewport/keyboard/reduced-motion scenarios rely on markup reasoning plus the apply phase's recorded manual walks.

**Coverage**: ➖ Not available (no runner, threshold 0).

## Spec Compliance Matrix

### brand-foundation

| Requirement | Scenario | Evidence | Result |
|-------------|----------|----------|--------|
| Design Tokens | Token resolution | `globals.css` `:root` + `@theme inline` hexes match spec exactly; `--radius-card` 1.5rem (24px), `--radius-button` 1rem (16px) — within 16–24px; `--shadow-soft` present; computed: compiled CSS + rendered utility classes | ✅ COMPLIANT |
| Design Tokens | Body contrast | `#4A3A33` on `#FAF7F4` computed = **10.12:1** (≥4.5) | ✅ COMPLIANT |
| Design Tokens | Low-contrast surfaces | Primary button `#4A3A33` on `#C8A58A` = **4.73:1** (≥4.5); white-on-primary (2.28:1) NOT used — `Button.tsx` uses `text-on-primary`; accent `#D98E8E` never text foreground (only `bg-accent/15` decoration with ink icons) | ✅ COMPLIANT |
| Typography & Lang | Root layout | `<html lang="es">` (runtime); Cormorant Garamond + Inter via `next/font/google`, self-hosted; `.font-display`/`.font-sans` utilities in built CSS | ✅ COMPLIANT |
| Typography & Lang | Family application | Heading elements use `font-display`, body uses `font-sans` | ✅ COMPLIANT |
| Shared Primitives | Link vs button | `Button.tsx` renders `<a>` when `href` present — hero CTAs, FinalCta, ProductCard, CustomOrderCta all anchors in rendered HTML | ✅ COMPLIANT |
| Shared Primitives | Keyboard focus | Global `:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px }` in `globals.css`; primitives are native anchors/buttons (Enter works) | ✅ COMPLIANT |
| Image Registry | Photo swap | Assets imported ONLY in `images.ts` registries (grep-verified, both features); components consume registry objects (src/alt/aspect); swap = one registry edit | ✅ COMPLIANT |
| Image Registry | Alt text | Every image consumes registry `alt`; runtime: 10/10 catalog imgs, 10/10 landing imgs | ✅ COMPLIANT |

### landing-page

| Requirement | Scenario | Evidence | Result |
|-------------|----------|----------|--------|
| Home Sections | Section order | Runtime: 7 `aria-labelledby` section ids in spec order (hero → brand-story → featured → process → gallery → testimonials → final-cta) | ✅ COMPLIANT |
| Home Sections | Hero heading & CTAs | Exactly **one** `h1` (runtime count = 1; h1 = "Amigurumis tejidos a mano que cuentan historias"); "Ver catálogo" → `/catalogo`; "Consultar por WhatsApp" → wa.me general message; final "¿Buscás un regalo único?" + CTA present | ✅ COMPLIANT |
| Home Sections | Verbatim copy | All 12 spec strings found byte-exact in rendered HTML (incl. tildes: buscás, catálogo, únicas, confecciona, envía) | ✅ COMPLIANT |
| Motion | Reduced motion | `globals.css` `@media (prefers-reduced-motion: reduce)` forces `opacity:1 / transform:none / transition:none`; `useReveal` returns `visible=true` under reduced motion | ✅ COMPLIANT |
| Motion | Scroll reveal | `useReveal`: IntersectionObserver threshold 0.15, rootMargin `0px 0px -40px 0px`, `unobserve` after first fire (once); hidden state gated behind `.js` on `<html>` → no-JS fully visible; content never permanently hidden | ✅ COMPLIANT |
| Responsive | Mobile viewport | Markup reasoning + apply-phase manual walk at 320/640: base single-column grids, `w-full` images, no fixed widths, `max-w-6xl` — no horizontal scroll; gallery `columns-1` mobile | ✅ COMPLIANT |
| Responsive | Desktop viewport | `lg:grid-cols-4` (featured), `md:grid-cols-3` (testimonials/process), `lg:columns-4` masonry with `break-inside-avoid`; no overflow patterns | ✅ COMPLIANT |
| Accessibility | Screen reader | `<main>` landmark (runtime); 7 sections `aria-labelledby`; h1→h2→h3 hierarchy; alt text via registry; meaningful link text | ✅ COMPLIANT |
| Accessibility | Keyboard navigation | Native anchors/buttons + global `:focus-visible`; 44px min targets (`min-h-11` on Button; whole-card anchors) | ✅ COMPLIANT |

### catalogo

| Requirement | Scenario | Evidence | Result |
|-------------|----------|----------|--------|
| Route & Typed Data | Listing renders | `Product` interface (id, name, description, priceFrom?, image, alt, aspect, whatsappMessage) — no `any` (grep-verified); 10 products render as cards (runtime: 10 anchors, 10 images) | ✅ COMPLIANT |
| Route & Typed Data | Accented copy | "Móvil de Cuna", "Para Bebés", "siestas", "hermanitos" render UTF-8 without artifacts | ✅ COMPLIANT |
| Indicative Prices | Price present | `Intl.NumberFormat("es-AR")` + deterministic manual "desde $" prefix → runtime "desde $12.000", $15.000, $24.000, $26.000, $28.000, $32.000, $36.000, $42.000 (8 with price) | ✅ COMPLIANT |
| Indicative Prices | Price absent | 2 products without price (sonajero-ovejita, amigurumi-personalizado) show "Precio a consultar"; no misleading "desde" | ✅ COMPLIANT |
| Per-Product CTA | Message composition | 10 wa.me links, `encodeURIComponent` encoded, message names the product; decode round-trip preserves accents (Bebés → `Beb%C3%A9s`) | ✅ COMPLIANT |
| Per-Product CTA | Keyboard activation | Whole-card native anchor → Enter opens link, matching pointer (apply-phase recorded walk) | ✅ COMPLIANT |
| Card Layout | Mobile grid | `grid-cols-1` base (runtime class present) | ✅ COMPLIANT |
| Card Layout | Desktop grid | `lg:grid-cols-3` (runtime class present) | ✅ COMPLIANT |
| — (spec: accessible anchor) | anchor attrs | Runtime: `aria-label="Consultar por WhatsApp: {name}"` ×10, `aria-describedby` ×10, `target="_blank"` ×10, `rel="noopener noreferrer"` ×10, visible focus via global ring | ✅ COMPLIANT |

### whatsapp-cta

| Requirement | Scenario | Evidence | Result |
|-------------|----------|----------|--------|
| Centralized Number | Number configured | `NEXT_PUBLIC_WHATSAPP_NUMBER` env-backed, documented in `.env.example` (tracked); no hardcoded wa.me/number outside `src/shared/whatsapp.ts` (grep-verified) | ✅ COMPLIANT |
| Centralized Number | Number unset | Default `5491100000000` placeholder used at runtime (no env set) without error | ✅ COMPLIANT |
| Deep-Link Builder | Encoding | `replace(/\D/g,"")` + `encodeURIComponent`; runtime: "¡Hola!" → `%C2%A1Hola!`, accents preserved in decoded message | ✅ COMPLIANT |
| Deep-Link Builder | Per-product message | `waMessages.product(name)` → 10 links naming the product | ✅ COMPLIANT |
| Deep-Link Builder | Custom order | **CLOSED (was PARTIAL)** — live CTA `src/features/catalogo/CustomOrderCta.tsx` on `/catalogo` renders `<a href="https://wa.me/…?text=%C2%A1Hola!%20Quiero%20encargar%20un%20amigurumi%20personalizado.">` via `buildWaLink(waMessages.customOrder)`; decode round-trip = exact spec message; plain anchor, no form | ✅ COMPLIANT |
| Accessible Rendering | Anchor attributes | `rel="noopener noreferrer"` + descriptive `aria-label` present on all CTAs (runtime ×10 cards + customOrder + hero/final) | ✅ COMPLIANT |
| Accessible Rendering | Keyboard open | Native anchors; Enter opens new tab matching pointer (apply-phase recorded walk) | ✅ COMPLIANT |

**Compliance summary**: **26/26 scenarios compliant** (previously 25/26 + 1 PARTIAL — custom-order now COMPLIANT; nothing regressed).

## Task Traceability (21/21)

| Task | Artifact | Verified |
|------|----------|----------|
| A1 | `src/app/globals.css` — tokens, radii, shadow-soft, texture-linen, .reveal, focus-visible, reduced-motion | ✅ |
| A2 | `src/app/layout.tsx` — fonts, lang="es", es metadata, JS-gate script | ✅ |
| A3 | `src/shared/whatsapp.ts` + `whatsapp.md` | ✅ |
| A4 | `.env.example` | ✅ |
| A5 | Verify A — lint/tsc/build green (re-confirmed here) | ✅ |
| B1 | `src/shared/Button.tsx` | ✅ |
| B2 | `src/shared/Section.tsx` | ✅ |
| B3 | `src/shared/use-reveal/` (hook + Reveal + index + useReveal.md) | ✅ |
| B4 | `src/features/landing/data/copy.ts` | ✅ |
| B5 | `data/gallery.ts`, `data/testimonials.ts`, `images.ts` | ✅ |
| B6 | Verify 2a | ✅ |
| B7 | Hero, BrandStory, FeaturedProducts, Process | ✅ |
| B8 | Gallery, Testimonials, FinalCta | ✅ |
| B9 | `src/app/page.tsx` — 7 sections, main landmark | ✅ |
| B10 | Responsive/a11y walk 320/640/1024 | ✅ (recorded) |
| B11 | Verify 2b | ✅ |
| C1 | `products.ts` + `format.ts` (+ .md each) | ✅ |
| C2 | `catalogo/images.ts` registry | ✅ |
| C3 | `ProductCard.tsx` | ✅ |
| C4 | `ProductGrid.tsx`, `CatalogHero.tsx`, `app/catalogo/page.tsx` | ✅ |
| C5 | Verify C — re-confirmed here (build + runtime curl + content checks) | ✅ |

Remediation (uncommitted on `develop`, outside the original task list): `CustomOrderCta.tsx` (new, CTA wiring) + `text-ink/80` bumps in `Section.tsx`, `CatalogHero.tsx`, `Process.tsx`, `ProductCard.tsx`, `catalogo/page.tsx`.

## Correctness (Static Evidence)

| Requirement | Status | Notes |
|------------|--------|-------|
| No `any` in product model / src | ✅ Implemented | grep-verified; explicit interfaces everywhere |
| One-edit image swap | ✅ Implemented | assets imported only in registries; closed key unions give compile-time safety |
| Custom-order template | ✅ Implemented | **CLOSED** — live CTA on /catalogo using `waMessages.customOrder` |
| Secondary-text contrast | ✅ Implemented | **CLOSED** — all four surfaces at `text-ink/80` (5.33–5.67:1); zero `text-ink/50|60|70` in src and rendered HTML |
| es-AR price determinism | ✅ Implemented | manual prefix + `maximumFractionDigits: 0` avoids ICU currency-format variance |
| Prod-page metadata | ✅ Implemented | title "Catálogo" → "Catálogo — Abrazo de Oso" (runtime) |

## Coherence (Design)

| Decision | Followed? | Notes |
|----------|-----------|-------|
| D1 Typed local arrays | ✅ Yes | `products.ts`, `copy.ts`, registry modules |
| D2 Server first, one client island | ✅ Yes | only `use-reveal` has "use client"; `CustomOrderCta` is an RSC composing `Reveal` + `PrimaryButton` |
| D3 Static imports in registry | ✅ Yes | per-feature registries, next/image auto-dimensions |
| D4 Dark-on-primary button | ✅ Yes | `text-on-primary` = `#4A3A33` (4.73:1); customOrder CTA uses the same PrimaryButton |
| D5 Env number + default | ✅ Yes | `NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5491100000000"` |
| D6 CSS-columns masonry | ✅ Yes | `columns-*` + `break-inside-avoid`, zero JS |
| D7 CSS/SVG texture | ✅ Yes | `.texture-linen` gradients + feTurbulence data-URI |
| D8 Fade+translate once, reduced-motion visible | ✅ Yes | unobserve-once, never hidden permanently |
| Deviations | ✅ Additive, non-breaking | `Product.aspect` + derived `whatsappMessage` (documented in apply-progress); `CustomOrderCta` is an additive element within D2/D4 — no decision contradicted, no spec broken |

## Issues Found

**CRITICAL**: None.

**WARNING**:
1. ~~Secondary-text contrast below WCAG AA~~ → **CLOSED** (remediation — all surfaces now ≥ 5.33:1, verified computed + rendered).
2. ~~custom-order scenario PARTIAL~~ → **CLOSED** (remediation — live CTA verified at runtime).

**SUGGESTION**:
1. No automated runtime evidence for viewport/keyboard/reduced-motion — config.yaml sanctions manual walks (done and recorded), so this is non-blocking; a headless browser (Playwright) would make the walks repeatable. Consider it with the future Vitest/Testing Library adoption to flip `strict_tdd`.
2. `openspec/` is untracked in git (pre-existing) — pending user decision; archive artifacts won't be versioned until resolved.
3. Design-deviation notes (`aspect` field, derived `whatsappMessage`) — documented in apply-progress, additive, non-breaking; kept for completeness.
4. The "Amigurumi a Pedido" card intentionally keeps the per-product message template; custom-order traffic is funneled through the new dedicated CTA. Both spec requirements satisfied; if a single custom-order link per card is preferred later, swap `waMessages.product` → `waMessages.customOrder` for that product only.

## Verdict

**PASS**

Remediation re-verify: both prior WARNINGs CLOSED with runtime evidence, 26/26 spec scenarios compliant, no regressions (home untouched, catalog h1/main integrity intact), all build gates green (lint, tsc, build), 21/21 tasks complete, design coherent. `sdd-archive` is safe to proceed.