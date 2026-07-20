import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../../application/CartContext';
import { Logo } from '../components/Logo';

export function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <Logo size={38} />
          <span className="brand-text">Tienda Simulada</span>
        </NavLink>

        <button
          type="button"
          className={`hamburger ${open ? 'is-open' : ''}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${open ? 'is-open' : ''}`}>
          <li>
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/productos" onClick={closeMenu}>Productos</NavLink>
          </li>
          <li>
            <NavLink to="/carrito" onClick={closeMenu} className="cart-link">
              Carrito
              {count > 0 && <span className="cart-badge" key={count}>{count}</span>}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
