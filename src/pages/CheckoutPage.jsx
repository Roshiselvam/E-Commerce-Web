import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EmptyState } from '../components/CatalogFeedback';
import { OrderSummary } from '../components/OrderSummary';
import { useCart } from '../js/cart-context';
import { totalPrice } from '../js/storefront';

function AddressField({ label, name, autoComplete = name, type = 'text', optional = false, className = '' }) {
  return (
    <label className={`field-label ${className}`}>{label}{optional && ' (optional)'}
      <input className="field" name={name} type={type} autoComplete={autoComplete} required={!optional} />
    </label>
  );
}

export function CheckoutPage() {
  const { items, clear } = useCart();
  const { state } = useLocation();
  const navigate = useNavigate();
  const buyNow = state?.buyNow;
  const orderItems = buyNow ? [{ product: buyNow, quantity: 1 }] : items;

  function submit(event) {
    event.preventDefault();
    if (!orderItems.length) return;
    const order = {
      number: `VM-${crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0').toUpperCase()}`,
      total: totalPrice(orderItems),
    };
    if (!buyNow) clear();
    navigate('/checkout/success', { replace: true, state: order });
  }

  return (
    <main id="main-content" className="shell py-7 sm:py-10">
      <Link to={buyNow ? `/products/${buyNow.id}` : '/cart'} className="text-link mb-5 inline-flex"><ArrowLeft size={16} aria-hidden="true" /> {buyNow ? 'Back to product' : 'Back to cart'}</Link>
      <h1 className="page-title mb-6">Checkout</h1>
      {orderItems.length === 0 ? <EmptyState title="Your cart is empty">Choose a product before checking out.</EmptyState> : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <form id="checkout-form" className="surface p-5 sm:p-7" onSubmit={submit}>
            <h2 className="mb-5 text-lg font-bold">Shipping address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <AddressField label="Full name" name="name" />
              <AddressField label="Email address" name="email" type="email" />
              <AddressField label="Street address" name="address-line1" className="sm:col-span-2" />
              <AddressField label="Apartment or suite" name="address-line2" className="sm:col-span-2" optional />
              <AddressField label="City" name="address-level2" />
              <AddressField label="State or province" name="address-level1" />
              <AddressField label="Postal code" name="postal-code" />
              <AddressField label="Country or region" name="country-name" />
            </div>
          </form>
          <OrderSummary items={orderItems}>
            <p className="mt-4 text-sm text-violet-700">This is a demo checkout. No payment is collected.</p>
            <button type="submit" form="checkout-form" className="button-primary mt-4 w-full">Place Order <ArrowRight size={16} aria-hidden="true" /></button>
          </OrderSummary>
        </div>
      )}
    </main>
  );
}
