"use client";

import Link from "next/link";
import {
  ArrowRight,
  Star,
  Truck,
  Shield,
  CreditCard,
  Headphones,
  Sparkles,
  Zap,
  ChevronRight,
} from "lucide-react";
import { products, categories, testimonials, stats } from "@/app/lib/demo-data";
import { ProductCard } from "@/app/components/product-card";
import { formatCurrency } from "@/app/lib/utils";

export default function HomePage() {
  const featured = products.filter((p) => p.isFeatured);
  const newProducts = products.filter((p) => p.isNew);

  return (
    <div>
      {/* ══════════════════ HERO ══════════════════ */}
      <section className="relative overflow-hidden bg-hero-gradient py-20 sm:py-28 lg:py-36 pattern-grid">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Text */}
            <div className="max-w-xl animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber/10 border border-cyber/20 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-cyber" />
                <span className="text-xs font-medium text-cyber">
                  Next-Gen Shopping Experience
                </span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tighter">
                Shop in{" "}
                <span className="text-cyber-gradient">3D</span>
                <br />
                Like Never Before
              </h1>

              <p className="text-muted-foreground text-base sm:text-lg mt-5 leading-relaxed max-w-lg">
                Explore products from every angle with immersive 3D visualization.
                Rotate, zoom, and experience before you buy.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity"
                >
                  Explore Products <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products?tag=new"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-secondary border border-border text-foreground font-semibold text-sm hover:bg-secondary/80 transition-colors"
                >
                  New Arrivals
                </Link>
              </div>

              {/* Stats strip */}
              <div className="flex flex-wrap gap-6 sm:gap-10 mt-10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display font-bold text-xl sm:text-2xl text-cyber">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Hero visual */}
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative w-[420px] h-[420px]">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full bg-cyber/5 border border-cyber/10 animate-pulse" />
                <div className="absolute inset-6 rounded-full bg-cyber/3 border border-cyber/5" />
                {/* Center product display */}
                <div className="absolute inset-14 rounded-3xl bg-card-gradient border border-border flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <span className="text-8xl block mb-4">👟</span>
                    <p className="font-display font-bold text-sm text-muted-foreground">
                      360° VIEW
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Drag to rotate
                    </p>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute top-8 right-4 px-3 py-1.5 rounded-lg glass text-xs font-semibold text-cyber glow-cyber animate-bounce">
                  <Zap className="w-3 h-3 inline mr-1" />
                  -30% OFF
                </div>
                <div className="absolute bottom-12 left-0 px-3 py-1.5 rounded-lg glass text-xs font-medium">
                  ⭐ 4.9 Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ TRUST BAR ══════════════════ */}
      <section className="border-y border-border bg-card/50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, label: "Free Shipping", sub: "On orders $99+" },
              { icon: Shield, label: "Secure Payment", sub: "256-bit encryption" },
              { icon: CreditCard, label: "Easy Returns", sub: "30-day policy" },
              { icon: Headphones, label: "24/7 Support", sub: "Expert assistance" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 px-3 py-2">
                <div className="h-10 w-10 rounded-xl bg-cyber/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-cyber" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CATEGORIES ══════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                Shop by <span className="text-cyber-gradient">Category</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Browse our curated collections
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-cyber transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group relative aspect-square rounded-2xl bg-card-gradient border border-border overflow-hidden hover:border-cyber/30 transition-all duration-300 hover-lift flex flex-col items-center justify-center p-4 text-center"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className="text-4xl sm:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </span>
                <p className="font-semibold text-sm">{cat.name}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {cat.count} products
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ FEATURED ══════════════════ */}
      <section className="py-16 sm:py-20 bg-card/30">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                Featured <span className="text-cyber-gradient">Products</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Our handpicked selection for you
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-cyber transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 stagger-children">
            {featured.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ PROMO BANNER ══════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-card-gradient border border-border p-8 sm:p-12 lg:p-16 pattern-dots">
            <div className="relative z-10 max-w-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-cyber/10 text-cyber text-xs font-bold tracking-wide uppercase mb-4">
                Limited Time Offer
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tighter leading-tight">
                Mega Sale<br />
                <span className="text-cyber-gradient">Up to 50% Off</span>
              </h2>
              <p className="text-muted-foreground mt-4 text-sm sm:text-base">
                Don&apos;t miss our biggest sale of the season. Premium products at
                unbeatable prices, only for a limited time.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 mt-6 px-7 py-3.5 rounded-xl bg-cyber-gradient text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Shop the Sale <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {/* Decorative */}
            <div className="absolute right-8 bottom-8 text-[120px] sm:text-[180px] opacity-10 leading-none font-display font-black select-none hidden md:block">
              50%
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ NEW ARRIVALS ══════════════════ */}
      <section className="py-16 sm:py-20 bg-card/30">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                New <span className="text-cyber-gradient">Arrivals</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Fresh drops you don&apos;t want to miss
              </p>
            </div>
            <Link
              href="/products?tag=new"
              className="hidden sm:inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-cyber transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 stagger-children">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ TESTIMONIALS ══════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              What Our <span className="text-cyber-gradient">Customers</span> Say
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Real reviews from real shoppers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-card border border-border hover:border-cyber/20 transition-all hover-lift"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-cyber text-cyber" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-5">
                  <div className="h-10 w-10 rounded-full bg-cyber/10 flex items-center justify-center text-cyber font-display font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA ══════════════════ */}
      <section className="py-20 sm:py-28 bg-hero-gradient pattern-grid">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tighter">
            Ready to <span className="text-cyber-gradient">Experience</span> the Future?
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-4 max-w-lg mx-auto">
            Join over 150,000 shoppers who&apos;ve already made the switch to 3D shopping.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-xl bg-cyber-gradient text-white font-bold text-base hover:opacity-90 transition-opacity glow-cyber-strong"
          >
            Start Shopping <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
