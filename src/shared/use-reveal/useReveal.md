# useReveal / Reveal

Scroll-reveal motion island — the only client JavaScript on the landing page (design D2).
Everything else stays a Server Component.

## Why it exists

Spec (landing-page `Motion`) allows only fade-in and scroll-reveal: fire once when the
element enters the viewport, never hide content permanently, and force content fully
visible under `prefers-reduced-motion`. `Reveal` implements that contract over the CSS
states defined in `globals.css` (`@media (scripting: enabled) .reveal` /
`.reveal.reveal-visible` / reduced-motion override).

## API

| Export | Signature | Notes |
| --- | --- | --- |
| `useReveal<T extends HTMLElement>(opts?)` | `[ref, visible]` | `opts.threshold` (0.15), `opts.rootMargin` ("0px 0px -40px 0px") |
| `Reveal` | `{ as?, className?, children? }` | renders `as` (default `div`) with the reveal classes applied |

## Behavior

- Fires once at 15% visibility with a 40px bottom cutoff, then `unobserve`s.
- Reduced motion: derived `visible` is always `true`, no observer is created
  (`useSyncExternalStore` on the media query — no sync state writes in the effect).
- No `IntersectionObserver` (old browsers): content shows unconditionally.
- Only `opacity` + `transform` transition (compositor-friendly) — never
  `display:none` / `aria-hidden`, so content stays in the accessibility tree.

## Tradeoffs

- SSR paints hidden only when JS is enabled: `globals.css` scopes the `opacity: 0`
  state to `@media (scripting: enabled) .reveal` — a CSS media feature, so there is
  no inline script, no CSP nonce and no hydration mismatch. Reduced-motion users are
  forced visible via the CSS media query; no-JS users never see the hidden state at
  all — content can't stay permanently hidden by a failed reveal.
- `Reveal` uses `createElement` for the polymorphic `as` prop to keep ref typing
  unambiguous across intrinsic elements (React 19 ref-as-prop).

## Usage (Slice 2b sections)

```tsx
<Reveal as="li">...</Reveal>
```