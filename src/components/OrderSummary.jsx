import { formatPrice, totalPrice } from '../js/storefront';

export function OrderSummary({ items, children }) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <aside className="surface p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-bold">Order summary</h2>
      <div className="flex justify-between gap-4 border-b border-violet-100 pb-4 text-sm text-violet-800">
        <span>Subtotal ({count} {count === 1 ? 'item' : 'items'})</span>
        <span>{formatPrice(totalPrice(items))}</span>
      </div>
      <div className="flex justify-between gap-4 pt-4 text-lg font-bold">
        <span>Total</span><span>{formatPrice(totalPrice(items))}</span>
      </div>
      {children}
    </aside>
  );
}
