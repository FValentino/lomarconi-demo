"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { products as fallbackProducts, type Product } from "@/features/catalogo/products";
import { waNumber as defaultWhatsappNumber } from "@/shared/whatsapp";

const STORAGE_KEY = "abrazo-de-oso-cart";
const EMPTY_CART: StoredCartItem[] = [];

interface StoredCartItem {
  productId: string;
  quantity: number;
}

export interface CartItem extends StoredCartItem {
  product: Product;
}

interface CartContextValue {
  products: Product[];
  whatsappNumber: string;
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

let cachedSerialized: string | null = null;
let cachedItems: StoredCartItem[] = EMPTY_CART;
const listeners = new Set<() => void>();

function getStoredItems(products: Product[]) {
  if (typeof window === "undefined") return EMPTY_CART;

  const serialized = localStorage.getItem(STORAGE_KEY);
  if (serialized === cachedSerialized) return cachedItems;

  cachedSerialized = serialized;
  try {
    const parsed: unknown = serialized ? JSON.parse(serialized) : [];
    const validIds = new Set(products.map((product) => product.id));
    cachedItems = Array.isArray(parsed)
      ? parsed.filter(
          (item): item is StoredCartItem =>
            typeof item?.productId === "string" &&
            validIds.has(item.productId) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0,
        )
      : EMPTY_CART;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    cachedSerialized = null;
    cachedItems = EMPTY_CART;
  }
  return cachedItems;
}

function subscribeToCart(listener: () => void) {
  if (typeof window === "undefined") return () => {};

  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function writeStoredItems(items: StoredCartItem[]) {
  const serialized = JSON.stringify(items);
  localStorage.setItem(STORAGE_KEY, serialized);
  cachedSerialized = serialized;
  cachedItems = items;
  listeners.forEach((listener) => listener());
}

export function CartProvider({
  children,
  products = fallbackProducts,
  whatsappNumber = defaultWhatsappNumber,
}: {
  children: ReactNode;
  products?: Product[];
  whatsappNumber?: string;
}) {
  const storedItems = useSyncExternalStore(
    subscribeToCart,
    () => getStoredItems(products),
    () => EMPTY_CART,
  );

  function addItem(productId: string) {
    const items = getStoredItems(products);
    const product = products.find((entry) => entry.id === productId);
    const stock = typeof product?.stock === "number" ? product.stock : Number.POSITIVE_INFINITY;

    if (stock <= 0) return;

    const existing = items.find((item) => item.productId === productId);
    const nextQuantity = (existing?.quantity ?? 0) + 1;
    if (nextQuantity > stock) return;

    const nextItems = existing
      ? items.map((item) =>
          item.productId === productId ? { ...item, quantity: nextQuantity } : item,
        )
      : [...items, { productId, quantity: 1 }];

    writeStoredItems(nextItems);
  }

  function setQuantity(productId: string, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 0) return;

    const product = products.find((entry) => entry.id === productId);
    const stock = typeof product?.stock === "number" ? product.stock : Number.POSITIVE_INFINITY;
    const nextQuantity = Number.isFinite(stock) ? Math.min(quantity, stock) : quantity;

    const nextItems = getStoredItems(products)
      .map((item) => (item.productId === productId ? { ...item, quantity: nextQuantity } : item))
      .filter((item) => item.quantity > 0);

    writeStoredItems(nextItems);
  }

  function removeItem(productId: string) {
    const nextItems = getStoredItems(products).filter((item) => item.productId !== productId);
    writeStoredItems(nextItems);
  }

  const items = storedItems.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = items.reduce(
    (total, item) => total + (item.product.priceFrom ?? 0) * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        products,
        whatsappNumber,
        items,
        count: items.reduce((total, item) => total + item.quantity, 0),
        subtotal,
        addItem,
        setQuantity,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}