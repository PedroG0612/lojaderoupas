import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
  id: string;
  nome: string;
  preco: number;
  preco_promocional?: number | null;
  imagem_url?: string | null;
  tamanho: string;
  cor: string;
  quantidade: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, tamanho: string, cor: string) => void;
  updateQuantity: (id: string, tamanho: string, cor: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  total: 0,
  itemCount: 0,
});

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id && i.tamanho === item.tamanho && i.cor === item.cor
      );
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.tamanho === item.tamanho && i.cor === item.cor
            ? { ...i, quantidade: i.quantidade + item.quantidade }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const removeItem = (id: string, tamanho: string, cor: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.id === id && i.tamanho === tamanho && i.cor === cor))
    );
  };

  const updateQuantity = (id: string, tamanho: string, cor: string, qty: number) => {
    if (qty < 1) return removeItem(id, tamanho, cor);
    setItems((prev) =>
      prev.map((i) =>
        i.id === id && i.tamanho === tamanho && i.cor === cor
          ? { ...i, quantidade: qty }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const total = items.reduce(
    (sum, i) => sum + (i.preco_promocional ?? i.preco) * i.quantidade,
    0
  );

  const itemCount = items.reduce((sum, i) => sum + i.quantidade, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}
