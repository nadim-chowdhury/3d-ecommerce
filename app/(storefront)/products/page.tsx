"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  SlidersHorizontal,
  Grid3X3,
  LayoutGrid,
  ChevronDown,
  X,
  Search,
} from "lucide-react";
import { products, categories, type Product } from "@/app/lib/demo-data";
import { ProductCard } from "@/app/components/product-card";
import { cn } from "@/app/lib/utils";

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
  { label: "Best Sellers", value: "popular" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    // Category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    // Price range
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [selectedCategory, sortBy, searchQuery, priceRange]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">Products</span>
        {selectedCategory && (
          <>
            <span>/</span>
            <span className="text-cyber capitalize font-medium">{selectedCategory}</span>
          </>
        )}
      </nav>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
            {selectedCategory ? (
              <span className="capitalize">{selectedCategory}</span>
            ) : (
              "All Products"
            )}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Search inline */}
          <div className="relative flex-1 sm:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-secondary border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all"
            />
          </div>

          {/* Filter toggle (mobile) */}
          <button
            className="lg:hidden h-10 px-3 rounded-xl bg-secondary border border-border text-sm flex items-center gap-2 hover:bg-secondary/80 transition-colors"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filter
          </button>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="h-10 px-3 rounded-xl bg-secondary border border-border text-sm flex items-center gap-2 hover:bg-secondary/80 transition-colors"
            >
              Sort
              <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", sortOpen && "rotate-180")} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 p-1 rounded-xl glass border border-border shadow-xl z-20 animate-fade-in">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                    className={cn(
                      "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                      sortBy === opt.value
                        ? "bg-cyber/10 text-cyber"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Grid toggle — desktop */}
          <div className="hidden lg:flex items-center border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setGridCols(3)}
              className={cn("h-10 w-10 flex items-center justify-center transition-colors", gridCols === 3 ? "bg-cyber/10 text-cyber" : "hover:bg-secondary")}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridCols(4)}
              className={cn("h-10 w-10 flex items-center justify-center transition-colors", gridCols === 4 ? "bg-cyber/10 text-cyber" : "hover:bg-secondary")}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className={cn(
          "w-60 shrink-0 space-y-6",
          showFilters ? "block" : "hidden lg:block"
        )}>
          {/* Categories */}
          <div>
            <h3 className="font-display font-semibold text-sm tracking-wide mb-3">CATEGORIES</h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                  !selectedCategory
                    ? "bg-cyber/10 text-cyber font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "flex items-center justify-between w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    selectedCategory === cat.slug
                      ? "bg-cyber/10 text-cyber font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span>{cat.icon}</span> {cat.name}
                  </span>
                  <span className="text-xs opacity-60">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div>
            <h3 className="font-display font-semibold text-sm tracking-wide mb-3">PRICE RANGE</h3>
            <div className="flex gap-2">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="w-full h-9 px-3 rounded-lg bg-secondary border border-border text-sm text-center"
                placeholder="Min"
              />
              <span className="text-muted-foreground self-center">–</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full h-9 px-3 rounded-lg bg-secondary border border-border text-sm text-center"
                placeholder="Max"
              />
            </div>
          </div>

          {/* Active filters */}
          {(selectedCategory || searchQuery) && (
            <div>
              <h3 className="font-display font-semibold text-sm tracking-wide mb-3">ACTIVE FILTERS</h3>
              <div className="flex flex-wrap gap-2">
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyber/10 text-cyber text-xs font-medium"
                  >
                    {selectedCategory} <X className="w-3 h-3" />
                  </button>
                )}
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyber/10 text-cyber text-xs font-medium"
                  >
                    &ldquo;{searchQuery}&rdquo; <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          )}
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-80 text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="font-semibold text-lg">No products found</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                Try adjusting your filters or search query to find what you&apos;re looking for.
              </p>
              <button
                onClick={() => { setSelectedCategory(null); setSearchQuery(""); setPriceRange([0, 1000]); }}
                className="mt-4 px-5 py-2 rounded-lg bg-secondary text-sm font-medium hover:bg-secondary/80 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className={cn(
              "grid gap-4 sm:gap-5 stagger-children",
              gridCols === 3
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            )}>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-12 h-12 rounded-full skeleton mx-auto mb-4" />
        <div className="w-48 h-6 rounded skeleton mx-auto" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
