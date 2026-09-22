import Image from "next/image";
import { buildWaLink } from "@/shared/whatsapp";
import type { Product } from "@/features/catalogo/products";
import { formatPriceFrom } from "@/features/catalogo/format";

// The whole card is the WhatsApp target (catalogo spec): one focusable anchor,
// one descriptive aria-label, native Enter activation. The message is
// pre-composed from the product name in products.ts. aria-describedby exposes
// the selling copy + price to assistive tech — the aria-label alone would
// override the accessible name and hide them.
export function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={buildWaLink(product.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Consultar por WhatsApp: ${product.name}`}
      aria-describedby={`${product.id}-description ${product.id}-price`}
      className="group flex h-full flex-col overflow-hidden rounded-radius-card bg-secondary/30 shadow-soft transition-transform duration-200 hover:-translate-y-1"
    >
      <Image
        src={product.image}
        alt={product.alt}
        className="w-full object-cover"
        style={{ aspectRatio: product.aspect }}
      />
      <div className="flex grow flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-ink">
          {product.name}
        </h3>
        <p id={`${product.id}-description`} className="mt-2 text-sm leading-relaxed text-ink/80">
          {product.description}
        </p>
        <p id={`${product.id}-price`} className="mt-4 text-sm font-medium text-ink/80">
          {formatPriceFrom(product.priceFrom)}
        </p>
      </div>
    </a>
  );
}