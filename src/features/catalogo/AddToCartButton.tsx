"use client";

import { useState } from "react";
import { products } from "@/features/catalogo/products";
import { useCart } from "@/features/catalogo/CartProvider";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(productId);

    const product = products.find((entry) => entry.id === productId);
    window.dispatchEvent(
      new CustomEvent("abrazo-cart-feedback", {
        detail: {
          message: product ? `${product.name} agregado` : "Producto agregado",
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
      className={`inline-flex min-h-11 items-center justify-center rounded-radius-button border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        added
          ? "border-primary bg-primary text-on-primary hover:bg-primary/80"
          : "border-ink/25 bg-background text-ink hover:bg-secondary/50"
      }`}
      aria-label={`Agregar ${productId} al carrito`}
    >
      {added ? "Agregado" : "Agregar al carrito"}
    </button>
  );
}