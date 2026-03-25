"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { useAppDispatch, useAppSelector, setSearchOpen } from "@/app/store";
import { products } from "@/app/lib/demo-data";

export function SearchModal() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.ui.searchOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered =
    query.length > 0
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase()) ||
            p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())),
        )
      : [];

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 z-60 animate-fade-in"
        onClick={() => dispatch(setSearchOpen(false))}
      />
      <div className="fixed top-[10%] left-1/2 -translate-x-1/2 w-[90%] max-w-xl z-60 animate-fade-in-up">
        <div className="glass rounded-2xl border border-border shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
            <Search className="w-5 h-5 text-muted-foreground shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, categories..."
              className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            <button
              onClick={() => dispatch(setSearchOpen(false))}
              className="h-7 px-2 rounded bg-secondary text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              ESC
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {query.length === 0 ? (
              <div className="p-5 text-center">
                <p className="text-sm text-muted-foreground">
                  Start typing to search products...
                </p>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {["Sneakers", "Earbuds", "Watch", "Backpack"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1 rounded-full bg-secondary text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No results for &ldquo;{query}&rdquo;
                </p>
              </div>
            ) : (
              <div className="p-2">
                {filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => dispatch(setSearchOpen(false))}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-muted shrink-0 flex items-center justify-center text-lg">
                      {product.category === "footwear"
                        ? "👟"
                        : product.category === "electronics"
                          ? "🎧"
                          : product.category === "watches"
                            ? "⌚"
                            : product.category === "bags"
                              ? "👜"
                              : product.category === "eyewear"
                                ? "🕶️"
                                : "💍"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {product.category}
                      </p>
                    </div>
                    <span className="font-display text-sm text-cyber font-semibold">
                      ${product.price}
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
