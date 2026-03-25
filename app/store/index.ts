"use client";

import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

/* ─── Cart Types ─── */
export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  color?: string;
  size?: string;
  quantity: number;
  slug: string;
}

/* ─── Cart Slice ─── */
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [] as CartItem[],
    isOpen: false,
  },
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(
        (i) =>
          i.id === action.payload.id &&
          i.color === action.payload.color &&
          i.size === action.payload.size
      );
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<{ id: number; color?: string; size?: string }>) {
      state.items = state.items.filter(
        (i) =>
          !(i.id === action.payload.id &&
            i.color === action.payload.color &&
            i.size === action.payload.size)
      );
    },
    updateQuantity(
      state,
      action: PayloadAction<{ id: number; color?: string; size?: string; quantity: number }>
    ) {
      const item = state.items.find(
        (i) =>
          i.id === action.payload.id &&
          i.color === action.payload.color &&
          i.size === action.payload.size
      );
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
    clearCart(state) {
      state.items = [];
    },
    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },
    setCartOpen(state, action: PayloadAction<boolean>) {
      state.isOpen = action.payload;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart, setCartOpen } =
  cartSlice.actions;

/* ─── UI Slice ─── */
const uiSlice = createSlice({
  name: "ui",
  initialState: {
    searchOpen: false,
    mobileMenuOpen: false,
  },
  reducers: {
    toggleSearch(state) {
      state.searchOpen = !state.searchOpen;
    },
    setSearchOpen(state, action: PayloadAction<boolean>) {
      state.searchOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
  },
});

export const { toggleSearch, setSearchOpen, toggleMobileMenu, setMobileMenuOpen } = uiSlice.actions;

/* ─── Store ─── */
export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    ui: uiSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/* ─── Selectors ─── */
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectIsCartOpen = (state: RootState) => state.cart.isOpen;
