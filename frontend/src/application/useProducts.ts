import { useEffect, useState } from 'react';
import { api } from '../infrastructure/api';
import type { Product } from '../domain/types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    try {
      setLoading(true);
      const data = await api.listProducts();
      setProducts(data);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reload();
  }, []);

  return { products, loading, error, reload };
}
