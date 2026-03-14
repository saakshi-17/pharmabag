"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, CartItem, User } from "@pharmabag/utils";

interface AuthStore { user: User | null; isAuth: boolean; setUser: (u: User | null) => void; logout: () => void; }
export const useAuth = create<AuthStore>()(persist((set) => ({
  user: null, isAuth: false,
  setUser: (user) => set({ user, isAuth: !!user }),
  logout: () => set({ user: null, isAuth: false }),
}), { name: "pb-buyer-auth" }));

interface CartStore {
  items: CartItem[]; isOpen: boolean;
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  update: (id: string, qty: number) => void;
  clear: () => void;
  open: () => void; close: () => void; toggle: () => void;
}
export const useCart = create<CartStore>()(persist((set, get) => ({
  items: [], isOpen: false,
  add: (p, qty = 1) => set((s) => {
    const ex = s.items.find((i) => i.product.id === p.id);
    return ex ? { items: s.items.map((i) => i.product.id === p.id ? { ...i, quantity: i.quantity + qty } : i) }
      : { items: [...s.items, { product: p, quantity: qty }] };
  }),
  remove: (id) => set((s) => ({ items: s.items.filter((i) => i.product.id !== id) })),
  update: (id, qty) => { if (qty <= 0) { get().remove(id); return; } set((s) => ({ items: s.items.map((i) => i.product.id === id ? { ...i, quantity: qty } : i) })); },
  clear: () => set({ items: [] }),
  open: () => set({ isOpen: true }), close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
}), { name: "pb-buyer-cart" }));

// Computed cart selectors
export const cartCount = () => useCart.getState().items.reduce((s, i) => s + i.quantity, 0);
export const cartSubtotal = () => useCart.getState().items.reduce((s, i) => s + i.product.mrp * i.quantity, 0);
export const cartDiscount = () => useCart.getState().items.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.quantity, 0);
export const cartTotal = () => cartSubtotal() - cartDiscount();

interface UIStore { menu: boolean; search: boolean; toggleMenu: () => void; toggleSearch: () => void; }
export const useUI = create<UIStore>()((set) => ({
  menu: false, search: false,
  toggleMenu: () => set((s) => ({ menu: !s.menu })),
  toggleSearch: () => set((s) => ({ search: !s.search })),
}));
