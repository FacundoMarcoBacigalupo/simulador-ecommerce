import { useProducts } from '../../application/useProducts';
import { useCart } from '../../application/CartContext';
import { ProductList } from '../components/ProductList';

export function ProductsPage() {
  const { products, loading, error, reload } = useProducts();
  const { add } = useCart();

  async function handleAdd(productId: number) {
    await add(productId);
    reload();
  }

  return (
    <div className="products-page">
      <header className="page-head">
        <h1>Productos</h1>
        <p className="section-sub">
          Explorá el catálogo y sumá lo que quieras al carrito.
        </p>
      </header>

      {loading && <p className="loading">Cargando productos...</p>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && <ProductList products={products} onAdd={handleAdd} />}
    </div>
  );
}
