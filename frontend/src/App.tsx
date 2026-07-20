import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './ui/layout/Layout';
import { ChunkErrorBoundary } from './ui/components/ChunkErrorBoundary';

const HomePage = lazy(() => import('./ui/pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProductsPage = lazy(() =>
  import('./ui/pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const CartPage = lazy(() => import('./ui/pages/CartPage').then((m) => ({ default: m.CartPage })));

function RouteFallback() {
  return <div className="loading">Cargando…</div>;
}

export default function App() {
  return (
    <ChunkErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/productos" element={<ProductsPage />} />
            <Route path="/carrito" element={<CartPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </ChunkErrorBoundary>
  );
}
