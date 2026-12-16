"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { Product } from "@/features/catalogo/products";

const STORAGE_KEY = "store-consulta";
const LEGACY_STORAGE_KEYS = ["store-cart", "abrazo-de-oso-cart"];
const EMPTY_SELECTION: StoredSelectionItem[] = [];

function migrateLegacyStorage() {
  if (typeof window === "undefined") return;
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    if (current) return;
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      const legacy = localStorage.getItem(legacyKey);
      if (legacy) {
        localStorage.setItem(STORAGE_KEY, legacy);
        localStorage.removeItem(legacyKey);
        return;
      }
    }
  } catch {
    // localStorage can be unavailable; selection still works in memory.
  }
}

if (typeof window !== "undefined") migrateLegacyStorage();

interface StoredSelectionItem {
  productId: string;
}

export interface ConsultationItem {
  productId: string;
  product: Product;
}

interface CartContextValue {
  products: Product[];
  whatsappNumber: string | null;
  items: ConsultationItem[];
  count: number;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

let cachedSerialized: string | null = null;
let cachedItems: StoredSelectionItem[] = EMPTY_SELECTION;
const listeners = new Set<() => void>();

function getStoredItems(products: Product[]) {
  if (typeof window === "undefined") return EMPTY_SELECTION;

  const serialized = localStorage.getItem(STORAGE_KEY);
  if (serialized === cachedSerialized) return cachedItems;

  cachedSerialized = serialized;
  try {
    const parsed: unknown = serialized ? JSON.parse(serialized) : [];
    const validIds = new Set(products.map((product) => product.id));
    const seen = new Set<string>();
    cachedItems = Array.isArray(parsed)
      ? parsed.flatMap((item): StoredSelectionItem[] => {
          const productId =
            typeof (item as { productId?: unknown })?.productId === "string"
              ? (item as { productId: string }).productId
              : null;
          if (!productId || !validIds.has(productId) || seen.has(productId)) return [];
          seen.add(productId);
          return [{ productId }];
        })
      : EMPTY_SELECTION;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    cachedSerialized = null;
    cachedItems = EMPTY_SELECTION;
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

function writeStoredItems(items: StoredSelectionItem[]) {
  const serialized = JSON.stringify(items);
  localStorage.setItem(STORAGE_KEY, serialized);
  cachedSerialized = serialized;
  cachedItems = items;
  listeners.forEach((listener) => listener());
}

export function CartProvider({
  children,
  products = [],
  whatsappNumber = null,
}: {
  children: ReactNode;
  products?: Product[];
  whatsappNumber?: string | null;
}) {
  const storedItems = useSyncExternalStore(
    subscribeToCart,
    () => getStoredItems(products),
    () => EMPTY_SELECTION,
  );

  function addItem(productId: string) {
    const items = getStoredItems(products);
    if (items.some((item) => item.productId === productId)) return;
    writeStoredItems([...items, { productId }]);
  }

  function removeItem(productId: string) {
    const nextItems = getStoredItems(products).filter((item) => item.productId !== productId);
    writeStoredItems(nextItems);
  }

  const items = storedItems.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return product ? [{ productId: item.productId, product }] : [];
  });

  return (
    <CartContext.Provider
      value={{
        products,
        whatsappNumber,
        items,
        count: items.length,
        addItem,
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
