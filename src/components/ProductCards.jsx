import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ImageOff, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../js/cart-context';
import { formatPrice, price } from '../js/storefront';

export function ProductImage({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <span role={alt ? 'img' : undefined} aria-label={alt ? `${alt} image unavailable` : undefined} aria-hidden={alt ? undefined : true} className={`grid place-items-center text-violet-400 ${className}`}><ImageOff size={28} aria-hidden="true" /></span>;
  }
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className={className} onError={() => setFailed(true)} />;
}

export function Rating({ value, count }) {
  return (
    <div role="img" className="flex items-center gap-2 text-xs font-semibold text-violet-700" aria-label={`${value.toFixed(1)} out of 5 stars${count ? `, ${count} reviews` : ''}`}>
      <span aria-hidden="true" className="inline-flex items-center gap-0.5 text-violet-600">
        {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={13} fill={star <= Math.round(value) ? 'currentColor' : 'none'} />)}
      </span>
      <span aria-hidden="true">{value.toFixed(1)}{count ? ` (${count})` : ''}</span>
    </div>
  );
}

export function AddButton({ product, className = '' }) {
  const { add, items } = useCart();
  const [lastAdded, setLastAdded] = useState(null);
  const quantity = items.find((item) => item.product.id === product.id)?.quantity || 0;
  const unavailable = product.stock <= 0;
  const atLimit = quantity >= product.stock;
  const added = quantity > 0 && lastAdded === quantity;
  const Icon = added ? Check : ShoppingCart;

  return (
    <button type="button" className={`button-primary ${className}`} disabled={unavailable || atLimit} onClick={() => { add(product); setLastAdded(quantity + 1); }}>
      <Icon size={16} aria-hidden="true" /> {unavailable ? 'Out of stock' : atLimit ? 'Stock limit reached' : added ? 'Added · Add another' : 'Add to Cart'}
    </button>
  );
}

function ProductCard({ product }) {
  const target = `/products/${product.id}`;
  const discount = Math.round(product.discountPercentage || 0);

  return (
    <article className="surface group flex min-w-0 flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-950/10">
      <Link to={target} aria-label={product.title} className="relative block overflow-hidden bg-violet-50 p-3">
        {discount > 0 && <span className="absolute top-3 left-3 z-10 rounded-md bg-white px-2 py-1 text-xs font-bold text-violet-700 shadow-sm">{discount}% off</span>}
        <ProductImage key={product.thumbnail} src={product.thumbnail} alt="" className="mx-auto h-36 w-full object-contain transition duration-300 group-hover:scale-105 md:h-44" />
      </Link>
      <div className="flex flex-1 flex-col gap-2.5 p-3 sm:p-4">
        <Link to={target} className="line-clamp-2 min-h-10 text-sm leading-5 font-bold hover:text-violet-700">{product.title}</Link>
        <Rating value={product.rating} />
        <div className="flex flex-wrap items-baseline gap-x-2">
          <strong className="text-lg tracking-tight">{formatPrice(price(product))}</strong>
          {discount > 0 && <del className="text-xs text-violet-600">{formatPrice(Math.round(product.price * 100))}</del>}
        </div>
        <AddButton product={product} className="mt-auto w-full text-xs sm:text-sm" />
      </div>
    </article>
  );
}

export function ProductGrid({ products, className = '' }) {
  return <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${className}`}>{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
