import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CartProvider } from './application/CartContext';
import './ui/styles.css';

const apiUrl = import.meta.env.VITE_API_URL;
if (apiUrl) {
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = apiUrl;
  link.crossOrigin = '';
  document.head.appendChild(link);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
