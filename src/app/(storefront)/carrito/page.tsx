import type { Metadata } from "next";
import { CartPage } from "@/features/catalogo/CartPage";

export const metadata: Metadata = {
  title: "Carrito de consulta",
  description: "Revisá tu selección de productos y consultala por WhatsApp.",
};

export default function CarritoRoute() {
  return <CartPage />;
}