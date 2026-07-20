import type { CartItem, Product } from '../../domain/types';

type Props = {
  items: CartItem[];
  products: Product[];
  onRemove: (productId: number) => void;
  onCheckout: () => void;
};

export function Cart({ items, products, onRemove, onCheckout }: Props) {
  const productMap = new Map(products.map((p) => [p.id, p]));

  const total = items.reduce((sum, item) => {
    const p = productMap.get(item.productId);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0);

  const totalItems = items.reduce((n, it) => n + it.quantity, 0);

  return (
    <div className="cart-view">
      <ul className="cart-list">
        {items.map((item) => {
          const p = productMap.get(item.productId);
          if (!p) return null;
          return (
            <li key={item.productId} className="cart-item">
              <img src={p.image} alt={p.name} />
              <div className="cart-item-info">
                <h3>{p.name}</h3>
                <span className="cart-item-cat">{p.category}</span>
                <span className="cart-item-qty">Cantidad: {item.quantity}</span>
              </div>
              <div className="cart-item-price">
                <span className="unit">${p.price.toLocaleString('es-AR')} c/u</span>
                <span className="subtotal">${(p.price * item.quantity).toLocaleString('es-AR')}</span>
                <button type="button" onClick={() => onRemove(item.productId)} className="btn-danger">
                  Quitar
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="cart-summary">
        <h3>Resumen</h3>
        <div className="summary-row">
          <span>Items</span>
          <strong>{totalItems}</strong>
        </div>
        <div className="summary-row">
          <span>Productos únicos</span>
          <strong>{items.length}</strong>
        </div>
        <div className="summary-row total-row">
          <span>Total</span>
          <strong>${total.toLocaleString('es-AR')}</strong>
        </div>
        <button type="button" className="btn btn-primary btn-block" onClick={onCheckout}>
          Finalizar compra
        </button>
      </aside>
    </div>
  );
}
