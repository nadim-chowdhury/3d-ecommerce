"use client";

import Link from "next/link";
import { Star, Heart, ShoppingBag, Eye } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { formatCurrency } from "@/app/lib/utils";
import { useAppDispatch, addToCart } from "@/app/store";
import type { Product } from "@/app/lib/demo-data";

const categoryEmoji: Record<string, string> = {
  footwear: "👟",
  electronics: "🎧",
  watches: "⌚",
  bags: "👜",
  eyewear: "🕶️",
  accessories: "💍",
};

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        color: product.colors[0]?.name,
        size: product.sizes[0],
        quantity: 1,
        slug: product.slug,
      })
    );
  };

  const discount = Math.round(
    ((product.comparePrice - product.price) / product.comparePrice) * 100
  );

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-2xl bg-card border border-border hover:border-cyber/30 transition-all duration-300 overflow-hidden hover-lift"
    >
      {/* Image area */}
      <div className="relative aspect-square bg-gradient-to-br from-secondary to-muted overflow-hidden">
        {/* Placeholder visual */}
        <div className="w-full h-full flex items-center justify-center text-6xl sm:text-7xl opacity-60 group-hover:scale-110 transition-transform duration-500">
          {categoryEmoji[product.category] || "📦"}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-lg bg-cyber text-white text-[10px] font-bold tracking-wide uppercase">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-destructive text-white text-[10px] font-bold">
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick actions — visible on hover */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:bg-cyber/20 hover:text-cyber transition-all"
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:bg-cyber/20 hover:text-cyber transition-all"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Add to cart bar */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleAddToCart}
            className="w-full py-2.5 rounded-xl bg-cyber-gradient text-white font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
          {product.category}
        </p>
        <h3 className="font-semibold text-sm mt-1 line-clamp-1 group-hover:text-cyber transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3 h-3",
                  i < Math.floor(product.rating)
                    ? "fill-cyber text-cyber"
                    : "fill-muted text-muted"
                )}
              />
            ))}
          </div>
          <span className="text-[11px] text-muted-foreground">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="font-display font-bold text-base">
            {formatCurrency(product.price)}
          </span>
          {product.comparePrice > product.price && (
            <span className="font-display text-sm text-muted-foreground line-through">
              {formatCurrency(product.comparePrice)}
            </span>
          )}
        </div>

        {/* Colors */}
        {product.colors.length > 0 && (
          <div className="flex gap-1.5 mt-3">
            {product.colors.map((color) => (
              <div
                key={color.name}
                className="w-4 h-4 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
