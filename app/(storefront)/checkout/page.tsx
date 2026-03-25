"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  Shield,
  Lock,
  Check,
  ChevronRight,
} from "lucide-react";
import { cn, formatCurrency } from "@/app/lib/utils";
import { useAppSelector, selectCartItems, selectCartTotal, selectCartCount } from "@/app/store";

export default function CheckoutPage() {
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const count = useAppSelector(selectCartCount);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [placed, setPlaced] = useState(false);

  const shipping = total >= 99 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  if (items.length === 0 && !placed) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display font-bold text-2xl">Nothing to Checkout</h1>
        <p className="text-muted-foreground mt-2">Add items to your cart first.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-cyber/10 mx-auto flex items-center justify-center mb-6 glow-cyber">
          <Check className="w-9 h-9 text-cyber" />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl">Order Confirmed! 🎉</h1>
        <p className="text-muted-foreground mt-2 max-w-md mx-auto">
          Thank you for your purchase. Your order <span className="font-display text-cyber">#CYB-2026-0847</span> is being processed.
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          You&apos;ll receive a confirmation email shortly.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mt-6 px-8 py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Continue Shopping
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
        <Link href="/cart" className="hover:text-foreground transition-colors">Cart</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Checkout</span>
      </nav>

      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-8">
        <span className="text-cyber-gradient">Checkout</span>
      </h1>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-10">
        {["Shipping", "Payment", "Review"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <button
              onClick={() => setStep((i + 1) as 1 | 2 | 3)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                step === i + 1
                  ? "bg-cyber/10 text-cyber border border-cyber/20"
                  : step > i + 1
                  ? "bg-cyber/5 text-cyber"
                  : "text-muted-foreground"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                step > i + 1 ? "bg-cyber text-white" : step === i + 1 ? "bg-cyber/20 text-cyber" : "bg-secondary"
              )}>
                {step > i + 1 ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span className="hidden sm:inline">{s}</span>
            </button>
            {i < 2 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form Area */}
        <div className="lg:col-span-2">
          {step === 1 && (
            <div className="space-y-5 animate-fade-in-up">
              <h2 className="font-display font-semibold text-lg">Shipping Information</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">First Name</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Last Name</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="john@example.com" type="email" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Address</label>
                <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="123 Cyber Street" />
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">City</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="San Francisco" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">State</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="CA" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">ZIP</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="94107" />
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity mt-4">
                Continue to Payment
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-fade-in-up">
              <h2 className="font-display font-semibold text-lg">Payment Method</h2>
              <div className="p-5 rounded-2xl border border-cyber/20 bg-cyber/5 flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-cyber" />
                <span className="text-sm font-medium">Credit / Debit Card</span>
                <div className="ml-auto flex gap-2 text-xs text-muted-foreground font-display">
                  <span className="px-2 py-0.5 rounded bg-secondary">VISA</span>
                  <span className="px-2 py-0.5 rounded bg-secondary">MC</span>
                  <span className="px-2 py-0.5 rounded bg-secondary">AMEX</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Card Number</label>
                <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm font-display focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="4242 4242 4242 4242" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Expiry</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm font-display focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="MM / YY" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">CVC</label>
                  <input className="w-full h-11 px-4 rounded-xl bg-secondary border border-border text-sm font-display focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all" placeholder="123" />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-xl bg-secondary text-foreground font-semibold text-sm hover:bg-secondary/80 transition-colors">
                  Back
                </button>
                <button onClick={() => setStep(3)} className="flex-1 py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity">
                  Review Order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-fade-in-up">
              <h2 className="font-display font-semibold text-lg">Review & Confirm</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={`${item.id}-${item.color}-${item.size}`} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <span className="text-xl">📦</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-display text-sm font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3.5 rounded-xl bg-secondary text-foreground font-semibold text-sm hover:bg-secondary/80 transition-colors">
                  Back
                </button>
                <button onClick={() => setPlaced(true)} className="flex-1 py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" />
                  Place Order — {formatCurrency(grandTotal)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl bg-card border border-border p-6 space-y-4">
            <h3 className="font-display font-bold text-base">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({count})</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? "text-cyber" : ""}>{shipping === 0 ? "FREE" : formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-display font-bold text-lg">{formatCurrency(grandTotal)}</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
              <Shield className="w-3.5 h-3.5" />
              SSL Encrypted · Secure Checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
