'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { productOf } from '@/data/products';
import { clearStore, getAll, getOne, remove, save, seedDatabase } from '@/lib/db';

const AtelierContext = createContext(null);

export function AtelierProvider({ children }) {
  const [cartRows, setCartRows] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [orders, setOrders] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [user, setUser] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('atelier-user');
      if (saved) setUser(JSON.parse(saved));
    } catch {
      // ignore unreadable session
    }
  }, []);

  const signIn = useCallback((account) => {
    setUser(account);
    setLoginOpen(false);
    try {
      window.localStorage.setItem('atelier-user', JSON.stringify(account));
    } catch {
      // storage may be blocked, session stays in memory
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem('atelier-user');
    } catch {
      // nothing to clear
    }
  }, []);

  const refreshAll = useCallback(async () => {
    const [cart, wishlist, orderList, subscriberList] = await Promise.all([
      getAll('cart'),
      getAll('wishlist'),
      getAll('orders'),
      getAll('subscribers'),
    ]);
    setCartRows(cart);
    setWishlistIds(wishlist.map((item) => item.id));
    setOrders(orderList);
    setSubscribers(subscriberList);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await seedDatabase();
        if (active) {
          await refreshAll();
          setIsReady(true);
        }
      } catch (error) {
        console.error('Matcha Atelier IndexedDB init failed:', error);
        if (active) setIsReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [refreshAll]);

  const cartItems = useMemo(
    () => cartRows.map((row) => ({ ...row, product: productOf(row.id) })),
    [cartRows]
  );

  const cartCount = useMemo(
    () => cartRows.reduce((total, row) => total + (row.qty || 0), 0),
    [cartRows]
  );

  const addToCart = useCallback(
    async (id, size = 'Freesize', qty = 1) => {
      if (!user) {
        setLoginOpen(true);
        showToast('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng');
        return false;
      }
      const key = `${id}:${size}`;
      const current = await getOne('cart', key);
      await save('cart', { key, id, size, qty: (current?.qty || 0) + qty });
      await refreshAll();
      showToast(`Đã thêm ${productOf(id).name} vào giỏ hàng`);
      return true;
    },
    [refreshAll, showToast, user]
  );

  const updateCartQty = useCallback(
    async (key, delta) => {
      const current = await getOne('cart', key);
      if (!current) return;
      const nextQty = Math.max(1, (current.qty || 1) + delta);
      await save('cart', { ...current, qty: nextQty });
      await refreshAll();
    },
    [refreshAll]
  );

  const removeFromCart = useCallback(
    async (key) => {
      await remove('cart', key);
      await refreshAll();
      showToast('Đã xóa sản phẩm khỏi giỏ hàng');
    },
    [refreshAll, showToast]
  );

  const toggleWishlist = useCallback(
    async (id) => {
      const existing = await getOne('wishlist', id);
      if (existing) {
        await remove('wishlist', id);
        showToast('Đã bỏ khỏi danh sách yêu thích');
      } else {
        await save('wishlist', { id, addedAt: Date.now() });
        showToast('Đã lưu vào danh sách yêu thích');
      }
      await refreshAll();
      return !existing;
    },
    [refreshAll, showToast]
  );

  const placeOrder = useCallback(
    async ({ customer, phone, email, method, total, items }) => {
      const order = {
        id: `MA-${Date.now().toString().slice(-6)}`,
        createdAt: Date.now(),
        customer,
        phone,
        email,
        method,
        total,
        items,
      };
      await save('orders', order);
      await clearStore('cart');
      await refreshAll();
      return order;
    },
    [refreshAll]
  );

  const addSubscriber = useCallback(
    async (email) => {
      const cleanEmail = email.trim();
      if (!cleanEmail) return;
      await save('subscribers', { id: cleanEmail, email: cleanEmail, createdAt: Date.now() });
      await refreshAll();
      showToast('Cảm ơn bạn! Email đã được lưu để nhận ưu đãi.');
    },
    [refreshAll, showToast]
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      wishlistIds,
      orders,
      subscribers,
      isReady,
      user,
      loginOpen,
      signIn,
      signOut,
      openLogin: () => setLoginOpen(true),
      closeLogin: () => setLoginOpen(false),
      addToCart,
      updateCartQty,
      removeFromCart,
      toggleWishlist,
      placeOrder,
      addSubscriber,
      showToast,
    }),
    [
      cartItems,
      cartCount,
      wishlistIds,
      orders,
      subscribers,
      isReady,
      addToCart,
      updateCartQty,
      removeFromCart,
      toggleWishlist,
      placeOrder,
      addSubscriber,
      showToast,
      user,
      loginOpen,
      signIn,
      signOut,
    ]
  );

  return (
    <AtelierContext.Provider value={value}>
      {children}
      {toastMessage ? (
        <div
          role="status"
          className="fixed left-1/2 bottom-6 -translate-x-1/2 z-[9999] px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant shadow-xl font-body-sm text-body-sm font-medium"
        >
          {toastMessage}
        </div>
      ) : null}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error('useAtelier must be used within AtelierProvider');
  }
  return ctx;
}
