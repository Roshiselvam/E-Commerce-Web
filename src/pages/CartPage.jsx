import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { EmptyState } from '../components/CatalogFeedback';
import { OrderSummary } from '../components/OrderSummary';
import { ProductImage } from '../components/ProductCards';
import { useCart } from '../js/cart-context';
import { formatPrice, price } from '../js/storefront';

export function CartPage() {
  const { items, changeQuantity, remove } = useCart();
  return (
    <main id="main-content" className="shell py-7 sm:py-10">
      <Link to="/products" className="text-link mb-5 inline-flex"><ArrowLeft size={16} aria-hidden="true" /> Continue shopping</Link>
      <h1 className="page-title mb-6">Shopping Cart</h1>
      {items.length === 0 ? <EmptyState title="Your cart is empty">Add something from the catalog to get started.</EmptyState> : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <ul className="grid gap-3" aria-label="Cart items">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="surface grid grid-cols-[72px_minmax(0,1fr)] items-start gap-3 p-3 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:items-center sm:p-4">
                <Link to={`/products/${product.id}`} tabIndex={-1} aria-hidden="true" className="rounded-lg bg-violet-50 p-1.5">
                  <ProductImage src={product.thumbnail} alt="" className="aspect-square w-full object-contain" />
                </Link>
                <div>
                  <Link to={`/products/${product.id}`} className="font-bold hover:text-violet-700">{product.title}</Link>
                  <p className="mt-1 text-sm text-violet-700">{formatPrice(price(product))} each</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-lg border border-violet-200" aria-label="Quantity controls">
                      <button type="button" className="quantity-button" aria-label={`Decrease quantity of ${product.title}`} disabled={quantity <= 1} onClick={() => changeQuantity(product.id, -1)}><Minus size={15} aria-hidden="true" /></button>
                      <span className="min-w-8 text-center text-sm font-bold" aria-live="polite">{quantity}</span>
                      <button type="button" className="quantity-button" aria-label={`Increase quantity of ${product.title}`} disabled={quantity >= product.stock} onClick={() => changeQuantity(product.id, 1)}><Plus size={15} aria-hidden="true" /></button>
                    </div>
                    <button type="button" className="text-link text-xs" aria-label={`Remove ${product.title}`} onClick={() => remove(product.id)}><Trash2 size={14} aria-hidden="true" /> Remove</button>
                  </div>
                </div>
                <strong className="col-start-2 text-lg sm:col-auto">{formatPrice(price(product) * quantity)}</strong>
              </li>
            ))}
          </ul>
          <OrderSummary items={items}>
            <Link to="/checkout" className="button-primary mt-5 flex w-full">Go to Checkout <ArrowRight size={16} aria-hidden="true" /></Link>
          </OrderSummary>
        </div>
      )}
    </main>
  );
}
