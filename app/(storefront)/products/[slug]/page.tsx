"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Star,
  Heart,
  Share2,
  ShoppingBag,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
  ChevronRight,
  Check,
} from "lucide-react";
import { products } from "@/app/lib/demo-data";
import { ProductCard } from "@/app/components/product-card";
import { cn, formatCurrency } from "@/app/lib/utils";
import { useAppDispatch, addToCart, setCartOpen } from "@/app/store";

const categoryEmoji: Record<string, string> = {
  footwear: "👟",
  electronics: "🎧",
  watches: "⌚",
  bags: "👜",
  eyewear: "🕶️",
  accessories: "💍",
};

export default function ProductDetailPage() {
  const params = useParams();
  const dispatch = useAppDispatch();
  const product = products.find((p) => p.slug === params.slug);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">("description");

  if (!product) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-6xl mb-4">🔍</p>
        <h1 className="font-display font-bold text-2xl">Product Not Found</h1>
        <p className="text-muted-foreground mt-2">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-secondary text-sm font-semibold hover:bg-secondary/80 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = Math.round(
    ((product.comparePrice - product.price) / product.comparePrice) * 100
  );

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        color: product.colors[selectedColor]?.name,
        size: product.sizes[selectedSize],
        quantity,
        slug: product.slug,
      })
    );
    dispatch(setCartOpen(true));
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/products" className="hover:text-foreground transition-colors">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/products?category=${product.category}`} className="hover:text-foreground capitalize transition-colors">
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Product Section */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
        {/* Left — Image / 3D Viewer */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl bg-card-gradient border border-border overflow-hidden flex items-center justify-center relative group">
            <div className="text-center">
              <span className="text-[120px] sm:text-[160px] block group-hover:scale-105 transition-transform duration-500">
                {categoryEmoji[product.category] || "📦"}
              </span>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full glass text-xs font-medium text-muted-foreground">
                🔄 Drag to rotate in 3D
              </div>
            </div>
            {/* Badge */}
            {product.badge && (
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-cyber text-white text-xs font-bold uppercase">
                {product.badge}
              </div>
            )}
          </div>

          {/* Thumbnail strip */}
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((_, i) => (
              <div
                key={i}
                className={cn(
                  "aspect-square rounded-xl bg-card border border-border flex items-center justify-center cursor-pointer transition-all",
                  i === 0 ? "border-cyber glow-cyber" : "hover:border-muted-foreground/50"
                )}
              >
                <span className="text-2xl opacity-60">
                  {categoryEmoji[product.category] || "📦"}
                </span>
              </div>
            ))}
            <div className="aspect-square rounded-xl bg-card border border-border flex items-center justify-center cursor-pointer hover:border-cyber/30 transition-all">
              <span className="text-xs text-muted-foreground font-display">360°</span>
            </div>
          </div>
        </div>

        {/* Right — Info */}
        <div className="space-y-6">
          {/* Category & Title */}
          <div>
            <p className="text-xs uppercase tracking-wider text-cyber font-medium mb-1">
              {product.category}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              {product.name}
            </h1>
          </div>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-4 h-4",
                      i < Math.floor(product.rating)
                        ? "fill-cyber text-cyber"
                        : "fill-muted text-muted"
                    )}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {product.reviews.toLocaleString()} reviews
            </span>
            <span className={cn("text-sm font-medium", product.stock > 0 ? "text-cyber" : "text-destructive")}>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-display font-bold text-3xl">{formatCurrency(product.price)}</span>
            {discount > 0 && (
              <>
                <span className="font-display text-lg text-muted-foreground line-through">
                  {formatCurrency(product.comparePrice)}
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-destructive/10 text-destructive text-sm font-bold">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Colors */}
          {product.colors.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-3">
                Color: <span className="text-cyber">{product.colors[selectedColor]?.name}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(i)}
                    className={cn(
                      "w-10 h-10 rounded-xl border-2 transition-all flex items-center justify-center",
                      selectedColor === i ? "border-cyber glow-cyber" : "border-border hover:border-muted-foreground"
                    )}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColor === i && (
                      <Check className={cn("w-4 h-4", c.hex === "#000000" || c.hex === "#0A0A0A" || c.hex === "#0D0D0D" || c.hex === "#1A1A1A" || c.hex === "#1A1A2E" || c.hex === "#1B2838" || c.hex === "#353839" ? "text-white" : "text-black")} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-3">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, i) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(i)}
                    className={cn(
                      "px-4 py-2.5 rounded-xl border text-sm font-medium transition-all",
                      selectedSize === i
                        ? "border-cyber bg-cyber/10 text-cyber"
                        : "border-border hover:border-muted-foreground text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-12 w-12 flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-display font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="h-12 w-12 flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 h-12 rounded-xl bg-cyber-gradient text-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart — {formatCurrency(product.price * quantity)}
            </button>

            <button className="h-12 w-12 rounded-xl border border-border flex items-center justify-center hover:bg-secondary hover:text-cyber transition-all shrink-0">
              <Heart className="w-5 h-5" />
            </button>
            <button className="h-12 w-12 rounded-xl border border-border flex items-center justify-center hover:bg-secondary hover:text-cyber transition-all shrink-0">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
            {[
              { icon: Truck, text: "Free Shipping" },
              { icon: Shield, text: "2-Year Warranty" },
              { icon: RotateCcw, text: "30-Day Returns" },
            ].map((f) => (
              <div key={f.text} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary/50 text-center">
                <f.icon className="w-5 h-5 text-cyber" />
                <span className="text-xs font-medium">{f.text}</span>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="pt-4 border-t border-border">
            <div className="flex gap-1 mb-4">
              {(["description", "specs", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors",
                    activeTab === tab ? "bg-cyber/10 text-cyber" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed">
              {activeTab === "description" && product.description}
              {activeTab === "specs" && (
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span>Category</span><span className="font-medium text-foreground capitalize">{product.category}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span>SKU</span><span className="font-display text-foreground">CYB-{product.id.toString().padStart(4, "0")}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span>Stock</span><span className="font-medium text-foreground">{product.stock} units</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span>Rating</span><span className="font-medium text-foreground">{product.rating}/5</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span>Tags</span><span className="text-foreground">{product.tags.join(", ")}</span>
                  </div>
                </div>
              )}
              {activeTab === "reviews" && (
                <div className="space-y-4">
                  <p className="font-medium text-foreground text-base">{product.reviews.toLocaleString()} Reviews</p>
                  {[5, 4, 3].map((stars) => (
                    <div key={stars} className="flex items-center gap-3">
                      <div className="flex shrink-0">
                        {Array.from({ length: stars }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-cyber text-cyber" />
                        ))}
                      </div>
                      <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full bg-cyber rounded-full"
                          style={{ width: stars === 5 ? "72%" : stars === 4 ? "20%" : "8%" }}
                        />
                      </div>
                      <span className="text-xs w-10 text-right">{stars === 5 ? "72%" : stars === 4 ? "20%" : "8%"}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display font-bold text-2xl tracking-tight mb-6">
            You May Also <span className="text-cyber-gradient">Like</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 stagger-children">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
