# Navbar (src/shared/Navbar)

Sticky responsive navigation for the whole site, rendered once in the root
layout so both `/` and `/catalogo` get it. Mostly server-rendered; two tiny
client islands handle the only interactive concerns.

## Why it exists

The site previously had no persistent navigation — users could only move
between home and catalog via in-page CTAs. The navbar adds a single landmark
(`<header>` + one `<nav aria-label="Navegación principal">`) that stays above
scroll content, with a WhatsApp CTA reachable from every viewport.

## Structure

| File | Role | Renders on |
| --- | --- | --- |
| `Navbar.tsx` | Server shell: header, skip link, nav landmark, config-driven logo/wordmark link, desktop link bar + CTA | server |
| `NavLinks.tsx` | `"use client"` island: pathname-aware link list with `aria-current="page"` | desktop bar + mobile panel |
| `MobileMenu.tsx` | `"use client"` island: hamburger toggle + collapsible panel (links + short CTA) | mobile only (`nav-toggle` / `nav-panel`) |
| `wa-cta.tsx` | Composes the shared `Button` (`size="sm"`, primary) around `buildWaLink(waMessages.general)`, keeps the WhatsApp glyph | desktop + mobile panel |
| `nav-items.ts` | Link config: route links vs. same-page section anchors | shared |

The brand is a styled link to `/`, never a heading — each page keeps its single
`h1` in content. It receives a resolved `brand` (from `design_config.brand`, see
`store-design.ts`) and renders the configured logo when `logoUrl` is set, or the
`displayName` wordmark otherwise; the link always carries `aria-label={displayName}`
so a logo-only header never loses its accessible name. The image is `priority` so
it paints with the above-the-fold header, and remote (R2) URLs pass `unoptimized`
to match `next.config.ts`. The skip link ("Saltar al contenido") targets
`#contenido`, the `id` now carried by both pages' `<main>`.

## Props / state

- `Navbar`: `{ brand: ResolvedBrand }` — `displayName` is already resolved to a
  non-empty string; `logoUrl` is optional (null falls back to the wordmark).
- `NavLinks`: `{ layout: "bar" | "panel"; onNavigate?: () => void }` — `bar` is
  the horizontal desktop list (hidden below `md`), `panel` stacks in the mobile
  menu and calls `onNavigate` on link click so the menu can close itself.
  `NavItem.mobileOnly` keeps marked links, such as "Inicio", out of the desktop
  bar while preserving them in the mobile panel.
- `WaCtaLink`: `{ className?; label?: "full" | "short" }` — "full" renders
  "Consultar por WhatsApp" (desktop), "short" renders "WhatsApp" (panel). Both
  carry `aria-label="Consultar por WhatsApp"` per the whatsapp.md contract.
- `MobileMenu`: internal `useState(open)` only. `aria-expanded`, `aria-controls`
  and the `is-open` class derive from it; Escape closes and returns focus to the
  toggle. No body-scroll lock — the panel is an in-flow row (via `flex-wrap` +
  `w-full`), so the header grows instead of overlaying content.

## Behavior

Mobile menu visibility is gated in `globals.css` behind the same `scripting`
media feature used by `.reveal` (`@media (scripting: enabled)` — resolved by the
browser before paint, with no inline script and no CSP nonce):

- **No JS**: `.nav-toggle` hidden, `.nav-panel` is a plain block → the full
  link list + CTA are always reachable. Nothing can be permanently hidden.
- **JS**: toggle appears, panel collapses; clicking toggles `is-open`. Initial
  state (closed) is identical on server and client, so there is no hydration
  mismatch and no flash of the open menu (the `scripting` feature is resolved
  before paint).
- **Desktop (≥ md / 48rem)**: the panel is hidden outright at md regardless of
  JS — a plain `.nav-panel { display: none }` (the `scripting`-gated rules alone
  would leave it visible when JS is off), and the toggle is force-hidden too. The
  inline `md:flex` bar is the only navigation. Deliberately one breakpoint so
  the bar never wraps awkwardly between 640–768px.

Reduced motion: the nav has no transitions except color changes on hover/current
(non-movement), so `prefers-reduced-motion` needs no special handling — there is
no animation to suppress.

## Tradeoffs

- **CSS-gated panel over `<details>`**: the site already establishes the
  `scripting` no-JS contract for reveal; reusing it keeps one mental model and
  lets React own the disclosure state cleanly. A `<details>` element would need
  awkward `list-style` removal and gives no programmatic close-on-navigate.
- **CTA composes the shared `Button` (`size="sm"`, primary)**: primary tokens,
  touch-target sizing and the external-link `target`/`rel` come from one source
  instead of a nav-only duplicate. `sm` exists precisely so nav-scale CTAs
  don't fight `Button`'s `md` sizing — and the font size rides the size variant,
  since conflicting utilities (e.g. `text-sm` vs `text-base`) resolve by
  stylesheet order, not className order.
- **Section anchors are absolute (`/#...`)**: "Historia" and "Proceso" point at
  the landing h2 ids (`brand-story-heading`, `process-heading`). Absolute hrefs
  work from `/catalogo` too (Next + native hash scroll), and `scroll-padding-top`
  on `html` keeps targets clear of the sticky bar. They never receive
  `aria-current` — only the route links (Inicio/Catálogo) can be "current page".
- **2 client islands, not 1**: `aria-current` requires `usePathname`, which only
  exists in a client component, so the desktop list is an island separate from
  the toggle. Both stay tiny and hook-free (aside from the Escape listener).
