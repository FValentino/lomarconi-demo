"use client";

import { useState } from "react";
import { useCart } from "@/features/catalogo/CartProvider";

interface AddToCartButtonProps {
  productId: string;
  productName?: string;
  className?: string;
}

export function AddToCartButton({ productId, productName, className = "" }: AddToCartButtonProps) {
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const isSaved = items.some((item) => item.productId === productId);

  function handleAdd() {
    addItem(productId);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  const label = isSaved ? "Guardado" : "Guardar";

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`inline-flex min-h-11 items-center justify-center border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        isSaved
          ? "border-primary bg-primary text-on-primary"
          : "border-ink/25 bg-background text-ink hover:bg-secondary/50"
      } ${className}`.trim()}
      aria-label={
        isSaved
          ? `${productName ?? "Este diseño"} ya está guardado en tu consulta`
          : `Guardar ${productName ?? "este diseño"} en mi consulta`
      }
      aria-pressed={isSaved}
    >
      {justAdded && !isSaved ? "Guardando..." : label}
    </button>
  );
}
