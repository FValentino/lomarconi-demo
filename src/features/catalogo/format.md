# formatPriceFrom

Formats the indicative minimum price of a catalog product per the catalogo spec:
es-AR grouping with a fixed lowercase "desde $" prefix. Products without a known
minimum render "Precio a consultar" — never a misleading "desde".

## Behavior

| `priceFrom` | Output |
| --- | --- |
| `12000` | `desde $12.000` |
| `24000` | `desde $24.000` |
| `undefined` | `Precio a consultar` |
| `0` | `Precio a consultar` (treated as unknown) |

## Why the manual prefix

`Intl.NumberFormat("es-AR", { style: "currency" })` output depends on the ICU/CLDR
version bundled with the runtime: some produce `$12.000`, others `$ 12.000` with a
space or narrow no-break space. Formatting the number with the es-AR group separator
only, then prefixing `desde $` by hand, keeps the render deterministic across builds
and matches the spec's exact `desde $12.000` string.

## Why no decimals

Prices are whole ARS pesos. `maximumFractionDigits: 0` also avoids the currency
decimal artifact (`$12.000,00`), which would read like cents in a catalog.