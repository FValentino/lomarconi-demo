# WhatsApp CTA

Single source of truth for WhatsApp links. Any component that opens a WhatsApp chat must go through `buildWaLink`; do not hard-code a number or URL fragment in a component.

## Number source (priority)

| Priority | Source | When used |
| --- | --- | --- |
| 1 | `business_settings.whatsapp_number` (via `resolveWaNumber`) | digits-only link built from the stored value |
| 2 | missing / blank / non-digit value | WhatsApp is treated as unconfigured (`null`) |

Rules:

- There is no env override. The admin panel is the only place to change the number.
- Blank counts as absent (`resolveWaNumber` trims and returns `null`).
- `buildWaLink` strips everything except digits. It returns `null` when no valid digits remain, so callers must hide the CTA/link instead of rendering a broken URL.
- Callers rendering server-side must pass the resolved number: `buildWaLink(message, info.whatsappNumber)`.

## Exports (`src/shared/whatsapp.ts`)

| Export | Type | Role |
| --- | --- | --- |
| `resolveWaNumber(storedNumber?)` | `(string \| null \| undefined) => string \| null` | trimmed stored value, else `null` |
| `buildWaLink(message, number?)` | `(string, string \| null \| undefined) => string \| null` | `https://wa.me/{digits}?text={...}` or `null` when unconfigured |
| `waMessages` | object | atelier-specific `general` and `customOrder` messages, plus `product(name)` builder |

`buildWaLink` percent-encodes the message, so accented Spanish (tildes, `ñ`) and spaces are safe.

## Product message

`general` asks about a made-to-measure dress, `customOrder` opens a conversation about a dress, and `product(name)` asks about a specific design using its live catalog name. Because the name comes from the database, a rename in the admin catalog updates the CTA text with no code change.
