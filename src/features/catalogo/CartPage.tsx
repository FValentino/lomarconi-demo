"use client";

import Image from "next/image";
import Link from "next/link";
import { buildWaLink } from "@/shared/whatsapp";
import { formatPrice, formatPriceFrom } from "@/features/catalogo/format";
import { getProductAvailabilityText } from "@/features/catalogo/products";
import { useCart } from "@/features/catalogo/CartProvider";

const CART_MESSAGE_PREFIX = "hola vengo desde la web y quiero consultar por estos productos: ";

export function CartPage() {
  const { items, setQuantity, removeItem, whatsappNumber } = useCart();
  const itemsWithPrice = items.filter(
    ({ product }) => typeof product.priceFrom === "number" && product.priceFrom > 0,
  );
  const itemsWithoutPrice = items.filter(
    ({ product }) => typeof product.priceFrom !== "number" || product.priceFrom <= 0,
  );
  const estimatedSubtotal = itemsWithPrice.reduce(
    (total, { product, quantity }) => total + (product.priceFrom ?? 0) * quantity,
    0,
  );
  const orderMessage = `${CART_MESSAGE_PREFIX}\n${items
    .map(({ product, quantity }) => {
      const unitPrice = product.priceFrom && product.priceFrom > 0 ? ` - desde ${formatPrice(product.priceFrom)} c/u` : " - Precio a consultar";
      return `- ${product.name} x ${quantity}${unitPrice}\n  ${getProductAvailabilityText(product)}`;
    })
    .join("\n")}\n\nSubtotal estimado desde: ${
      estimatedSubtotal > 0 ? formatPrice(estimatedSubtotal) : "consultar con el negocio"
    }${itemsWithoutPrice.length > 0 ? `\n${itemsWithoutPrice.length} producto(s) con precio a consultar, no incluido(s) en el subtotal.` : ""}\nEnvío a coordinar con el negocio.`;

  return (
    <main id="contenido" tabIndex={-1}>
      <section aria-labelledby="cart-heading" className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <p className="text-sm font-medium uppercase text-ink/70">Tu selección</p>
          <h1 id="cart-heading" className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Carrito de consulta
          </h1>

          {items.length === 0 ? (
            <div className="mt-8 rounded-radius-card bg-secondary/30 p-8 text-center">
              <p className="text-ink/80">Todavía no agregaste productos.</p>
              <Link href="/catalogo" className="mt-5 inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4">
                Volver al catálogo
              </Link>
            </div>
          ) : (
            <>
              <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex flex-wrap items-center gap-4 py-5 sm:flex-nowrap">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      width={88}
                      height={88}
                      className="size-20 rounded-lg object-cover sm:size-22"
                    />
                    <div className="min-w-0 flex-1">
                      <Link href={`/catalogo/${product.id}`} className="font-display text-xl font-semibold text-ink hover:underline">
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm text-ink/70">{formatPriceFrom(product.priceFrom)}</p>
                      <p className="mt-2 text-sm text-ink/70">
                        Importe estimado: {product.priceFrom && product.priceFrom > 0
                          ? `desde ${formatPrice(product.priceFrom * quantity)}`
                          : "a consultar"}
                      </p>
                      <p className="mt-1 text-sm text-ink/70">{getProductAvailabilityText(product)}</p>
                    </div>
                    <div className="flex items-center gap-2" aria-label={`Cantidad de ${product.name}`}>
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        disabled={quantity <= 1}
                        aria-label={`Quitar una unidad de ${product.name}`}
                        className="size-11 rounded-full border border-ink/25 text-lg disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center" aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        aria-label={`Agregar una unidad de ${product.name}`}
                        className="size-11 rounded-full border border-ink/25 text-lg"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="min-h-11 px-2 text-sm text-ink/70 underline underline-offset-4 hover:text-ink"
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-radius-card bg-secondary/30 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
                  <span className="font-medium text-ink/80">Subtotal estimado desde</span>
                  <strong className="font-display text-2xl text-ink">
                    {estimatedSubtotal > 0 ? formatPrice(estimatedSubtotal) : "A consultar"}
                  </strong>
                </div>
                {itemsWithoutPrice.length > 0 ? (
                  <p className="mt-2 text-sm text-ink/70">
                    {itemsWithoutPrice.length} {itemsWithoutPrice.length === 1 ? "producto tiene" : "productos tienen"} precio a consultar y no está incluido en este subtotal.
                  </p>
                ) : null}
                <p className="mt-2 text-sm text-ink/70">
                  El precio final y el envío se confirman con el negocio por WhatsApp.
                </p>
              </div>

              <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                <Link href="/catalogo" className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-ink underline underline-offset-4">
                  Seguir viendo productos
                </Link>
                <a
                  href={buildWaLink(orderMessage, whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Consultar este carrito completo por WhatsApp"
                  className="inline-flex min-h-12 items-center justify-center rounded-radius-button bg-primary px-6 py-3 font-medium text-on-primary hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Consultar carrito por WhatsApp
                </a>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}