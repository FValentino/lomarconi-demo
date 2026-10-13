# WhatsApp CTA helpers

Single source of truth for `wa.me` deep links. Every CTA across landing, catalogo and
future features must go through `buildWaLink` — a hard-coded number or URL fragment in a
component is a bug.

## Number resolution

`business_settings.whatsapp_number` is the source of truth. There is no env override — the admin
panel is the only way to change it, so a number configured there can never drift from the one the
storefront shows. The placeholder only keeps the CTA alive when the stored value is missing:

| Order | Source | Value used |
| --- | --- | --- |
| 1 | `business_settings.whatsapp_number` (via `resolveWaNumber`) | digits-only strip of the stored value |
| 2 | unset, blank or unreachable database | `DEFAULT_NUMBER = "5491100000000"` |

Gotchas:

- The stored value is read per request, so an admin edit needs no rebuild.
- Blank counts as absent (`resolveWaNumber` trims and falls through), so clearing the field in
  the admin panel degrades to the placeholder instead of producing a `wa.me` link with no number.
- Callers that pass no explicit number get the placeholder. Server components that have the
  stored value available must pass it: `buildWaLink(message, number)`, or
  `buildWaLink(message, info.whatsappNumber)` from `getPublicBusinessInfo()`.

## API

| Export | Signature | Purpose |
| --- | --- | --- |
| `waNumber` | `string` | `DEFAULT_NUMBER`; the default when no number is passed (sanitized inside `buildWaLink`) |
| `resolveWaNumber(storedNumber?)` | `(string \| null \| undefined) => string` | stored value, else `waNumber` |
| `buildWaLink(message, number?)` | `(string, string?) => string` | `https://wa.me/{digits}?text={encodeURIComponent(message)}` |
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
