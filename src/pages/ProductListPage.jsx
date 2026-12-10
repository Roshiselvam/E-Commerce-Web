import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { EmptyState, ErrorNotice, SkeletonGrid } from '../components/CatalogFeedback';
import { ProductGrid } from '../components/ProductCards';
import { browseUrl, departments, price, useCatalog } from '../js/storefront';

const sorts = {
  featured: { label: 'Featured' },
  discount: { label: 'Biggest discount', compare: (a, b) => b.discountPercentage - a.discountPercentage },
  rating: { label: 'Top rated', compare: (a, b) => b.rating - a.rating },
  'price-low': { label: 'Price: low to high', compare: (a, b) => price(a) - price(b) },
  'price-high': { label: 'Price: high to low', compare: (a, b) => price(b) - price(a) },
};

const pageSize = 12;

export function ProductListPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q')?.trim() || '';
  const category = params.get('category') || '';
  const max = params.get('max') || '';
  const min = params.get('min') || '';
  const sort = Object.hasOwn(sorts, params.get('sort')) ? params.get('sort') : 'featured';
  const requestedPage = Math.max(1, Math.floor(Number(params.get('page')) || 1));
  const categories = useCatalog('/categories');
  const fields = 'id,title,category,price,discountPercentage,rating,stock,thumbnail';
  const path = query
    ? `/search?${new URLSearchParams({ q: query, limit: '0', select: fields })}`
    : `?limit=0&select=${fields}`;
  const catalog = useCatalog(path);
  const products = (catalog.data?.products || []).filter((item) => (
    (!category || item.category === category)
    && (!min || price(item) >= Math.round(Number(min) * 100))
    && (!max || price(item) <= Math.round(Number(max) * 100))
  ));
  if (sorts[sort].compare) products.sort(sorts[sort].compare);

  const pageCount = Math.max(1, Math.ceil(products.length / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const knownCategories = categories.data || departments;
  const categoryName = knownCategories.find((item) => item.slug === category)?.name || category;

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next, { replace: key === 'min' || key === 'max' });
  }

  return (
    <main id="main-content" className="shell py-7 sm:py-10">
      <Link to="/" className="text-link mb-4 inline-flex"><ArrowLeft size={16} /> Home</Link>
      <h1 className="page-title">{query ? `Results for “${query}”` : categoryName || 'All Products'}</h1>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[216px_minmax(0,1fr)]">
        <aside aria-label="Product filters" className="surface p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-bold"><SlidersHorizontal size={17} /> Filters</h2>
            {(category || min || max) && <Link to={browseUrl({ ...(query && { q: query }), ...(sort !== 'featured' && { sort }) })} className="text-link text-xs">Clear</Link>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <label className="field-label">Category
              <select className="field" value={category} onChange={(event) => update('category', event.target.value)}>
                <option value="">All categories</option>
                {category && !knownCategories.some(({ slug }) => slug === category) && <option value={category}>{categoryName}</option>}
                {knownCategories.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
              </select>
              {categories.loading && <span role="status" className="text-xs text-violet-700">Loading categories…</span>}
            </label>
            <fieldset>
              <legend className="mb-1 text-sm font-semibold">Price range (USD)</legend>
              <div className="grid grid-cols-2 gap-2">
                <input className="field" type="number" aria-label="Minimum price" placeholder="Min" min="0" step="0.01" value={min} onChange={(event) => update('min', event.target.value)} />
                <input className="field" type="number" aria-label="Maximum price" placeholder="Max" min="0" step="0.01" value={max} onChange={(event) => update('max', event.target.value)} />
              </div>
              {min && max && Number(min) > Number(max) && <p role="status" className="mt-2 text-xs text-violet-800">Minimum price must be lower than the maximum.</p>}
            </fieldset>
          </div>
          {categories.error && <p role="status" className="mt-3 text-xs text-violet-800">Could not load all categories. <button type="button" className="underline" onClick={categories.retry}>Retry</button></p>}
        </aside>
        <section aria-label="Product results" className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm text-violet-700">{catalog.loading ? 'Loading products…' : catalog.error ? '' : `${products.length} ${products.length === 1 ? 'product' : 'products'}`}</p>
            <label className="flex items-center gap-2 text-sm font-semibold">Sort by
              <select className="field w-auto" value={sort} onChange={(event) => update('sort', event.target.value)}>
                {Object.entries(sorts).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </div>
          {catalog.loading && <SkeletonGrid count={8} className="sm:grid-cols-3 xl:grid-cols-4" />}
          {catalog.error && <ErrorNotice message={catalog.error} retry={catalog.retry} />}
          {!catalog.loading && !catalog.error && (products.length
            ? <ProductGrid products={products.slice((page - 1) * pageSize, page * pageSize)} className="sm:grid-cols-3 xl:grid-cols-4" />
            : <EmptyState title="No products found" label="Clear search and filters">Try a different search or adjust your filters.</EmptyState>)}
          {pageCount > 1 && <nav aria-label="Product pages" className="mt-7 flex items-center justify-center gap-4">
            <button className="button-soft" type="button" disabled={page <= 1} onClick={() => update('page', page - 1)}><ChevronLeft size={16} /> Previous</button>
            <span className="text-sm font-semibold">Page {page} of {pageCount}</span>
            <button className="button-soft" type="button" disabled={page >= pageCount} onClick={() => update('page', page + 1)}>Next <ChevronRight size={16} /></button>
          </nav>}
        </section>
      </div>
    </main>
  );
}
