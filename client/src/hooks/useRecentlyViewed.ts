import { useState, useCallback } from "react";

const STORAGE_KEY = "recently_viewed";
const MAX_ITEMS = 6;

export function useRecentlyViewed() {
  const [items, setItems] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const addProduct = useCallback((id: number) => {
    setItems((prev) => {
      const filtered = prev.filter((x) => x !== id);
      const next = [id, ...filtered].slice(0, MAX_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recentlyViewed: items, addProduct };
}
