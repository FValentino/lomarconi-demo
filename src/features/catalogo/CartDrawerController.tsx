"use client";

import { useEffect, useState } from "react";
import { CartDrawer } from "@/features/catalogo/CartDrawer";
import { CartFloatingButton } from "@/features/catalogo/CartFloatingButton";

interface CartToastState {
  message: string;
  visible: boolean;
}

export function CartDrawerController() {
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<CartToastState>({ message: "", visible: false });

  useEffect(() => {
    function handleFeedback(event: Event) {
      const customEvent = event as CustomEvent<{ message?: string }>;
      const message = customEvent.detail?.message ?? "Producto agregado";
      setToast({ message, visible: true });
      const timeoutId = window.setTimeout(() => {
        setToast((current) => ({ ...current, visible: false }));
      }, 1600);

      return () => window.clearTimeout(timeoutId);
    }

    window.addEventListener("abrazo-cart-feedback", handleFeedback);
    return () => window.removeEventListener("abrazo-cart-feedback", handleFeedback);
  }, []);

  return (
    <>
      <CartFloatingButton onOpen={() => setIsOpen(true)} />
      <CartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-24 right-5 z-[60] max-w-[260px] rounded-radius-card bg-ink px-3 py-2 text-sm font-medium text-background shadow-lg transition-all duration-300 sm:bottom-28 sm:right-7 ${
          toast.visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {toast.visible ? toast.message : ""}
      </div>
    </>
  );
}
