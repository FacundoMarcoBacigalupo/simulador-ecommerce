import type { Product } from '../../domain/types';

type Props = {
  product: Product;
  onAdd: (id: number) => void;
};

export function ProductCard({ product, onAdd }: Props) {
  const outOfStock = product.stock === 0;

  return (
    <article className="card">
      <div className="card-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className={`stock-tag ${outOfStock ? 'out' : ''}`}>
          {outOfStock ? 'Sin stock' : `Stock: ${product.stock}`}
        </span>
      </div>

      <div className="card-body">
        <span className="category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="desc">{product.description}</p>

        <div className="card-footer">
          <span className="price">${product.price.toLocaleString('es-AR')}</span>
          <button
            type="button"
            onClick={() => onAdd(product.id)}
            disabled={outOfStock}
            className="btn btn-primary btn-sm"
          >
            {outOfStock ? 'Agotado' : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  );
}
