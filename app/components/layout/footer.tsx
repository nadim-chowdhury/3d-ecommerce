import Link from "next/link";
import { Mail, MapPin, Phone, Globe, MessageCircle, Camera } from "lucide-react";
import { categories } from "@/app/lib/demo-data";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      {/* Newsletter */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 border-b border-border flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-xl tracking-tight">
              Stay in the <span className="text-cyber">loop</span>
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Get early access to drops, exclusive deals, and cyber updates.
            </p>
          </div>
          <div className="flex w-full lg:w-auto max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 h-11 px-4 rounded-lg bg-secondary border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyber/30 transition-all"
            />
            <button className="h-11 px-6 rounded-lg bg-cyber-gradient text-white font-semibold text-sm hover:opacity-90 transition-opacity shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-cyber-gradient rounded-lg flex items-center justify-center">
                <span className="font-display font-black text-white text-sm">C</span>
              </div>
              <span className="font-display font-bold text-lg tracking-tighter">
                CYBER<span className="text-cyber">MART</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
              The future of online shopping. Immersive 3D product experiences that redefine
              how you shop.
            </p>
            <div className="flex gap-3 mt-4">
              {[MessageCircle, Camera, Globe].map((Icon, i) => (
                <button
                  key={i}
                  className="h-9 w-9 rounded-lg bg-secondary hover:bg-cyber/10 hover:text-cyber flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-4">CATEGORIES</h4>
            <ul className="space-y-2.5">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-sm text-muted-foreground hover:text-cyber transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-4">COMPANY</h4>
            <ul className="space-y-2.5">
              {["About Us", "Careers", "Press", "Blog", "Affiliates"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-muted-foreground hover:text-cyber transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-4">SUPPORT</h4>
            <ul className="space-y-2.5">
              {["Help Center", "Shipping", "Returns", "Track Order", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground hover:text-cyber transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="w-3.5 h-3.5" />
                <span>support@cybermart.io</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="w-3.5 h-3.5" />
                <span>+1 (555) 200-3000</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border py-5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CYBERMART. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-cyber transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-cyber transition-colors">Terms</Link>
            <Link href="#" className="hover:text-cyber transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
