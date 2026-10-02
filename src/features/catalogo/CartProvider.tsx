"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { products, type Product } from "@/features/catalogo/products";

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

function getStoredItems() {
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

export function CartProvider({ children }: { children: ReactNode }) {
  const storedItems = useSyncExternalStore(subscribeToCart, getStoredItems, () => EMPTY_CART);

  function addItem(productId: string) {
    const items = getStoredItems();
    const existing = items.find((item) => item.productId === productId);
    const nextItems = existing
      ? items.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...items, { productId, quantity: 1 }];

    writeStoredItems(nextItems);
  }

  function setQuantity(productId: string, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 0) return;

    const nextItems = getStoredItems()
      .map((item) => (item.productId === productId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);

    writeStoredItems(nextItems);
  }

  function removeItem(productId: string) {
    const nextItems = getStoredItems().filter((item) => item.productId !== productId);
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