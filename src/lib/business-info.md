# Public business info

Resolves the storefront-wide configuration the owner edits in the admin panel
(`business_settings`): WhatsApp number, social links, opening hours and address.

## Why it lives here

Cross-cutting like `current-tenant.ts`: the landing, the catalog and the cart all need the same
values, and none of them should own the resolution rules. Every fallback chain in the storefront
is defined in this one file, so "where does this value come from" always has one answer.

## Fallback order

| Field | 1st | 2nd |
| --- | --- | --- |
| `whatsappNumber` | `business_settings.whatsapp_number` | `DEFAULT_NUMBER` placeholder |
| `socialLinks[].href` | `instagram_url` / `facebook_url` | Instagram only: `https://www.instagram.com/` |
| `businessHours` / `address` | stored value | `null`, so the caller hides the UI |

The admin panel is the only override — there is no env var. A number configured there can never
drift from the one the storefront shows. The hardcoded defaults exist only to keep the WhatsApp
CTA alive: `getPublicProducts` already degrades to `fallbackProducts` on a database outage, and a
blank CTA band during an incident is worse than a stale number.

Blank counts as absent at every step. A cleared admin field and an empty string fall through
instead of producing `wa.me` links without a number or `href=""` anchors.

## Query shape

- `React.cache` scopes the memo to one request, so the layout and the page share a single read.
  The function takes **no arguments on purpose** — a keyed signature would miss the cache because
  each caller holds a different tenant id, and the tenant is resolved internally through the
  already-cached `lookupCurrentTenant`.
- `await connection()` and `import "server-only"` keep the read request-time, matching
  `public-content.ts` and `public-catalog.ts`.
- Failures return `fallback` and log, never throw: an unreachable database must not take the
  storefront down.