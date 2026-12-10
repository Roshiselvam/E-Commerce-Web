import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './components/CartProvider';
import { EmptyState } from './components/CatalogFeedback';
import { Brand, Header } from './components/Header';
import { browseUrl } from './js/storefront';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ProductListPage } from './pages/ProductListPage';
import './css/styles.css';

function Storefront() {
  const { pathname, search } = useLocation();
  const query = new URLSearchParams(search).get('q') || '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-md focus:bg-white focus:p-3">Skip to content</a>
      <Header key={query} search={query} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<OrderSuccessPage />} />
          <Route path="*" element={<main id="main-content" className="shell py-10"><EmptyState title="Page not found">This address doesn’t match a page in Violet Market.</EmptyState></main>} />
        </Routes>
      </div>
      <footer className="mt-7 bg-violet-950 py-6 text-violet-100">
        <div className="shell flex flex-wrap items-center justify-between gap-5">
          <Brand />
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-sm">
            <Link className="hover:underline" to="/products">All products</Link>
            <Link className="hover:underline" to={browseUrl({ sort: 'discount' })}>Deals</Link>
            <Link className="hover:underline" to="/cart">Cart</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider><Storefront /></CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
