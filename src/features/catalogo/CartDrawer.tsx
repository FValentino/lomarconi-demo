"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/features/catalogo/CartProvider";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem } = useCart();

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

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar mi consulta"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/25 transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Mi consulta"
        aria-modal="true"
        className={`fixed inset-y-0 right-0 z-50 flex w-[90vw] max-w-[420px] flex-col border-l border-ink/10 bg-background transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-4 py-4 sm:px-5">
          <div>
            <p className="text-xs font-medium text-ink/60">Tus trabajos de referencia</p>
            <h2 className="mt-1 font-display text-2xl font-medium text-ink">Mi consulta</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de mi consulta"
            className="inline-flex size-11 items-center justify-center border border-ink/20 text-xl text-ink transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
            <div className="border border-dashed border-ink/20 bg-secondary/40 px-5 py-6">
              <p className="text-xs font-medium text-ink/60">Todavía está vacía</p>
              <p className="mt-3 text-xl font-display font-medium text-ink">
                Guardá los trabajos que quieras conversar.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                No es una compra: es una lista para ordenar tus ideas antes de la entrevista.
              </p>
            </div>
            <Link
              href="/trabajos"
              onClick={onClose}
              className="mt-6 inline-flex min-h-11 items-center justify-center bg-primary px-5 py-2.5 font-medium text-on-primary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Ver trabajos
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              <ul className="divide-y divide-ink/15">
                {items.map(({ product }) => (
                  <li key={product.id} className="py-4">
                    <div className="flex items-start gap-3">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        width={72}
                        height={72}
                        className="size-16 object-cover"
                        unoptimized={typeof product.image === "string"}
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/trabajo/${product.id}`}
                          onClick={onClose}
                          className="font-display text-lg font-semibold text-ink hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-sm text-ink/70">{product.category}</p>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="mt-3 min-h-11 text-sm text-ink/70 underline underline-offset-4 hover:text-ink"
                        >
                          Quitar
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-ink/10 bg-secondary/40 px-4 py-4 sm:px-5">
              <p className="text-sm leading-relaxed text-ink/70">
                Esto no es una compra. Revisá tu selección y completá los datos del evento antes de enviar.
              </p>
              <Link
                href="/mi-consulta"
                onClick={onClose}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center bg-primary px-4 py-2.5 text-sm font-medium text-on-primary hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                Completar mi consulta
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
