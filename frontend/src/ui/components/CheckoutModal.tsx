import type { Order } from '../../domain/types';

type Props = {
  order: Order;
  onClose: () => void;
};

export function CheckoutModal({ order, onClose }: Props) {
  const totalItems = order.items.reduce((n, it) => n + it.quantity, 0);

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="check-icon">✓</div>
        <h2>¡Compra confirmada!</h2>
        <p className="modal-sub">Gracias por tu simulación de compra.</p>

        <dl className="order-details">
          <div><dt>Orden</dt><dd><code>{order.id}</code></dd></div>
          <div><dt>Items</dt><dd>{totalItems}</dd></div>
          <div><dt>Fecha</dt><dd>{new Date(order.createdAt).toLocaleString('es-AR')}</dd></div>
          <div><dt>Total</dt><dd className="total">${order.total.toLocaleString('es-AR')}</dd></div>
        </dl>

        <button type="button" onClick={onClose} className="btn btn-primary btn-block">
          Cerrar
        </button>
      </div>
    </div>
  );
}
