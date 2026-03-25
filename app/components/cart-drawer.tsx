"use client";

import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { formatCurrency } from "@/app/lib/utils";
import {
  useAppDispatch,
  useAppSelector,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  selectIsCartOpen,
  setCartOpen,
  removeFromCart,
  updateQuantity,
} from "@/app/store";

export function CartDrawer() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const count = useAppSelector(selectCartCount);
  const isOpen = useAppSelector(selectIsCartOpen);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-50 animate-fade-in"
        onClick={() => dispatch(setCartOpen(false))}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-border z-50 flex flex-col shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-cyber" />
            <h2 className="font-display font-bold text-lg">Cart ({count})</h2>
          </div>
          <button
            onClick={() => dispatch(setCartOpen(false))}
            className="h-8 w-8 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="font-semibold text-lg">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Start shopping to fill it up!
              </p>
              <Link
                href="/products"
                onClick={() => dispatch(setCartOpen(false))}
                className="mt-4 px-6 py-2.5 rounded-lg bg-cyber-gradient text-white font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Browse Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.color}-${item.size}`}
                  className="flex gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  {/* Thumbnail placeholder */}
                  <div className="w-20 h-20 rounded-lg bg-muted shrink-0 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-linear-to-br from-secondary to-muted flex items-center justify-center">
                      <span className="text-2xl opacity-50">📦</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => dispatch(setCartOpen(false))}
                      className="text-sm font-medium hover:text-cyber transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-2 mt-0.5">
                      {item.color && (
                        <span className="text-xs text-muted-foreground">
                          {item.color}
                        </span>
                      )}
                      {item.size && (
                        <span className="text-xs text-muted-foreground">
                          · {item.size}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-display font-semibold text-sm text-cyber">
                        {formatCurrency(item.price)}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                color: item.color,
                                size: item.size,
                                quantity: item.quantity - 1,
                              }),
                            )
                          }
                          className="h-7 w-7 rounded bg-muted hover:bg-border flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                color: item.color,
                                size: item.size,
                                quantity: item.quantity + 1,
                              }),
                            )
                          }
                          className="h-7 w-7 rounded bg-muted hover:bg-border flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      dispatch(
                        removeFromCart({
                          id: item.id,
                          color: item.color,
                          size: item.size,
                        }),
                      )
                    }
                    className="self-start h-6 w-6 rounded hover:bg-destructive/20 hover:text-destructive flex items-center justify-center transition-colors shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Subtotal</span>
              <span className="font-display font-bold text-lg">
                {formatCurrency(total)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Shipping and taxes calculated at checkout.
            </p>
            <Link
              href="/checkout"
              onClick={() => dispatch(setCartOpen(false))}
              className="block w-full py-3 rounded-lg bg-cyber-gradient text-white font-semibold text-sm text-center hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={() => dispatch(setCartOpen(false))}
              className="block w-full py-3 rounded-lg bg-secondary text-foreground font-medium text-sm text-center hover:bg-secondary/80 transition-colors"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
