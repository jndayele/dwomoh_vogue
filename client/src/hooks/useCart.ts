import { useState, useCallback } from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: number;
  color: string;
  width: string | null;
  quantity: number;
}

const getStoredCart = (): CartItem[] => {
  try {
    return JSON.parse(localStorage.getItem("dv_cart") || "[]");
  } catch {
    return [];
  }
};

const getStoredItems = (key: string): number[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => getStoredCart());
  const [wishlistItems, setWishlistItems] = useState<number[]>(() => getStoredItems("dv_wishlist"));

  const addToCart = useCallback((item: CartItem | number) => {
    if (typeof item === "number") {
      // Simple add by id (legacy support from Phase 1 Quick Add)
      setCartItems((prev) => {
        const simple: CartItem = { id: item, name: "", price: 0, image: "", size: 0, color: "", width: null, quantity: 1 };
        const next = [...prev, simple];
        localStorage.setItem("dv_cart", JSON.stringify(next));
        return next;
      });
      return;
    }
    setCartItems((prev) => {
      const existing = prev.findIndex(
        (c) => c.id === item.id && c.size === item.size && c.color === item.color && c.width === item.width
      );
      let next: CartItem[];
      if (existing >= 0) {
        next = prev.map((c, i) => (i === existing ? { ...c, quantity: c.quantity + item.quantity } : c));
      } else {
        next = [...prev, item];
      }
      localStorage.setItem("dv_cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const removeFromCart = useCallback((id: number, size: number, color: string) => {
    setCartItems((prev) => {
      const next = prev.filter((c) => !(c.id === id && c.size === size && c.color === color));
      localStorage.setItem("dv_cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQuantity = useCallback((id: number, size: number, color: string, qty: number) => {
    setCartItems((prev) => {
      const next = prev.map((c) =>
        c.id === id && c.size === size && c.color === color ? { ...c, quantity: qty } : c
      );
      localStorage.setItem("dv_cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    localStorage.setItem("dv_cart", "[]");
  }, []);

  const toggleWishlist = useCallback((id: number) => {
    setWishlistItems((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("dv_wishlist", JSON.stringify(next));
      return next;
    });
  }, []);

  const isInWishlist = useCallback((id: number) => wishlistItems.includes(id), [wishlistItems]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cartItems,
    wishlistItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    cartCount,
    wishlistCount: wishlistItems.length,
  };
};
