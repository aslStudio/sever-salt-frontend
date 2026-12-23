import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

interface CartItem {
  productId: string;
  weight: string;
  qty: number;
}

interface CartValue {
  items: CartItem[];
  count: number;
  add: (productId: string, weight: string) => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = useCallback((productId: string, weight: string) => {
    setItems((prev) => {
      const found = prev.find((i) => i.productId === productId && i.weight === weight);
      if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { productId, weight, qty: 1 }];
    });
  }, []);

  const value = useMemo(
    () => ({ items, add, count: items.reduce((sum, i) => sum + i.qty, 0) }),
    [items, add],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
