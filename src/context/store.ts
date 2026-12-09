import { createContext, useContext } from 'react';
import type { Product, SuperCombo } from '../data/catalog';
import type { CartItem, CustomerDetails } from '../types/order';

export interface StoreContextValue {
  cart: CartItem[];
  customer: CustomerDetails;
  drawerOpen: boolean;
  toast: string | null;
  totalUnits: number;
  subtotal: number;
  totalCookies: number;
  needsMoreCookies: boolean;
  cookiesMissing: number;
  productQuantities: Record<string, number>;
  openDrawer: () => void;
  closeDrawer: () => void;
  addProduct: (product: Product, quantity?: number) => void;
  adjustProductQuantity: (productId: string, delta: number) => void;
  addCombo: (combo: SuperCombo, flavors: Record<string, number>) => void;
  addGalletorta: (flavor: string, extraFilling: boolean, quantity?: number) => void;
  quickAddCookieById: (cookieId: string) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  updateCustomer: (patch: Partial<CustomerDetails>) => void;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
