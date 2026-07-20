import type { Product } from '../../domain/types';
import { ProductCard } from './ProductCard';

type Props = {
  products: Product[];
  onAdd: (id: number) => void;
};

export function ProductList({ products, onAdd }: Props) {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
