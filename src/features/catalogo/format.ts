// es-AR uses "." as the thousands separator: 12000 -> "12.000", 24000 -> "24.000".
// The "$" prefix is applied manually (not via currency style) so the output
// is deterministic across ICU versions — currency style may insert a space or
// narrow no-break space between symbol and amount depending on the bundled CLDR.
const esArFormatter = new Intl.NumberFormat("es-AR", {
  maximumFractionDigits: 0,
});

export const formatPrice = (price: number): string => `$${esArFormatter.format(price)}`;

export const formatPriceFrom = (price?: number): string =>
  price && price > 0
    ? `desde ${formatPrice(price)}`
    : "Precio a consultar";