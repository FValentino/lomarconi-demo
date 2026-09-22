# WhatsApp CTA helpers

Single source of truth for `wa.me` deep links. Every CTA across landing, catalogo and
future features must go through `buildWaLink` — a hard-coded number or URL fragment in a
component is a bug.

## Number resolution

`waNumber` reads `NEXT_PUBLIC_WHATSAPP_NUMBER` at build time and falls back to a
documented placeholder when unset, so the site renders without error in dev:

| Source | Value used |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` (`.env.local`) | digits-only strip of the value |
| unset (no env file) | `DEFAULT_NUMBER = "5491100000000"` |

Gotchas:

- The value is inlined at build time — changing it requires a rebuild.
- A variable that is set-but-empty (e.g. `NEXT_PUBLIC_WHATSAPP_NUMBER=`) keeps the empty
  string as-is (`??` only falls back on `null`/`undefined`). Leave it unset or populated.

## API

| Export | Signature | Purpose |
| --- | --- | --- |
| `waNumber` | `string` | resolved business number (raw env value or `DEFAULT_NUMBER`; sanitized inside `buildWaLink`) |
| `buildWaLink(message)` | `(string) => string` | `https://wa.me/{digits}?text={encodeURIComponent(message)}` |
| `waMessages` | `{ general, customOrder, product(name) }` | pre-composed Spanish templates |

`buildWaLink` percent-encodes anything in the message, so accented Spanish (tildes,
spaces, punctuation) round-trips intact in the WhatsApp composer.

## Copy

Templates follow the whatsapp-cta spec in Rioplatense Spanish:

- `general` — "¡Hola! Quiero consultar por sus amigurumis."
- `customOrder` — "¡Hola! Quiero encargar un amigurumi personalizado." (no form input)
- `product(name)` — "¡Hola! Quiero consultar por: {name}."

## Rendering contract

Anchors built from these links MUST render with `target="_blank"`,
`rel="noopener noreferrer"`, a descriptive `aria-label`, a visible `focus-visible` state
and native keyboard activation (Enter works on links). That lives in `shared/Button.tsx`
(Slice B).
