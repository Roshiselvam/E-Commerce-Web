import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Grid2X2, Search, ShoppingBag, ShoppingCart, UserRound } from 'lucide-react';
import { useCart } from '../js/cart-context';
import { browseUrl, departments } from '../js/storefront';

export function Brand() {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight">
      <span className="grid size-9 place-items-center rounded-xl bg-violet-600 text-white"><ShoppingBag size={20} aria-hidden="true" /></span>
      <span>Violet<span className="font-medium text-violet-300">Market</span></span>
    </Link>
  );
}

export function Header({ search }) {
  const [query, setQuery] = useState(search);
  const { count } = useCart();
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    navigate(browseUrl(query.trim() ? { q: query.trim() } : {}));
  }

  return (
    <header>
      <div className="bg-violet-950 text-white">
        <div className="shell grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-3 py-3 md:grid-cols-[auto_1fr_auto] md:gap-x-8 md:py-4">
          <Brand />
          <form role="search" onSubmit={submit} className="order-last col-span-2 flex h-11 min-w-0 overflow-hidden rounded-lg bg-white ring-violet-400 focus-within:ring-2 md:order-none md:col-span-1">
            <input type="search" aria-label="Search products" placeholder="Search products, brands and more" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full min-w-0 px-4 text-sm text-violet-950 outline-none placeholder:text-violet-600" />
            <button className="grid w-14 shrink-0 place-items-center bg-violet-600 transition hover:bg-violet-500" aria-label="Search"><Search size={19} aria-hidden="true" /></button>
          </form>
          <div className="flex items-center gap-4 sm:gap-6">
            <details className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold hover:text-violet-300 [&::-webkit-details-marker]:hidden">
                <UserRound size={21} aria-hidden="true" /><span className="sr-only sm:not-sr-only">Account</span>
              </summary>
              <div className="absolute right-0 top-full z-20 mt-4 w-52 rounded-xl border border-violet-100 bg-white p-4 text-violet-950 shadow-lg">
                <p className="font-bold">Guest account</p>
                <p className="mt-1 text-sm text-violet-700">You can check out as a guest.</p>
              </div>
            </details>
            <Link to="/cart" className="flex items-center gap-2 text-sm font-semibold hover:text-violet-300" aria-label={`Cart, ${count} items`}>
              <ShoppingCart size={21} aria-hidden="true" /><span className="hidden sm:inline">Cart</span>
              <span aria-hidden="true" className="grid min-w-5 place-items-center rounded-full bg-violet-300 px-1 text-xs font-bold leading-5 text-violet-950">{count}</span>
            </Link>
          </div>
        </div>
      </div>
      <nav aria-label="Shop categories" className="bg-violet-900 text-violet-100">
        <div className="shell flex items-center gap-6 overflow-x-auto whitespace-nowrap text-sm">
          <Link to="/products" className="flex items-center gap-2 border-r border-violet-400/35 py-3 pr-5 font-bold text-white hover:text-violet-300"><Grid2X2 size={16} aria-hidden="true" /> All categories</Link>
          {departments.map(({ slug, name }) => <Link key={slug} to={browseUrl({ category: slug })} className="py-3 transition hover:text-white hover:underline">{name}</Link>)}
          <Link to={browseUrl({ sort: 'discount' })} className="py-3 font-semibold transition hover:text-white hover:underline">Deals</Link>
        </div>
      </nav>
    </header>
  );
}
