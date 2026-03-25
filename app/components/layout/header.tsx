"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Heart,
  User,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/app/lib/utils";
import {
  useAppDispatch,
  useAppSelector,
  selectCartCount,
  toggleCart,
  setSearchOpen,
  toggleMobileMenu,
  setMobileMenuOpen,
} from "@/app/store";
import { categories } from "@/app/lib/demo-data";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/products", hasDropdown: true },
  { label: "Deals", href: "/products?tag=deal" },
  { label: "New Arrivals", href: "/products?tag=new" },
];

export function Header() {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const mobileMenuOpen = useAppSelector((s) => s.ui.mobileMenuOpen);
  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Cmd+K shortcut */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        dispatch(setSearchOpen(true));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [dispatch]);

  return (
    <>
      {/* Promo bar */}
      <div className="bg-cyber-gradient text-white text-center text-xs sm:text-sm font-semibold py-1.5 tracking-wide">
        🚀 FREE SHIPPING ON ORDERS $99+ &nbsp;|&nbsp; USE CODE:{" "}
        <span className="font-display">CYBER25</span> FOR 25% OFF
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "glass border-b border-border/50"
            : "bg-background/95 backdrop-blur-sm",
        )}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 bg-cyber-gradient rounded-lg flex items-center justify-center">
                <span className="font-display font-black text-white text-sm">
                  C
                </span>
              </div>
              <span className="font-display font-bold text-lg tracking-tighter hidden sm:block">
                CYBER<span className="text-cyber">MART</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.label} className="relative">
                  {link.hasDropdown ? (
                    <button
                      onClick={() => setCatOpen(!catOpen)}
                      className="flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform",
                          catOpen && "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Category Dropdown */}
                  {link.hasDropdown && catOpen && (
                    <div className="absolute top-full left-0 mt-1 w-64 p-2 glass rounded-xl border border-border shadow-xl animate-fade-in z-50">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products?category=${cat.slug}`}
                          onClick={() => setCatOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-sm transition-colors"
                        >
                          <span className="text-lg">{cat.icon}</span>
                          <div>
                            <p className="font-medium">{cat.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {cat.count} products
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <button
                onClick={() => dispatch(setSearchOpen(true))}
                className="flex items-center gap-2 h-9 px-3 rounded-lg bg-secondary text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                <Search className="w-4 h-4" />
                <span className="hidden md:block">Search</span>
                <kbd className="hidden md:inline-flex h-6 pt-[3px] items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-display font-medium text-muted-foreground">
                  ⌘ K
                </kbd>
              </button>

              {/* Wishlist */}
              <button className="relative h-9 w-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors">
                <Heart className="w-[18px] h-[18px]" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative h-9 w-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors"
              >
                {mounted &&
                  (theme === "dark" ? (
                    <Sun className="w-[18px] h-[18px]" />
                  ) : (
                    <Moon className="w-[18px] h-[18px]" />
                  ))}
              </button>

              {/* Account */}
              <button className="relative h-9 w-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors">
                <User className="w-[18px] h-[18px]" />
              </button>

              {/* Cart */}
              <button
                onClick={() => dispatch(toggleCart())}
                className="relative h-9 w-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-cyber text-white text-[10px] font-bold">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                className="lg:hidden h-9 w-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors"
                onClick={() => dispatch(toggleMobileMenu())}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border animate-fade-in glass">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="block px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-border mt-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.slug}`}
                    onClick={() => dispatch(setMobileMenuOpen(false))}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <span>{cat.icon}</span>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
