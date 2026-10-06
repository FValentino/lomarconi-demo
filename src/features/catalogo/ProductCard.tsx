import Image from "next/image";
import Link from "next/link";
import { buildWaLink, waNumber } from "@/shared/whatsapp";
import { getProductAvailabilityText, type Product } from "@/features/catalogo/products";
import { DiscountedPrice, DiscountFlag } from "@/features/catalogo/DiscountedPrice";
import { AddToCartButton } from "@/features/catalogo/AddToCartButton";

// Rendered from both the server-rendered landing grid and the client catalog grid, so the
// resolved number arrives as a prop instead of through a context hook the server tree cannot read.
export function ProductCard({
  product,
  whatsappNumber = waNumber,
}: {
  product: Product;
  whatsappNumber?: string;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-radius-card border border-ink/10 bg-background shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/catalogo/${product.id}`}
        aria-label={`Ver producto: ${product.name}`}
          className="relative block aspect-[4/5] overflow-hidden bg-secondary/30"
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          unoptimized={typeof product.image === "string"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1.5 text-xs font-medium text-ink shadow-sm">
          {product.category}
        </span>
        <DiscountFlag percent={product.discountPercent} />
      </Link>
      <div className="flex grow flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-semibold leading-tight text-ink">
            <Link href={`/catalogo/${product.id}`} className="decoration-ink/40 underline-offset-4 hover:underline">
              {product.name}
            </Link>
          </h3>
          <DiscountedPrice product={product} className="shrink-0 pt-1 text-right text-sm font-semibold text-ink" />
        </div>
        <p id={`${product.id}-description`} className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/75">
          {product.description}
        </p>
        <p className="mt-4 border-t border-ink/10 pt-3 text-xs leading-relaxed text-ink/70">
          {getProductAvailabilityText(product)}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-5">
          <Link
            href={`/catalogo/${product.id}`}
            className="inline-flex min-h-10 items-center justify-center text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Ver detalles
          </Link>
          <a
            href={buildWaLink(product.whatsappMessage, whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar por WhatsApp: ${product.name}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-radius-button bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            Consultar
          </a>
          <AddToCartButton productId={product.id} productName={product.name} stock={product.stock} />
        </div>
      </div>
    </article>
  );
}