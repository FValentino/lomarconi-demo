"use client";

import Link from "next/link";
import { useCart } from "@/features/catalogo/CartProvider";

export function CartFloatingButton() {
  const { count } = useCart();

  return (
    <Link
      href="/mi-consulta"
      aria-label={`Mi consulta, ${count} ${count === 1 ? "diseño guardado" : "diseños guardados"}`}
      className="fixed bottom-24 right-4 z-40 inline-flex min-h-11 items-center gap-2 border border-primary bg-primary px-4 text-sm font-medium text-on-primary shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:hidden"
    >
      Mi consulta
      {count > 0 ? (
        <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-semibold text-on-primary">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
