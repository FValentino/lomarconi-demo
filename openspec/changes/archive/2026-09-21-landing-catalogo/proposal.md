# Proposal: Landing page & catalog — Abrazo de Oso

## Intent

Abrazo de Oso is a handcrafted crochet/amigurumi business with no web presence — the current site is a Next.js scaffold. Goal: a warm, artisan, premium-boutique landing page + catalog in Rioplatense Spanish (voseo) that conveys "someone made this especially for me." Explicitly NOT mass-ecommerce or startup-tech. Purchase closes via WhatsApp, never on-site checkout.

## Scope

### In Scope
- Home with 7 sections: hero, brand story, featured products, creation process (3 steps, artisan iconography), gallery (masonry), testimonials, final CTA
- `/catalogo` page: product cards with indicative prices ("desde $X") + per-product WhatsApp links
- Placeholder artisanal photography behind a centralized image config for easy real-photo swap
- WhatsApp CTAs site-wide with pre-composed Spanish messages (no forms)
- Brand foundation: Tailwind v4 `@theme` tokens (#C8A58A, #E9D7CF, #FAF7F4, #4A3A33, #D98E8E), Cormorant Garamond headings + Inter body, organic radii 16–24px, linen/paper texture, soft fade-in + scroll reveal (no parallax/flashy FX)
- Metadata, `lang="es"`, base SEO

### Out of Scope
- No cart, payments, CMS, forms, auth, blog/SEO strategy, product DB (typed local data), or real photography in v1

## Capabilities

> Contract for sdd-spec. No existing specs in `openspec/specs/` — all capabilities are new.

### New Capabilities
- `brand-foundation`: design tokens, typography, shared UI primitives (buttons, section shell), image registry
- `landing-page`: 7 home sections + approved copy
- `catalogo`: `/catalogo` route, typed product data, indicative prices
- `whatsapp-cta`: `wa.me` deep-link helper with pre-composed messages (custom orders + general CTAs)

### Modified Capabilities
None

## Approach

- Tailwind v4 CSS-first: tokens in `globals.css` `@theme`; fonts via `next/font/google`
- Feature-based: `src/features/landing/` + `src/features/catalogo/` (typed data arrays, no CMS); shared primitives in `src/shared/`
- Single WhatsApp helper + centralized number config; per-feature image registry so a photo swap is one edit
- Mobile-first; data-driven sections to ease future CMS migration

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/app/globals.css` | Modified | `@theme` tokens, textures, motion |
| `src/app/layout.tsx` | Modified | fonts, metadata, `lang="es"` |
| `src/app/page.tsx` | Modified | rebuilt as home sections |
| `src/app/catalogo/page.tsx` | New | catalog route |
| `src/features/landing/` | New | section components + copy data |
| `src/features/catalogo/` | New | product data + product card |
| `src/shared/` | New | buttons, whatsapp helper, image config |
| `public/images/` | New | placeholder photography |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Next.js 16 breaking changes | Med | Read `node_modules/next/dist/docs/` before coding |
| Placeholder photos hurt brand feel | Med | Artisanal-style placeholders; central config for quick swap |
| WhatsApp number unset | Low | Env/config-based with documented default |
| Large change → review overload | High | Force-chained PRs (3 slices: foundation → home → catalog) |
| Files >300 lines | Med | Extract hooks/subcomponents; companion `.md` per repo rules |

## Rollback Plan

Additive-only on `develop`. Per slice: `git revert <slice-commit>`. `/catalogo` is a new route — safe to delete. Global rollback: `git checkout develop -- src/ public/` then remove new files. No DB or migrations involved.

## Dependencies

- Read Next.js 16 docs before implementing (version-sensitive APIs)
- WhatsApp business number (config value — open question)
- Google Fonts network access (Cormorant Garamond, Inter)
- Real photos + testimonial photos: later slice (open question on sourcing)

## Success Criteria

- [ ] 7 home sections + `/catalogo` render mobile-first, no horizontal scroll
- [ ] All CTAs open `wa.me` with pre-filled Spanish messages
- [ ] Prices shown as "desde $X" on catalog cards
- [ ] `npm run lint` and `npx tsc --noEmit` pass
- [ ] Swapping one product photo = single edit in config, verified