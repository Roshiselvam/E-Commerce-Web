import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Tag, TrendingUp } from 'lucide-react';
import { ErrorNotice, SkeletonGrid } from '../components/CatalogFeedback';
import { ProductGrid, ProductImage } from '../components/ProductCards';
import { browseUrl, departments, useCatalog } from '../js/storefront';

const slides = [
  {
    label: 'The tech edit',
    title: <>Good finds.<br /><span className="text-violet-300">Great prices.</span></>,
    description: 'Explore everyday tech, useful accessories, and deals worth a look.',
    action: 'Shop best deals',
    link: browseUrl({ sort: 'discount' }),
    image: '/images/hero-headphones.png',
  },
  {
    label: 'Home & living',
    title: <>Make it<br /><span className="text-violet-300">feel like home.</span></>,
    description: 'Shop furniture for the rooms you use every day.',
    action: 'Shop furniture',
    link: browseUrl({ category: 'furniture' }),
    productId: 16,
  },
  {
    label: 'Beauty',
    title: <>Refresh your<br /><span className="text-violet-300">daily routine.</span></>,
    description: 'Browse makeup, skincare, and more.',
    action: 'Shop beauty',
    link: browseUrl({ category: 'beauty' }),
    productId: 2,
  },
];

function Hero({ products }) {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const product = products.find(({ id }) => id === slide.productId);
  const go = (offset) => setActive((current) => (current + offset + slides.length) % slides.length);

  return (
    <section className="hero relative isolate overflow-hidden rounded-2xl bg-violet-950 text-white shadow-lg shadow-violet-950/15" aria-roledescription="carousel" aria-label="Featured collections">
      <div key={active} className="hero-slide" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${slides.length}`}>
        <div className={slide.image ? 'hero-image' : 'hero-image hero-image-product'} aria-hidden="true">
          {slide.image && <img src={slide.image} alt="" fetchPriority="high" />}
          {product && <ProductImage key={product.id} src={product.thumbnail} alt="" eager className="hero-product" />}
        </div>
        <div className="hero-copy relative z-10">
          <p className="mb-4 text-xs font-bold tracking-[0.19em] text-violet-200 uppercase">{slide.label}</p>
          <h1 className="text-[clamp(2.55rem,5.1vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.065em]">{slide.title}</h1>
          <p className="mt-5 max-w-75 text-sm leading-relaxed text-violet-100 sm:text-base">{slide.description}</p>
          <Link to={slide.link} className="button-primary mt-6 inline-flex bg-white text-violet-950 hover:bg-violet-100">{slide.action} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2" aria-label="Choose a slide">
        {slides.map(({ label }, index) => (
          <button key={label} type="button" aria-label={`Show ${label}`} aria-pressed={active === index} onClick={() => setActive(index)} className="grid h-7 place-items-center px-0.5">
            <span className={`h-2 rounded-full transition-all ${active === index ? 'w-6 bg-white' : 'w-2 bg-violet-300/70 hover:bg-white'}`} />
          </button>
        ))}
      </div>
      <div className="absolute right-5 bottom-5 z-10 flex gap-2 sm:right-7">
        <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className="hero-arrow"><ChevronLeft size={18} aria-hidden="true" /></button>
        <button type="button" aria-label="Next slide" onClick={() => go(1)} className="hero-arrow"><ChevronRight size={18} aria-hidden="true" /></button>
      </div>
    </section>
  );
}

function selectCollection(products, key) {
  const ranked = [...products].filter((item) => item.stock > 0).sort((a, b) => b[key] - a[key]);
  const categories = new Set();
  const unique = ranked.filter(({ category }) => {
    if (categories.has(category)) return false;
    categories.add(category);
    return true;
  });
  return unique.slice(0, 5);
}

function Collection({ title, icon: Icon, sort, catalog, products }) {
  const columns = 'md:grid-cols-3 lg:grid-cols-5';
  return (
    <section>
      <div className="section-heading flex-wrap">
        <h2 className="flex items-center gap-2.5"><Icon className="text-violet-600" size={23} aria-hidden="true" />{title}</h2>
        <Link to={browseUrl({ sort })} className="text-link">View all <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      {catalog.loading && <SkeletonGrid className={columns} />}
      {catalog.error && <ErrorNotice message={catalog.error} retry={catalog.retry} />}
      {!catalog.loading && !catalog.error && <ProductGrid products={products} className={columns} />}
    </section>
  );
}

export function HomePage() {
  const catalog = useCatalog('?limit=0&select=id,title,category,price,discountPercentage,rating,stock,thumbnail');
  const products = catalog.data?.products || [];

  return (
    <main id="main-content" className="shell grid gap-9 py-5 sm:gap-10 sm:py-7 lg:py-8">
      <Hero products={products} />
      <section>
        <div className="section-heading">
          <h2>Shop by Category</h2>
          <Link to="/products" className="text-link">All categories <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {departments.map(({ slug, name, icon: Icon }) => (
            <Link key={slug} to={browseUrl({ category: slug })} className="surface group flex min-h-27 flex-col items-center justify-center gap-2.5 px-2 py-3 text-center text-sm font-bold transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">
              <span className="grid size-11 place-items-center rounded-full bg-violet-100 text-violet-700 transition group-hover:bg-violet-200"><Icon size={21} aria-hidden="true" /></span>
              {name}
            </Link>
          ))}
        </div>
      </section>
      <Collection title="Best Deals" icon={Tag} sort="discount" catalog={catalog} products={selectCollection(products, 'discountPercentage')} />
      <Collection title="Top Rated" icon={TrendingUp} sort="rating" catalog={catalog} products={selectCollection(products, 'rating')} />
    </main>
  );
}
