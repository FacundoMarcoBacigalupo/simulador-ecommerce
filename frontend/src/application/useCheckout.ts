import { useState } from 'react';
import { api } from '../infrastructure/api';
import type { Order } from '../domain/types';

export function useCheckout() {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    try {
      const result = await api.checkout();
      setOrder(result);
      setError(null);
      return result;
    } catch (e) {
      setError((e as Error).message);
      return null;
    }
  }

  function close() {
    setOrder(null);
  }

  return { order, error, confirm, close };
}
