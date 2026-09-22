# Design: Landing Page & Catalog — Abrazo de Oso

## Technical Approach

Static, additive Next.js 16 App Router build. Server Components render everything (typed local arrays — no fetch/DB); the only client island is `Reveal`+`useReveal` (IntersectionObserver). Tailwind v4 CSS-first (`@theme` in `globals.css`). Images are static imports in per-feature registries — `next/image` auto-derives width/height/blurDataURL; photo swap = one registry edit. All conversion flows through one `wa.me` helper.

## Architecture Decisions

| # | Decision | Options | Choice & Rationale |
|---|----------|---------|--------------------|
| D1 | Data source | CMS / DB / typed arrays | **Typed local arrays.** Zero infra; sections data-driven so a CMS can slot in later. |
| D2 | Rendering model | All client / hybrid | **Server by default; one client island** (`Reveal`). Only reveal needs the browser. |
| D3 | Image handling | `public/` URLs / static imports | **Static imports in registry.** Next 16 auto-derives width/height/blurDataURL; no manual sizing. Swap = one import edit. |
| D4 | Primary button | White text (2.27:1 ✗) / dark text | **`#4A3A33` on `#C8A58A` = 4.7:1 ✓ AA.** Accent (2.4:1) is decoration-only, never foreground. |
| D5 | WhatsApp number | Hard-coded / env | **`NEXT_PUBLIC_WHATSAPP_NUMBER` + documented default fallback.** |
| D6 | Gallery masonry | JS lib / CSS columns | **`columns-*` + `break-inside-avoid`.** Zero JS, no overflow. |
| D7 | Texture | Assets / CSS | **CSS gradients + inline SVG `feTurbulence` noise data-URI.** No extra requests. |
| D8 | Motion | Parallax/autoplay / reveal | **Fade + translate once** (opacity/transform only, stays in a11y tree); reduced-motion forces fully visible; never `display:none`/`aria-hidden` on content. |

## Data Flow

```
layout.tsx (fonts, lang="es", metadata)
   │
page.tsx ──► features/landing/{Hero,BrandStory,FeaturedProducts,Process,Gallery,Testimonials,FinalCta}
   │             │  └─ data/*.ts + images.ts (typed arrays) ──► shared/{Section,Button,Reveal}
   │             └─ CTAs ──► shared/whatsapp.ts ──► wa.me/{number}?text={encoded}
catalogo/page.tsx ──► features/catalogo/{CatalogHero,ProductGrid→ProductCard}
                           └─ products.ts + images.ts ──► whatsapp.ts
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/app/globals.css` | Modify | `@theme` tokens, `.reveal`, `.texture-linen`, focus ring |
| `src/app/layout.tsx` | Modify | Cormorant Garamond + Inter (`next/font/google`), `lang="es"`, es metadata |
| `src/app/page.tsx` | Modify | Compose 7 sections from `features/landing` |
| `src/app/catalogo/page.tsx` | Create | Route + static metadata "Catálogo" |
| `src/shared/Button.tsx` | Create | Primary/SecondaryButton (anchor-or-button, 44px min, focus-visible) |
| `src/shared/Section.tsx` | Create | Shell (`<section>` + `aria-labelledby` + `SectionHeading`) |
| `src/shared/whatsapp.ts` | Create | Number config, `buildLink`, message templates (+ `.md`) |
| `src/shared/use-reveal/` | Create | `useReveal` hook + `Reveal` component (+ `.md`) |
| `src/features/landing/` | Create | 7 sections + `data/copy.ts`, `data/gallery.ts`, `data/testimonials.ts`, `images.ts` |
| `src/features/catalogo/` | Create | `products.ts`, `images.ts`, `ProductCard.tsx`, `ProductGrid.tsx`, `CatalogHero.tsx` |
| `.env.example` | Create | Documents `NEXT_PUBLIC_WHATSAPP_NUMBER` |

## Interfaces / Contracts

```ts
// src/features/catalogo/products.ts
export interface Product {
  id: string;
  name: string;                    // "Oso Amigurumi"
  description: string;             // UTF-8, voseo copy
  priceFrom?: number;              // ARS; undefined → "Precio a consultar"
  image: StaticImageData;          // from images.ts registry (static import)
  alt: string;
  whatsappMessage: string;         // names the product
}
export const products: Product[] = [...];

// src/shared/whatsapp.ts
const DEFAULT_NUMBER = "5491100000000"; // documented placeholder
export const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_NUMBER;
export const buildWaLink = (message: string) =>
  `https://wa.me/${waNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
export const waMessages = {
  general: "¡Hola! Quiero consultar por sus amigurumis.",
  customOrder: "¡Hola! Quiero encargar un amigurumi personalizado.",
  product: (name: string) => `¡Hola! Quiero consultar por: ${name}.`,
} as const;

// src/shared/use-reveal/useReveal.ts
export function useReveal<T extends HTMLElement>(opts?: {
  threshold?: number;   // 0.15
  rootMargin?: string;  // "0px 0px -40px 0px"
}): [RefObject<T | null>, boolean]; // fires once, unobserve after
```

**Tokens** (`@theme`): colors primary `#C8A58A`, secondary `#E9D7CF`, background `#FAF7F4`, ink `#4A3A33`, accent `#D98E8E`, on-primary `#4A3A33`; `--font-sans` Inter, `--font-display` Cormorant Garamond; `--radius-card .5–1.5rem`; `--shadow-soft 0 8px 24px rgb(74 58 51/.08)`. Cormorant is non-variable → explicit `weight: ["500","600","700"]`.

## Testing Strategy

| Layer | What | Approach |
|-------|------|----------|
| Unit | `buildWaLink` encoding, `formatPriceFrom` (es-AR `Intl.NumberFormat`) | `tsc --noEmit` + manual check (no runner; strict TDD off) |
| Integration | Section order, one `h1`, `/catalogo` grid 1→3 cols, no horizontal scroll | Spec scenarios at 320/640/1024px |
| A11y | Keyboard tab, focus ring, `prefers-reduced-motion`, alt via registry | Tab-only pass + DevTools emulation |
| Build | `npm run lint` + `npx tsc --noEmit` + `npm run build` | Per slice (sdd-verify) |

## Migration / Rollout

No migration. Env var is build-time; number change needs rebuild. 3 chained PR slices on `develop`, each independently verifiable:

1. **foundation** — `globals.css`, `layout.tsx`, `shared/` (Button, Section, whatsapp, use-reveal), `.env.example`
2. **home** — `features/landing/**` (data + 7 sections + images) + `page.tsx`
3. **catalogo** — `features/catalogo/**` + `app/catalogo/page.tsx`

Rollback: additive-only; `git revert <slice-commit>`.

## Open Questions

- None blocking. Real photos: later slice; avatars = initials circles; WhatsApp number: env at deploy.