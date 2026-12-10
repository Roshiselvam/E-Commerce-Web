import { useEffect, useState } from 'react';
import { Armchair, Dumbbell, Laptop, Shirt, Smartphone, Sparkles } from 'lucide-react';

export const departments = [
  { slug: 'smartphones', name: 'Smartphones', icon: Smartphone },
  { slug: 'furniture', name: 'Furniture', icon: Armchair },
  { slug: 'mens-shirts', name: 'Men’s Shirts', icon: Shirt },
  { slug: 'beauty', name: 'Beauty', icon: Sparkles },
  { slug: 'sports-accessories', name: 'Sports & Fitness', icon: Dumbbell },
  { slug: 'laptops', name: 'Computers', icon: Laptop },
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const price = (product) => Math.round(product.price * (100 - (product.discountPercentage || 0)));
export const formatPrice = (cents) => money.format(cents / 100);
export const totalPrice = (items) => items.reduce((sum, item) => sum + price(item.product) * item.quantity, 0);

export function browseUrl(params = {}) {
  const query = new URLSearchParams(params).toString();
  return query ? `/products?${query}` : '/products';
}

export function useCatalog(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = AbortSignal.timeout(12000);
    const signal = AbortSignal.any([controller.signal, timeout]);

    async function load() {
      try {
        const response = await fetch(`https://dummyjson.com/products${path}`, { signal });
        if (!response.ok) {
          throw new Error(response.status === 404 ? 'This product could not be found.' : 'The catalog is temporarily unavailable.');
        }
        const data = await response.json();
        if (!controller.signal.aborted) setResult({ path, attempt, data });
      } catch (error) {
        if (controller.signal.aborted) return;
        const message = timeout.aborted || error instanceof TypeError
          ? 'Could not reach the catalog. Check your connection and try again.'
          : error.message;
        setResult({ path, attempt, error: message });
      }
    }

    load();
    return () => controller.abort();
  }, [path, attempt]);

  const current = result?.path === path && result.attempt === attempt ? result : null;
  return { data: current?.data, error: current?.error, loading: !current, retry: () => setAttempt((value) => value + 1) };
}
