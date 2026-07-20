import type { Product, CartItem, Order } from '../domain/types';

const BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8080') + '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: 'Error de red' }));
    throw new Error(body.error ?? `Error ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  listProducts: () => request<Product[]>('/products'),
  getProduct: (id: number) => request<Product>(`/products/${id}`),

  getCart: () => request<CartItem[]>('/cart'),
  addToCart: (productId: number, quantity: number) =>
    request<CartItem[]>('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    }),
  removeFromCart: (productId: number) =>
    request<CartItem[]>(`/cart/${productId}`, { method: 'DELETE' }),

  checkout: () => request<Order>('/checkout', { method: 'POST' }),
  listOrders: () => request<Order[]>('/orders'),
};
