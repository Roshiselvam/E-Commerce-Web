import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { EmptyState } from '../components/CatalogFeedback';
import { formatPrice } from '../js/storefront';

export function OrderSuccessPage() {
  const { state: order } = useLocation();
  return (
    <main id="main-content" className="shell py-10">
      {order?.number ? (
        <div className="surface mx-auto grid max-w-lg justify-items-center gap-4 p-7 text-center sm:p-10">
          <div className="grid size-16 place-items-center rounded-full bg-violet-100 text-violet-700"><CircleCheck size={36} aria-hidden="true" /></div>
          <h1 className="page-title">Order placed!</h1>
          <p className="text-violet-800">Your demo order was placed successfully.</p>
          <dl className="grid w-full gap-2 rounded-lg bg-violet-50 p-4 text-sm">
            <div className="flex justify-between gap-3"><dt>Order number</dt><dd className="font-bold">{order.number}</dd></div>
            <div className="flex justify-between gap-3"><dt>Total</dt><dd className="font-bold">{formatPrice(order.total)}</dd></div>
          </dl>
          <Link to="/products" className="button-primary mt-2">Continue shopping <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      ) : <EmptyState title="No order to display">Place an order to see your confirmation.</EmptyState>}
    </main>
  );
}
