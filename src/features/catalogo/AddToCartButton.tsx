"use client";

import { useState } from "react";
import { useCart } from "@/features/catalogo/CartProvider";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(productId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="inline-flex min-h-11 items-center justify-center rounded-radius-button border border-ink/25 px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-secondary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      aria-label={`Agregar ${productId} al carrito`}
    >
      {added ? "Agregado" : "Agregar al carrito"}
    </button>
  );
}