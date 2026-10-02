"use client";

import { useState } from "react";
import { CartDrawer } from "@/features/catalogo/CartDrawer";
import { CartFloatingButton } from "@/features/catalogo/CartFloatingButton";

export function CartDrawerController() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <CartFloatingButton onOpen={() => setIsOpen(true)} />
      <CartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
