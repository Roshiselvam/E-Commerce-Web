import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ShoppingBag } from 'lucide-react';

export function SkeletonGrid({ count = 5, className = '' }) {
  return (
    <div role="status" aria-label="Loading products" className={`grid grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} aria-hidden="true" className="surface overflow-hidden motion-safe:animate-pulse">
          <div className="h-44 bg-violet-100" />
          <div className="grid gap-3 p-4"><div className="h-4 w-4/5 rounded bg-violet-100" /><div className="h-4 w-2/5 rounded bg-violet-100" /><div className="h-9 rounded-lg bg-violet-100" /></div>
        </div>
      ))}
    </div>
  );
}

export function ErrorNotice({ message, retry }) {
  return (
    <div role="alert" className="surface flex flex-wrap items-center gap-3 p-5 text-sm font-medium text-violet-800">
      <AlertCircle size={20} aria-hidden="true" />
      <p className="flex-1">{message}</p>
      <button type="button" className="button-soft" onClick={retry}>Try again</button>
    </div>
  );
}

export function EmptyState({ title, children, link = '/products', label = 'Browse products' }) {
  return (
    <div className="surface grid justify-items-center gap-3 px-6 py-12 text-center">
      <ShoppingBag className="mb-2 text-violet-600" size={36} aria-hidden="true" />
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="max-w-sm text-sm text-violet-700">{children}</p>
      <Link to={link} className="button-primary mt-2">{label} <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  );
}
