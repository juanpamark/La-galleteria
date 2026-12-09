import React, { useEffect, useMemo, useState } from 'react';
import {
  BOGOTA_LOCALIDADES,
  NEW_YORK_COOKIES,
  type Product,
  type SuperCombo,
} from '../data/catalog';
import {
  type CartItem,
  type CustomerDetails,
  getCartSubtotal,
  getCartTotalUnits,
  getGalletortaPrice,
  getHasNonCookieAnchor,
  getTotalCookieCount,
} from '../types/order';
import { StoreContext, type StoreContextValue } from './store';

const STORAGE_KEY = 'la-galleteria-cart-v2';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    localidad: BOGOTA_LOCALIDADES[0],
    barrio: '',
    address: '',
    notes: '',
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  const addProduct = (product: Product, quantity = 1) => {
    const key = `product:${product.id}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          kind: 'product',
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          unitPrice: product.price,
          quantity,
          image: product.image,
          isCookie: product.category === 'cookie',
        },
      ];
    });
    showToast(
      quantity > 1
        ? `Agregaste ${quantity} × ${product.name}`
        : `Agregaste ${product.name} a tu bolsa`
    );
  };

  const adjustProductQuantity = (productId: string, delta: number) => {
    const key = `product:${productId}`;
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const addCombo = (combo: SuperCombo, flavors: Record<string, number>) => {
    const sortedSignature = Object.entries(flavors)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v}`)
      .join('|');
    const key = `combo:${combo.id}:${sortedSignature}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          kind: 'combo',
          key,
          comboId: combo.id,
          name: combo.name,
          count: combo.count,
          unitPrice: combo.price,
          quantity: 1,
          flavors: { ...flavors },
        },
      ];
    });
    showToast(`${combo.name} agregado a tu bolsa`);
  };

  const addGalletorta = (flavor: string, extraFilling: boolean, quantity = 1) => {
    const key = `galletorta:${flavor}:${extraFilling ? 'extra' : 'std'}`;
    const unitPrice = getGalletortaPrice(extraFilling);
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          kind: 'galletorta',
          key,
          flavor,
          extraFilling,
          unitPrice,
          quantity,
        },
      ];
    });
    showToast(`Galletorta (${flavor}) agregada a tu bolsa`);
  };

  const quickAddCookieById = (cookieId: string) => {
    const found = NEW_YORK_COOKIES.find((c) => c.id === cookieId);
    if (found) addProduct(found, 1);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeCartItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const updateCustomer = (patch: Partial<CustomerDetails>) => {
    setCustomer((prev) => ({ ...prev, ...patch }));
  };

  const productQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      if (item.kind === 'product') {
        map[item.productId] = item.quantity;
      }
    }
    return map;
  }, [cart]);

  const totalUnits = getCartTotalUnits(cart);
  const subtotal = getCartSubtotal(cart);
  const totalCookies = getTotalCookieCount(cart);
  const hasAnchor = getHasNonCookieAnchor(cart);
  const needsMoreCookies = cart.length > 0 && !hasAnchor && totalCookies < 3;
  const cookiesMissing = Math.max(0, 3 - totalCookies);

  const value: StoreContextValue = {
    cart,
    customer,
    drawerOpen,
    toast,
    totalUnits,
    subtotal,
    totalCookies,
    needsMoreCookies,
    cookiesMissing,
    productQuantities,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    addProduct,
    adjustProductQuantity,
    addCombo,
    addGalletorta,
    quickAddCookieById,
    updateCartQty,
    removeCartItem,
    updateCustomer,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};
