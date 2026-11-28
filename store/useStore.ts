"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Currency } from "@/lib/format";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  priceUSD: number;
  priceINR: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface ClientProfile {
  name: string;
  email: string;
  tier: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "accent";
  actionLabel?: string;
}

export interface FlyOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface FlyCartAnimation {
  id: string;
  image: string;
  origin: FlyOriginRect;
}

interface AddToCartOptions {
  openDrawer?: boolean;
  flyOrigin?: FlyOriginRect | null;
}

interface MaisonStore {
  cart: CartItem[];
  wishlist: string[];
  currency: Currency;
  theme: "dark" | "light";
  user: ClientProfile | null;
  addresses: SavedAddress[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toasts: ToastMessage[];
  flyAnimations: FlyCartAnimation[];
  cartBounceKey: number;

  addToCart: (
    item: Omit<CartItem, "quantity">,
    quantity?: number,
    options?: AddToCartOptions
  ) => void;
  removeFlyAnimation: (id: string) => void;
  triggerCartBounce: () => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number
  ) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string, productName?: string) => void;
  setCurrency: (currency: Currency) => void;
  toggleTheme: () => void;
  setTheme: (theme: "dark" | "light") => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;

  login: (name: string, email: string) => void;
  logout: () => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  pushToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_DEMO_ADDRESS: SavedAddress = {
  id: "addr-demo-1",
  label: "Primary Residence",
  firstName: "Aarav",
  lastName: "Mehta",
  phone: "+91 98201 44120",
  street: "18 Carmichael Road, Malabar Hill",
  city: "Mumbai",
  state: "Maharashtra",
  postalCode: "400026",
  country: "India",
  isDefault: true,
};

export const useMaisonStore = create<MaisonStore>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      currency: "INR",
      theme: "light",
      user: null,
      addresses: [DEFAULT_DEMO_ADDRESS],
      isCartOpen: false,
      isSearchOpen: false,
      toasts: [],
      flyAnimations: [],
      cartBounceKey: 0,

      addToCart: (item, quantity = 1, options) => {
        const current = get().cart;
        const idx = current.findIndex(
          (i) =>
            i.productId === item.productId &&
            i.size === item.size &&
            i.color === item.color
        );

        const updatedCart =
          idx > -1
            ? current.map((entry, i) =>
                i === idx
                  ? { ...entry, quantity: entry.quantity + quantity }
                  : entry
              )
            : [...current, { ...item, quantity }];

        const flyOrigin = options?.flyOrigin;
        const flyId = flyOrigin
          ? `fly-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
          : null;

        set((state) => ({
          cart: updatedCart,
          isCartOpen: options?.openDrawer ? true : state.isCartOpen,
          flyAnimations:
            flyId && flyOrigin
              ? [
                  ...state.flyAnimations,
                  { id: flyId, image: item.image, origin: flyOrigin },
                ]
              : state.flyAnimations,
          cartBounceKey: flyOrigin ? state.cartBounceKey : state.cartBounceKey + 1,
        }));

        get().pushToast({
          title: "Added to NEUKVANE Bag",
          description: `${item.name} — ${item.color} / ${item.size}`,
          variant: "accent",
          actionLabel: "View Bag",
        });
      },

      removeFlyAnimation: (id) =>
        set((state) => ({
          flyAnimations: state.flyAnimations.filter((f) => f.id !== id),
        })),

      triggerCartBounce: () =>
        set((state) => ({ cartBounceKey: state.cartBounceKey + 1 })),

      removeFromCart: (productId, size, color) => {
        set((state) => ({
          cart: state.cart.filter(
            (i) =>
              !(
                i.productId === productId &&
                i.size === size &&
                i.color === color
              )
          ),
        }));
      },

      updateQuantity: (productId, size, color, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size, color);
          return;
        }
        set((state) => ({
          cart: state.cart.map((i) =>
            i.productId === productId && i.size === size && i.color === color
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId, productName) => {
        const exists = get().wishlist.includes(productId);
        set((state) => ({
          wishlist: exists
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
        get().pushToast({
          title: exists ? "Removed from Saved Pieces" : "Saved to Wishlist",
          description: productName,
        });
      },

      setCurrency: (currency) => set({ currency }),

      toggleTheme: () => {
        const next = get().theme === "dark" ? "light" : "dark";
        set({ theme: next });
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("data-theme", next);
        }
      },

      setTheme: (theme) => {
        set({ theme });
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("data-theme", theme);
        }
      },

      setCartOpen: (isCartOpen) => set({ isCartOpen }),
      setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),

      login: (name, email) => {
        const cleanName = name.trim() || email.split("@")[0] || "Client";
        set({
          user: {
            name: cleanName,
            email: email.trim(),
            tier: "Private Archive Member",
          },
        });
        get().pushToast({
          title: "Welcome to NEUKVANE",
          description: `Signed in as ${cleanName}`,
          variant: "accent",
        });
      },

      logout: () => {
        set({ user: null });
        get().pushToast({
          title: "Signed Out",
          description: "Your local bag and saved pieces remain preserved.",
        });
      },

      addAddress: (address) => {
        const id = `addr-${Date.now()}`;
        set((state) => {
          const existing = address.isDefault
            ? state.addresses.map((a) => ({ ...a, isDefault: false }))
            : state.addresses;
          return {
            addresses: [...existing, { ...address, id }],
          };
        });
        get().pushToast({
          title: "Delivery Address Saved",
          description: `${address.label} — ${address.city}`,
          variant: "accent",
        });
      },

      removeAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        }));
      },

      setDefaultAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        }));
        get().pushToast({
          title: "Default Address Updated",
        });
      },

      pushToast: (toast) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id }],
        }));
        setTimeout(() => {
          get().dismissToast(id);
        }, 3600);
      },

      dismissToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: "neukvane-storage-v2",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        currency: state.currency,
        theme: state.theme,
        user: state.user,
        addresses: state.addresses,
      }),
    }
  )
);
