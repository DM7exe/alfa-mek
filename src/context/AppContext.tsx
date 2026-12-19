import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem, Lang, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { DEFAULT_DELIVERY, readDeliverySettings, type DeliverySettings } from '../data/settings';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  cart: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotalHT: number;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  quoteModalOpen: boolean;
  setQuoteModalOpen: (open: boolean) => void;
  quoteSubject: string;
  openQuoteWithSubject: (subject: string) => void;
  /** Frais de livraison et ville gratuite, réglés dans l’admin. */
  delivery: DeliverySettings;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'atlasfire_cart_v1';
const LANG_STORAGE_KEY = 'atlasfire_lang_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ar' ? 'ar' : 'fr';
    } catch {
      return 'fr';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
      return parsed
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.id);
          return product ? { product, quantity: Math.max(1, item.quantity) } : null;
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');
  const [delivery, setDelivery] = useState<DeliverySettings>(DEFAULT_DELIVERY);

  useEffect(() => {
    let active = true;
    fetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; settings?: unknown } | null) => {
        if (!active || !data?.ok) return;
        setDelivery(readDeliverySettings(data.settings));
      })
      .catch(() => {
        // Les valeurs par défaut restent utilisées.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart.map((c) => ({ id: c.product.id, quantity: c.quantity })))
      );
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'fr' ? 'ar' : 'fr'));

  const addToCart = (product: Product, qty = 1) => {
    const safeQty = Math.max(1, qty);
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + safeQty } : item
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
    setCartDrawerOpen(true);
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const openQuoteWithSubject = (subject: string) => {
    setQuoteSubject(subject);
    setQuoteModalOpen(true);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalHT = cart.reduce((sum, item) => sum + item.product.priceHT * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotalHT,
        cartDrawerOpen,
        setCartDrawerOpen,
        quoteModalOpen,
        setQuoteModalOpen,
        quoteSubject,
        openQuoteWithSubject,
        delivery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
