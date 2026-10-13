"use client";

import { useCart } from "@/features/catalogo/CartProvider";

export function CartFloatingButton({ onOpen }: { onOpen: () => void }) {
  const { count } = useCart();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ver carrito, ${count} ${count === 1 ? "producto" : "productos"}`}
      className="fixed bottom-28 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-ink text-background shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:bottom-32 sm:right-7"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
        <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </svg>
      {count > 0 ? (
        <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-ink">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </button>
  );
}