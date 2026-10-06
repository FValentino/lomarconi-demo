"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { buildWaLink } from "@/shared/whatsapp";
import { formatPrice, formatPriceFrom } from "@/features/catalogo/format";
import { useCart } from "@/features/catalogo/CartProvider";

const CART_MESSAGE_PREFIX = "hola vengo desde la web y quiero consultar por estos productos: ";

export function CartDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { items, subtotal, setQuantity, removeItem, whatsappNumber } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const totalItemsWithPrice = items.filter(
    ({ product }) => typeof product.priceFrom === "number" && product.priceFrom > 0,
  );

  const orderMessage = `${CART_MESSAGE_PREFIX}\n${items
    .map(({ product, quantity }) => {
      const unitPrice =
        product.priceFrom && product.priceFrom > 0 ? ` - ${formatPrice(product.priceFrom)} c/u` : " - Precio a consultar";
      return `- ${product.name} x ${quantity}${unitPrice}`;
    })
    .join("\n")}\n\nTotal estimado: ${
      totalItemsWithPrice.length > 0 ? formatPrice(subtotal) : "consultar con el negocio"
    }`;

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/25 transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Carrito de consulta"
        aria-modal="true"
        className={`fixed inset-y-0 right-0 z-50 flex w-[90vw] max-w-[420px] flex-col border-l border-ink/10 bg-background shadow-[0_0_0_1px_rgba(26,26,26,0.05),-24px_0_60px_rgba(17,17,17,0.16)] transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 bg-background/95 px-4 py-4 backdrop-blur-sm sm:px-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink/60">Tu selección</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Carrito</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel del carrito"
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/20 text-xl text-ink transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
            <div className="rounded-radius-card border border-dashed border-ink/20 bg-secondary/20 px-5 py-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink/60">Vacío</p>
              <p className="mt-3 text-xl font-display font-semibold text-ink">Todavía no elegiste nada.</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                Explorá el catálogo y guardá tus favoritos para consultar por WhatsApp.
              </p>
            </div>
            <Link
              href="/catalogo"
              onClick={onClose}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-radius-button bg-primary px-5 py-2.5 font-medium text-on-primary hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              <ul className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="rounded-radius-card border border-ink/10 bg-secondary/20 p-3">
                    <div className="flex items-start gap-3">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        width={72}
                        height={72}
                        className="size-16 rounded-md object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/catalogo/${product.id}`}
                          onClick={onClose}
                          className="font-display text-lg font-semibold text-ink hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-sm text-ink/70">{formatPriceFrom(product.priceFrom)}</p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2" aria-label={`Cantidad de ${product.name}`}>
                            <button
                              type="button"
                              onClick={() => setQuantity(product.id, quantity - 1)}
                              disabled={quantity <= 1}
                              aria-label={`Quitar una unidad de ${product.name}`}
                              className="size-9 rounded-full border border-ink/25 text-lg disabled:opacity-40"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center text-sm font-medium" aria-live="polite">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQuantity(product.id, quantity + 1)}
                              aria-label={`Agregar una unidad de ${product.name}`}
                              className="size-9 rounded-full border border-ink/25 text-lg"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            className="text-sm text-ink/70 underline underline-offset-4 hover:text-ink"
                          >
                            Quitar
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-ink/10 bg-secondary/25 px-4 py-4 sm:px-5">
              <div className="flex items-center justify-between gap-3 rounded-radius-card bg-background px-3 py-3 shadow-soft">
                <span className="font-medium text-ink/80">Importe estimado</span>
                <strong className="font-display text-xl text-ink">
                  {totalItemsWithPrice.length > 0 ? formatPrice(subtotal) : "Consultar"}
                </strong>
              </div>

              {items.some(({ product }) => !product.priceFrom || product.priceFrom <= 0) ? (
                <p className="mt-2 text-xs text-ink/70">
                  Algunos productos tienen precio a consultar; se acuerda por WhatsApp.
                </p>
              ) : null}

              <div className="mt-4">
                <a
                  href={buildWaLink(orderMessage, whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Consultar este carrito completo por WhatsApp"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-radius-button bg-primary px-4 py-2.5 text-sm font-medium text-on-primary hover:bg-primary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Ir a consultar por WhatsApp
                </a>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
