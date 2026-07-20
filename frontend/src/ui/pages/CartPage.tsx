import { Link } from 'react-router-dom';
import { useProducts } from '../../application/useProducts';
import { useCart } from '../../application/CartContext';
import { useCheckout } from '../../application/useCheckout';
import { Cart } from '../components/Cart';
import { CheckoutModal } from '../components/CheckoutModal';

export function CartPage() {
  const { products, reload: reloadProducts } = useProducts();
  const { items, remove, clear } = useCart();
  const { order, confirm, close } = useCheckout();

  async function handleRemove(id: number) {
    await remove(id);
    reloadProducts();
  }

  async function handleCheckout() {
    const result = await confirm();
    if (result) clear();
  }

  return (
    <div className="cart-page">
      <header className="page-head">
        <h1>Tu carrito</h1>
        <p className="section-sub">Revisá los items antes de finalizar la compra.</p>
      </header>

      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Todavía no agregaste nada</h2>
          <p>Explorá el catálogo y sumá productos.</p>
          <Link to="/productos" className="btn btn-primary">Ver productos</Link>
        </div>
      ) : (
        <Cart
          items={items}
          products={products}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
      )}

      {order && <CheckoutModal order={order} onClose={close} />}
    </div>
  );
}
