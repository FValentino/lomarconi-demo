import type { Product } from "@/features/catalogo/products";
import { formatPrice, formatPriceFrom } from "@/features/catalogo/format";

export function DiscountedPrice({ product, className = "", align = "right" }: {
  product: Product;
  className?: string;
  align?: "left" | "right";
}) {
  if (!product.originalPrice || !product.priceFrom || !product.discountPercent) {
    return <p className={className}>{formatPriceFrom(product.priceFrom)}</p>;
  }

  return (
    <div className={`flex flex-col ${align === "left" ? "items-start" : "items-end"} ${className}`}>
      <strong className="text-base font-semibold text-ink">{formatPrice(product.priceFrom)}</strong>
      <span className="text-xs font-medium text-ink/55 line-through">{formatPrice(product.originalPrice)}</span>
      <span className="sr-only">Descuento del {product.discountPercent}% aplicado</span>
    </div>
  );
}

export function DiscountFlag({ percent }: { percent?: number }) {
  if (!percent) return null;
  return (
    <span className="absolute right-3 top-3 z-10 rounded-md bg-ink px-3 py-1.5 text-xs font-bold text-background shadow-soft">
      -{percent}%
    </span>
  );
}