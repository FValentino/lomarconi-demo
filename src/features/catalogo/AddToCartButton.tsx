"use client";

import { useState } from "react";
import { useCart } from "@/features/catalogo/CartProvider";

export function AddToCartButton({ productId, productName, stock }: { productId: string; productName?: string; stock?: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const isOutOfStock = typeof stock === "number" && stock <= 0;

  function handleAdd() {
    if (isOutOfStock) return;

    addItem(productId);

    window.dispatchEvent(
      new CustomEvent("abrazo-cart-feedback", {
        detail: {
          message: productName ? `${productName} agregado` : "Producto agregado",
        },
      }),
    );

    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={isOutOfStock}
      className={`inline-flex min-h-11 items-center justify-center rounded-radius-button border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-55 ${
        isOutOfStock
          ? "border-ink/15 bg-ink/5 text-ink/50"
          : added
            ? "border-primary bg-primary text-on-primary hover:bg-primary/80"
            : "border-ink/25 bg-background text-ink hover:bg-secondary/50"
      }`}
      aria-label={isOutOfStock ? `Sin stock: ${productName ?? productId}` : `Agregar ${productName ?? productId} al carrito`}
    >
      {isOutOfStock ? "Sin stock" : added ? "Agregado" : "Agregar al carrito"}
    </button>
  );
}