# Public business info

Server-side reader for the storefront layout. It resolves a `PublicBusinessInfo` from `business_settings` for the current tenant and falls back to neutral defaults when the database is unreachable or a store is not configured.

## Contract

| Field | Source | Fallback |
| --- | --- | --- |
| `businessName` | `business_settings.business_name` | `Mi tienda` |
| `brand` | `design_config` + business name | resolved default brand |
| `design` | `design_config` | default store design |
| `whatsappNumber` | `business_settings.whatsapp_number` | `null` (WhatsApp optional) |
| `socialLinks` | `instagram_url`, `facebook_url` | empty list |
| `businessHours` | `business_settings.business_hours` | `null` |
| `address` | `business_settings.address` | `null` |
| `sections` | `design_config` section visibility | default visible sections |

## Notes

- The module is server-only and cached per request with `React.cache`.
- `whatsappNumber` is nullable by design. UI must hide WhatsApp CTAs when no valid number exists.
- `getPublicBusinessInfo()` keeps existing storefront behavior for configured stores while avoiding fake placeholders for unconfigured stores.
