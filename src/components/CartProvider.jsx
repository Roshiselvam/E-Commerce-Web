import { useEffect, useState } from 'react';
import { CartContext } from '../js/cart-context';

const storageKey = 'violet-market.cart.v1';

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved)
      ? saved.filter(({ product, quantity } = {}) => Number.isInteger(product?.id) && Number.isInteger(quantity) && quantity > 0)
      : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // The cart remains usable during this session if browser storage is unavailable.
    }
  }, [items]);

  function add(product) {
    if (product.stock < 1) return;
    setItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (!existing) return [...current, { product, quantity: 1 }];
      return current.map((item) => item.product.id === product.id
        ? { product, quantity: Math.min(item.quantity + 1, product.stock) }
        : item);
    });
  }

  function changeQuantity(id, delta) {
    setItems((current) => current.map((item) => item.product.id === id
      ? { ...item, quantity: Math.min(item.product.stock, Math.max(1, item.quantity + delta)) }
      : item));
  }

  function remove(id) {
    setItems((current) => current.filter((item) => item.product.id !== id));
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <CartContext.Provider value={{ items, count, add, changeQuantity, remove, clear: () => setItems([]) }}>
      {children}
    </CartContext.Provider>
  );
}

