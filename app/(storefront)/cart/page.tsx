"use client";

import Link from "next/link";
import { Minus, Plus, X, ArrowRight, ShoppingBag, Trash2, Tag, Shield } from "lucide-react";
import { cn, formatCurrency } from "@/app/lib/utils";
import {
  useAppDispatch,
  useAppSelector,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "@/app/store";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const count = useAppSelector(selectCartCount);

  const shipping = total >= 99 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-secondary mx-auto flex items-center justify-center mb-6">
          <ShoppingBag className="w-9 h-9 text-muted-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl">Your Cart is Empty</h1>
        <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
          Looks like you haven&apos;t added anything yet. Let&apos;s fix that!
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mt-6 px-8 py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Start Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Cart ({count})</span>
      </nav>

      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-8">
        Shopping <span className="text-cyber-gradient">Cart</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.color}-${item.size}`}
              className="flex gap-4 p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-border/80 transition-colors"
            >
              {/* Thumbnail */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-secondary shrink-0 flex items-center justify-center">
                <span className="text-4xl opacity-60">📦</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-semibold text-sm sm:text-base hover:text-cyber transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      {item.color && <span>{item.color}</span>}
                      {item.size && <span>· {item.size}</span>}
                    </div>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart({ id: item.id, color: item.color, size: item.size }))}
                    className="h-8 w-8 rounded-lg hover:bg-destructive/10 hover:text-destructive flex items-center justify-center transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => dispatch(updateQuantity({ id: item.id, color: item.color, size: item.size, quantity: item.quantity - 1 }))}
                      className="h-9 w-9 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-display font-medium">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(updateQuantity({ id: item.id, color: item.color, size: item.size, quantity: item.quantity + 1 }))}
                      className="h-9 w-9 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="font-display font-bold text-base">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center pt-4">
            <button
              onClick={() => dispatch(clearCart())}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear Cart
            </button>
            <Link
              href="/products"
              className="text-sm text-muted-foreground hover:text-cyber transition-colors"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl bg-card border border-border p-6 space-y-5">
            <h2 className="font-display font-bold text-lg">Order Summary</h2>

            {/* Coupon */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  placeholder="Coupon code"
                  className="w-full h-10 pl-9 pr-3 rounded-xl bg-secondary border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all"
                />
              </div>
              <button className="h-10 px-4 rounded-xl border border-border text-sm font-medium hover:bg-secondary transition-colors">
                Apply
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({count} items)</span>
                <span className="font-medium">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={cn("font-medium", shipping === 0 && "text-cyber")}>
                  {shipping === 0 ? "FREE" : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (est.)</span>
                <span className="font-medium">{formatCurrency(tax)}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-semibold text-base">Total</span>
                <span className="font-display font-bold text-xl">{formatCurrency(grandTotal)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <p className="text-xs text-muted-foreground bg-cyber/5 rounded-lg p-2.5 text-center">
                🚚 Add {formatCurrency(99 - total)} more for <span className="text-cyber font-medium">FREE shipping</span>
              </p>
            )}

            <Link
              href="/checkout"
              className="block w-full py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm text-center hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Shield className="w-3.5 h-3.5" />
              Secure SSL Encrypted Checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
