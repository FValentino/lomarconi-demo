# PanelNavigation (src/features/admin/PanelNavigation)

Admin shell navigation: a vertical sidebar that is vertical at every viewport.
Full height and always visible from `lg` up; behind a burger button below it.
Replaces the old horizontal `<header>` bar, whose links scrolled sideways
(`overflow-x-auto`) and never showed where you were.

## Structure

`PanelNavigation.tsx` is one `"use client"` file (the toggle state and
`usePathname` both require it). It renders two things:

| Element | Viewport | Role |
| --- | --- | --- |
| sticky top bar | `< lg` | burger (right) + wordmark (left); keeps navigation one thumb-reach away on scroll |
| `<aside>` drawer | `< lg`: off-canvas; `>= lg`: static panel | brand, `<nav aria-label="Administración">`, admin name, logout form |

The shell (`min-h-screen` + `lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]`) lives
in `src/app/admin/(panel)/layout.tsx`; the sidebar fills its grid track, so the
track width is declared once and not repeated in this file.

`contents lg:flex lg:h-screen lg:flex-col` on the wrapper is the load-bearing
trick: below `lg` the wrapper generates no box, so its two children join the
layout's block flow — that is what gives the top bar a tall containing block to
stick inside (a wrapper div sized to the bar itself would make `sticky` a
no-op). From `lg` it becomes the flex column that fills the grid track.

## Props / state

- `name: string | null` — admin name/email, rendered in the drawer footer
  (previously `hidden md:inline` next to the logout button).
- `open: boolean` — disclosure state. Owns `aria-expanded` and the transform.
- `mobile: boolean | null` — `matchMedia("(min-width: 64rem)")` mirrored into
  state. `null` until the first client effect runs, and only then can `inert` be
  decided.

## Behavior

- **Active section**: exact `pathname === href` plus `aria-current="page"` and an
  accent left rail (`border-accent bg-secondary/50`), mirroring `NavLinks`.
  Exact equality is what keeps `/admin` from swallowing `/admin/productos` —
  `startsWith` would light up "Resumen" on every section.
- **Closed drawer is inert** (`inert={mobile && !open ? true : undefined}`), so
  the off-canvas links are out of the tab order and out of the accessibility
  tree. A translate alone would leave a focusable nav parked off-screen. The
  server renders no `inert`: `mobile` is `null` during SSR, so the panel is
  never hidden from assistive tech unless the client proved it is mobile —
  the same "nothing can stay permanently hidden" contract as the
  `scripting`-gated navbar.
- **Escape** closes and returns focus to the burger (`PanelNavigation.tsx:92`).
- **The burger is the only close control.** It sits top-right and swaps to an X
  while open, so the tap target never moves and there is exactly one thing to
  reach for. Escape and the links are secondary exits. An earlier revision used a
  `fixed inset-0` backdrop *and* a close button inside the drawer; once the
  burger moved right and the backdrop was dropped, both the backdrop and the
  in-drawer X were redundant and two X icons showed at once.
- **Navigation closes the drawer** via `onClick={onNavigate}` on every link —
  the same `onNavigate` contract `NavLinks` uses for the mobile menu panel.
  Tapping the *current* section also closes it, which a pathname effect would
  not do.
- **Transition is transform-only** and opt-out under `prefers-reduced-motion`
  (`motion-reduce:transition-none`).
- **No body-scroll lock and no backdrop**, matching `MobileMenu`: the drawer
  overlays the page and the burger/Escape/link-tap are the exits. The trade is
  that content to the right of the drawer stays visible and tappable, which is
  acceptable because that region is inert chrome, not another control surface.

## Tradeoffs

- **One breakpoint (`lg`)**: the desktop panel starts at `64rem` (1024px),
  narrower than the storefront navbar's `md`. A persistent sidebar below 1024px
  would leave a ~280px column next to a two-card admin table, so the drawer wins
  there; the counters (`sm:grid-cols-3`) and the `max-w-7xl` `AdminPanel` both
  assume the wider column.
- **Mobile top bar duplicates the wordmark**: with the drawer closed there is
  no branding on screen, and the bar has to say what app you are in.
- **No focus move on open**: focus stays on the burger. Tab order is burger →
  drawer links → logout. Matches `MobileMenu`, which also only restores focus on
  close.
- **No dismiss backdrop**: the drawer is dismissible by burger, Escape and
  link-tap only. Tapping the page to the right of the drawer does not close it,
  which is a real departure from `MobileMenu`.