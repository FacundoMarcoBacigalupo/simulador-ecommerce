import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from '../infrastructure/api';
import type { CartItem } from '../domain/types';

type CartContextValue = {
  items: CartItem[];
  count: number;
  error: string | null;
  add: (productId: number, quantity?: number) => Promise<void>;
  remove: (productId: number) => Promise<void>;
  clear: () => void;
  reload: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    try {
      const data = await api.getCart();
      setItems(data);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  useEffect(() => {
    reload();
  }, []);

  async function add(productId: number, quantity = 1) {
    try {
      const updated = await api.addToCart(productId, quantity);
      setItems(updated);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function remove(productId: number) {
    try {
      const updated = await api.removeFromCart(productId);
      setItems(updated);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((n, it) => n + it.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, error, add, remove, clear, reload }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>');
  return ctx;
}
