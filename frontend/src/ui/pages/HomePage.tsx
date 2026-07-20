import { Link } from 'react-router-dom';
import { EndpointCard, type Endpoint } from '../components/EndpointCard';

const endpoints: Endpoint[] = [
  {
    method: 'GET',
    path: '/api/products',
    description: 'Devuelve el catálogo completo de productos disponibles.',
    params: [],
    response: `[
  {
    "id": 1,
    "name": "Camiseta Basica",
    "description": "Camiseta 100% algodon",
    "price": 8500,
    "stock": 25,
    "category": "ropa",
    "image": "data:image/svg+xml;base64,..."
  }
]`,
  },
  {
    method: 'GET',
    path: '/api/products/{id}',
    description: 'Devuelve el detalle de un producto por su id.',
    params: [{ name: 'id', in: 'path', type: 'int', required: true }],
    response: `{
  "id": 1,
  "name": "Camiseta Basica",
  "description": "Camiseta 100% algodon",
  "price": 8500,
  "stock": 25,
  "category": "ropa",
  "image": "data:image/svg+xml;base64,..."
}`,
  },
  {
    method: 'GET',
    path: '/api/cart',
    description: 'Devuelve el estado actual del carrito.',
    params: [],
    response: `[
  { "productId": 1, "quantity": 2 }
]`,
  },
  {
    method: 'POST',
    path: '/api/cart',
    description: 'Agrega un producto al carrito y descuenta stock del producto.',
    params: [
      { name: 'productId', in: 'body', type: 'int', required: true },
      { name: 'quantity', in: 'body', type: 'int', required: false },
    ],
    response: `[
  { "productId": 1, "quantity": 2 }
]`,
  },
  {
    method: 'DELETE',
    path: '/api/cart/{id}',
    description: 'Quita un item del carrito y devuelve el stock al producto.',
    params: [{ name: 'id', in: 'path', type: 'int', required: true }],
    response: `[]`,
  },
  {
    method: 'POST',
    path: '/api/checkout',
    description: 'Confirma la compra, crea una orden y vacía el carrito.',
    params: [],
    response: `{
  "id": "ORD-1721492847000000000",
  "items": [{ "productId": 1, "quantity": 2 }],
  "total": 17000,
  "createdAt": "2026-07-20T14:30:00Z"
}`,
  },
  {
    method: 'GET',
    path: '/api/orders',
    description: 'Devuelve el historial de órdenes confirmadas.',
    params: [],
    response: `[
  {
    "id": "ORD-1721492847000000000",
    "items": [{ "productId": 1, "quantity": 2 }],
    "total": 17000,
    "createdAt": "2026-07-20T14:30:00Z"
  }
]`,
  },
];

export function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-badge">Proyecto de estudio</div>
        <h1>Simulador de <span className="hero-accent">E-commerce</span></h1>
        <p className="tagline">
          Hecho por <strong>Facundo Bacigalupo</strong>
        </p>

        <div className="chips">
          <span className="chip chip-go">Go</span>
          <span className="chip chip-react">React + TypeScript</span>
          <span className="chip chip-vite">Vite</span>
          <span className="chip chip-clean">Clean Architecture</span>
          <span className="chip chip-firebase">Firestore (opcional)</span>
        </div>

        <p className="description">
          API REST en Go puro siguiendo Clean Architecture, con separación estricta
          en capas <em>domain / repository / usecase / transport</em>. Frontend en
          React + TypeScript + Vite. Preparado para deploy en Render + Vercel y
          persistencia opcional con Firebase Firestore.
        </p>

        <div className="hero-cta">
          <Link to="/productos" className="btn btn-primary">Ver productos</Link>
          <Link to="/carrito" className="btn btn-ghost">Ir al carrito</Link>
        </div>
      </section>

      <section className="api-docs">
        <div className="section-head">
          <h2>Documentación de la API</h2>
          <p className="section-sub">
            Todos los endpoints REST expuestos por el backend en Go.
          </p>
        </div>

        <div className="endpoints">
          {endpoints.map((e) => (
            <EndpointCard key={`${e.method} ${e.path}`} endpoint={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
