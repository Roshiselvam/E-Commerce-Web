import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ErrorNotice } from '../components/CatalogFeedback';
import { AddButton, ProductImage, Rating } from '../components/ProductCards';
import { browseUrl, formatPrice, price, useCatalog } from '../js/storefront';

function ProductDetails({ product }) {
  const [activeImage, setActiveImage] = useState(0);
  const navigate = useNavigate();
  const images = product.images?.length ? product.images : [product.thumbnail];
  const discount = Math.round(product.discountPercentage || 0);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="surface p-4 sm:p-6">
        <div className="grid min-h-72 place-items-center rounded-xl bg-violet-50 p-4 sm:min-h-96">
          <ProductImage key={images[activeImage]} src={images[activeImage]} alt={`${product.title}, view ${activeImage + 1}`} className="h-64 w-full object-contain sm:h-88" eager />
        </div>
        {images.length > 1 && <div className="mt-4 flex flex-wrap gap-2" aria-label="Product gallery">
          {images.map((src, index) => <button key={src} type="button" aria-label={`View product image ${index + 1}`} aria-pressed={activeImage === index} onClick={() => setActiveImage(index)} className={`size-16 rounded-lg border-2 bg-violet-50 p-1.5 transition hover:border-violet-500 ${activeImage === index ? 'border-violet-600' : 'border-violet-100'}`}>
            <ProductImage src={src} alt="" className="size-full object-contain" />
          </button>)}
        </div>}
      </div>
      <div className="surface flex flex-col items-start gap-4 p-5 sm:p-8">
        <Link to={browseUrl({ category: product.category })} className="text-link capitalize">{product.category.replaceAll('-', ' ')}</Link>
        <h1 className="page-title">{product.title}</h1>
        <Rating value={product.rating} count={product.reviews?.length} />
        <div className="flex flex-wrap items-center gap-3">
          <strong className="text-3xl tracking-tight">{formatPrice(price(product))}</strong>
          {discount > 0 && <><del className="text-violet-600">{formatPrice(Math.round(product.price * 100))}</del><span className="rounded-md bg-violet-100 px-2 py-1 text-xs font-bold text-violet-700">{discount}% off</span></>}
        </div>
        <p className="leading-relaxed text-violet-800">{product.description}</p>
        <p className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-semibold text-violet-800">{product.stock > 0 ? `In stock · ${product.stock} available` : 'Out of stock'}</p>
        <div className="mt-2 grid w-full gap-3 sm:grid-cols-2">
          <AddButton product={product} />
          <button type="button" className="button-soft" disabled={product.stock <= 0} onClick={() => navigate('/checkout', { state: { buyNow: product } })}>Buy Now <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}

export function ProductDetailsPage() {
  const { id } = useParams();
  const item = useCatalog(`/${encodeURIComponent(id)}`);
  return (
    <main id="main-content" className="shell py-7 sm:py-10">
      <Link to="/products" className="text-link mb-5 inline-flex"><ArrowLeft size={16} aria-hidden="true" /> All products</Link>
      {item.loading && <div role="status" aria-label="Loading product details" className="grid gap-5 motion-safe:animate-pulse lg:grid-cols-2"><div className="surface min-h-72 bg-violet-100" /><div className="surface min-h-72 bg-violet-100" /></div>}
      {item.error && <ErrorNotice message={item.error} retry={item.retry} />}
      {item.data && <ProductDetails key={item.data.id} product={item.data} />}
    </main>
  );
}
