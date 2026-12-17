import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  CartLine,
  CourierSpeed,
  DeliveryAddress,
  LanguageCode,
  RegionCode,
} from "../types/catalog";
import {
  addCartLine,
  getCartQuantity,
  removeCartLine,
  setCartLineQuantity,
} from "../utils/cart";

export type ThemeMode = "light" | "dark";

interface CommerceState {
  cart: CartLine[];
  wishlist: string[];
  searchHistory: string[];
  priceAlerts: string[];
  region: RegionCode;
  language: LanguageCode;
  theme: ThemeMode;
  courierSpeed: CourierSpeed;
  promoApplied: boolean;
  deliveryAddress: DeliveryAddress | null;
  lastDemoCheckout: string | null;
  addToCart: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  togglePriceAlert: (productId: string) => void;
  recordSearch: (query: string) => void;
  clearSearchHistory: () => void;
  setRegion: (region: RegionCode) => void;
  setLanguage: (language: LanguageCode) => void;
  toggleTheme: () => void;
  setCourierSpeed: (speed: CourierSpeed) => void;
  setPromoApplied: (applied: boolean) => void;
  saveDeliveryAddress: (address: DeliveryAddress) => void;
  setLastDemoCheckout: (reference: string) => void;
}

export const useCommerceStore = create<CommerceState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      searchHistory: [],
      priceAlerts: [],
      region: "US",
      language: "en",
      theme: "light",
      courierSpeed: "express",
      promoApplied: false,
      deliveryAddress: null,
      lastDemoCheckout: null,
      addToCart: (productId, quantity) =>
        set((state) => ({
          cart: addCartLine(state.cart, productId, quantity),
        })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          cart: setCartLineQuantity(state.cart, productId, quantity),
        })),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: removeCartLine(state.cart, productId),
        })),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      togglePriceAlert: (productId) =>
        set((state) => ({
          priceAlerts: state.priceAlerts.includes(productId)
            ? state.priceAlerts.filter((id) => id !== productId)
            : [...state.priceAlerts, productId],
        })),
      recordSearch: (rawQuery) => {
        const query = rawQuery.trim();
        if (!query) return;
        set((state) => ({
          searchHistory: [
            query,
            ...state.searchHistory.filter(
              (item) => item.toLocaleLowerCase() !== query.toLocaleLowerCase(),
            ),
          ].slice(0, 8),
        }));
      },
      clearSearchHistory: () => set({ searchHistory: [] }),
      setRegion: (region) => set({ region }),
      setLanguage: (language) => set({ language }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setCourierSpeed: (courierSpeed) => set({ courierSpeed }),
      setPromoApplied: (promoApplied) => set({ promoApplied }),
      saveDeliveryAddress: (deliveryAddress) => set({ deliveryAddress }),
      setLastDemoCheckout: (lastDemoCheckout) => set({ lastDemoCheckout }),
    }),
    {
      name: "nexora-react-demo",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        searchHistory: state.searchHistory,
        priceAlerts: state.priceAlerts,
        region: state.region,
        language: state.language,
        theme: state.theme,
        courierSpeed: state.courierSpeed,
        promoApplied: state.promoApplied,
        deliveryAddress: state.deliveryAddress,
        lastDemoCheckout: state.lastDemoCheckout,
      }),
    },
  ),
);

export const selectCartCount = (state: CommerceState) =>
  getCartQuantity(state.cart);
