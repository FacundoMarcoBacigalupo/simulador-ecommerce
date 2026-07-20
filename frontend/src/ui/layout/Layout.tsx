import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { useCart } from '../../application/CartContext';

export function Layout() {
  const { error } = useCart();
  const location = useLocation();

  return (
    <>
      <Navbar />
      <main className="page" key={location.pathname}>
        {error && <div className="error">{error}</div>}
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          Hecho por <strong>Facundo Bacigalupo</strong> · Go + React + TypeScript
        </p>
        <p>
          <a
            href="https://portafolio-fmb.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            portafolio-fmb.netlify.app
          </a>
        </p>
      </footer>
    </>
  );
}
