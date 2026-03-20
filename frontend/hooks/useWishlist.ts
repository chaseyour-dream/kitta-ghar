'use client';
import { useState, useEffect, useCallback } from 'react';

export interface WishlistItem {
  property_id: string;
  title: string;
  price: string;
  area: string;
  city: string;
  image: string | null;
  purpose: 'sale' | 'rent';
  property_type: string;
  rent_per_month?: string;
}

const KEY = 'lalpurja_wishlist';

export function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch { /* ignore */ }
  }, []);

  function save(next: WishlistItem[]) {
    setItems(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  const toggle = useCallback((item: WishlistItem) => {
    setItems(prev => {
      const exists = prev.some(i => i.property_id === item.property_id);
      const next = exists
        ? prev.filter(i => i.property_id !== item.property_id)
        : [...prev, item];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isWishlisted = useCallback((property_id: string) => {
    return items.some(i => i.property_id === property_id);
  }, [items]);

  const remove = useCallback((property_id: string) => {
    setItems(prev => {
      const next = prev.filter(i => i.property_id !== property_id);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { items, toggle, isWishlisted, remove };
}
