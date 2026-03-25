/* ────────────────────────────────────────────────────
   Demo Data — Shopping Mall 3D eCommerce
   ──────────────────────────────────────────────────── */

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice: number;
  rating: number;
  reviews: number;
  category: string;
  tags: string[];
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  isFeatured: boolean;
  isNew: boolean;
  badge?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  count: number;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Footwear",
    slug: "footwear",
    icon: "👟",
    count: 124,
    image: "/images/cat-footwear.jpg",
    description: "Premium sneakers, boots, and sandals",
  },
  {
    id: 2,
    name: "Electronics",
    slug: "electronics",
    icon: "🎧",
    count: 89,
    image: "/images/cat-electronics.jpg",
    description: "Latest gadgets and audio gear",
  },
  {
    id: 3,
    name: "Watches",
    slug: "watches",
    icon: "⌚",
    count: 56,
    image: "/images/cat-watches.jpg",
    description: "Luxury and smart watches",
  },
  {
    id: 4,
    name: "Bags",
    slug: "bags",
    icon: "👜",
    count: 73,
    image: "/images/cat-bags.jpg",
    description: "Backpacks, totes, and crossbodies",
  },
  {
    id: 5,
    name: "Eyewear",
    slug: "eyewear",
    icon: "🕶️",
    count: 41,
    image: "/images/cat-eyewear.jpg",
    description: "Sunglasses and optical frames",
  },
  {
    id: 6,
    name: "Accessories",
    slug: "accessories",
    icon: "💍",
    count: 95,
    image: "/images/cat-accessories.jpg",
    description: "Jewelry, belts, and more",
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Cyber Runner X1",
    slug: "cyber-runner-x1",
    description:
      "Ultra-lightweight mesh running shoe with reactive foam cushioning and reflective accents. Built for speed, designed for the future.",
    price: 189.99,
    comparePrice: 249.99,
    rating: 4.8,
    reviews: 342,
    category: "footwear",
    tags: ["running", "sneakers", "new-arrival"],
    images: [
      "/images/shoe-1.jpg",
      "/images/shoe-2.jpg",
      "/images/shoe-3.jpg",
    ],
    colors: [
      { name: "Cyber Green", hex: "#00FFAA" },
      { name: "Midnight", hex: "#0A0A0A" },
      { name: "Arctic White", hex: "#F0F0F0" },
    ],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    stock: 48,
    isFeatured: true,
    isNew: true,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "NovaPods Pro",
    slug: "novapods-pro",
    description:
      "Active noise-cancelling wireless earbuds with spatial audio, 36-hour battery life, and IPX5 water resistance. Premium sound, zero compromise.",
    price: 149.99,
    comparePrice: 199.99,
    rating: 4.9,
    reviews: 1205,
    category: "electronics",
    tags: ["audio", "wireless", "best-seller"],
    images: [
      "/images/earbuds-1.jpg",
      "/images/earbuds-2.jpg",
      "/images/earbuds-3.jpg",
    ],
    colors: [
      { name: "Obsidian", hex: "#1A1A1A" },
      { name: "Pearl", hex: "#F5F5F0" },
      { name: "Cyber Green", hex: "#00FFAA" },
    ],
    sizes: [],
    stock: 156,
    isFeatured: true,
    isNew: false,
    badge: "Top Rated",
  },
  {
    id: 3,
    name: "ChronoX Smart",
    slug: "chronox-smart",
    description:
      "Titanium-body smartwatch with AMOLED display, 14-day battery, 5ATM water resistance, and 100+ sport modes. Where luxury meets technology.",
    price: 329.99,
    comparePrice: 449.99,
    rating: 4.7,
    reviews: 578,
    category: "watches",
    tags: ["smartwatch", "luxury", "new-arrival"],
    images: [
      "/images/watch-1.jpg",
      "/images/watch-2.jpg",
      "/images/watch-3.jpg",
    ],
    colors: [
      { name: "Gunmetal", hex: "#2C2C2C" },
      { name: "Rose Gold", hex: "#B76E79" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    sizes: ["42mm", "46mm"],
    stock: 32,
    isFeatured: true,
    isNew: true,
    badge: "New",
  },
  {
    id: 4,
    name: "Nexus Backpack",
    slug: "nexus-backpack",
    description:
      "Anti-theft urban backpack with USB charging port, RFID pocket, laptop compartment, and water-resistant nylon shell. Your mobile command center.",
    price: 89.99,
    comparePrice: 129.99,
    rating: 4.6,
    reviews: 267,
    category: "bags",
    tags: ["backpack", "urban", "tech"],
    images: [
      "/images/bag-1.jpg",
      "/images/bag-2.jpg",
      "/images/bag-3.jpg",
    ],
    colors: [
      { name: "Stealth Black", hex: "#0D0D0D" },
      { name: "Tactical Gray", hex: "#4A4A4A" },
    ],
    sizes: ["25L", "35L"],
    stock: 84,
    isFeatured: true,
    isNew: false,
  },
  {
    id: 5,
    name: "Vortex Shades",
    slug: "vortex-shades",
    description:
      "Polarized titanium sunglasses with anti-glare coating, flexible hinges, and UV400 protection. Engineered for the modern explorer.",
    price: 159.99,
    comparePrice: 219.99,
    rating: 4.5,
    reviews: 189,
    category: "eyewear",
    tags: ["sunglasses", "premium", "outdoor"],
    images: [
      "/images/glasses-1.jpg",
      "/images/glasses-2.jpg",
      "/images/glasses-3.jpg",
    ],
    colors: [
      { name: "Matte Black", hex: "#1A1A1A" },
      { name: "Tortoise", hex: "#8B6914" },
      { name: "Crystal", hex: "#E0E0E0" },
    ],
    sizes: [],
    stock: 61,
    isFeatured: false,
    isNew: true,
    badge: "New",
  },
  {
    id: 6,
    name: "Pulse Fitness Band",
    slug: "pulse-fitness-band",
    description:
      "Slim fitness tracker with heart-rate monitoring, SpO2, sleep tracking, and 21-day battery. Health insights on your wrist.",
    price: 59.99,
    comparePrice: 79.99,
    rating: 4.4,
    reviews: 892,
    category: "accessories",
    tags: ["fitness", "wearable", "health"],
    images: [
      "/images/band-1.jpg",
      "/images/band-2.jpg",
      "/images/band-3.jpg",
    ],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#1B2838" },
      { name: "Mint", hex: "#00FFAA" },
    ],
    sizes: ["S/M", "L/XL"],
    stock: 200,
    isFeatured: false,
    isNew: false,
  },
  {
    id: 7,
    name: "AuraSound Speaker",
    slug: "aurasound-speaker",
    description:
      "360° portable Bluetooth speaker with ambient RGB lighting, 20W output, 18-hour battery, and IPX7 rating. Sound meets spectacle.",
    price: 79.99,
    comparePrice: 119.99,
    rating: 4.7,
    reviews: 445,
    category: "electronics",
    tags: ["speaker", "bluetooth", "portable"],
    images: [
      "/images/speaker-1.jpg",
      "/images/speaker-2.jpg",
      "/images/speaker-3.jpg",
    ],
    colors: [
      { name: "Space Gray", hex: "#333333" },
      { name: "Aurora Green", hex: "#00FFAA" },
    ],
    sizes: [],
    stock: 93,
    isFeatured: true,
    isNew: false,
    badge: "Hot",
  },
  {
    id: 8,
    name: "Glacier Boot",
    slug: "glacier-boot",
    description:
      "Insulated waterproof boot with Vibram sole, Thinsulate lining, and speed-lacing system. Conquer any terrain, any weather.",
    price: 219.99,
    comparePrice: 289.99,
    rating: 4.6,
    reviews: 156,
    category: "footwear",
    tags: ["boots", "outdoor", "waterproof"],
    images: [
      "/images/boot-1.jpg",
      "/images/boot-2.jpg",
      "/images/boot-3.jpg",
    ],
    colors: [
      { name: "Earth Brown", hex: "#5C4033" },
      { name: "Black Ice", hex: "#1A1A2E" },
    ],
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
    stock: 38,
    isFeatured: false,
    isNew: true,
    badge: "New",
  },
  {
    id: 9,
    name: "Orbit Crossbody",
    slug: "orbit-crossbody",
    description:
      "Compact crossbody bag with hidden zipper, adjustable strap, and premium vegan leather. Minimalist carry for maximalist living.",
    price: 49.99,
    comparePrice: 69.99,
    rating: 4.3,
    reviews: 334,
    category: "bags",
    tags: ["crossbody", "minimal", "vegan"],
    images: [
      "/images/crossbody-1.jpg",
      "/images/crossbody-2.jpg",
      "/images/crossbody-3.jpg",
    ],
    colors: [
      { name: "Midnight", hex: "#0A0A0A" },
      { name: "Sand", hex: "#C2B280" },
      { name: "Forest", hex: "#228B22" },
    ],
    sizes: [],
    stock: 112,
    isFeatured: false,
    isNew: false,
  },
  {
    id: 10,
    name: "TitanLink Chain",
    slug: "titanlink-chain",
    description:
      "Stainless steel Cuban link chain with PVD coating, anti-tarnish finish, and lobster clasp. Bold statement, zero maintenance.",
    price: 39.99,
    comparePrice: 59.99,
    rating: 4.5,
    reviews: 203,
    category: "accessories",
    tags: ["jewelry", "chain", "stainless-steel"],
    images: [
      "/images/chain-1.jpg",
      "/images/chain-2.jpg",
      "/images/chain-3.jpg",
    ],
    colors: [
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Gold", hex: "#FFD700" },
      { name: "Black", hex: "#0A0A0A" },
    ],
    sizes: ["18 inch", "20 inch", "22 inch", "24 inch"],
    stock: 175,
    isFeatured: false,
    isNew: false,
  },
  {
    id: 11,
    name: "ZeroBound Sneaker",
    slug: "zerobound-sneaker",
    description:
      "Minimalist barefoot sneaker with zero-drop sole, knit upper, and antimicrobial lining. Feel the ground, own the streets.",
    price: 129.99,
    comparePrice: 169.99,
    rating: 4.8,
    reviews: 421,
    category: "footwear",
    tags: ["barefoot", "sneakers", "minimalist"],
    images: [
      "/images/sneaker-1.jpg",
      "/images/sneaker-2.jpg",
      "/images/sneaker-3.jpg",
    ],
    colors: [
      { name: "Triple Black", hex: "#0A0A0A" },
      { name: "White Gum", hex: "#FAFAFA" },
      { name: "Olive", hex: "#556B2F" },
    ],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    stock: 67,
    isFeatured: true,
    isNew: true,
    badge: "Trending",
  },
  {
    id: 12,
    name: "NeuroLens AR",
    slug: "neurolens-ar",
    description:
      "Augmented reality smart glasses with heads-up display, voice assistant, and 8-hour battery. See the world amplified.",
    price: 499.99,
    comparePrice: 699.99,
    rating: 4.2,
    reviews: 87,
    category: "eyewear",
    tags: ["smart-glasses", "AR", "tech"],
    images: [
      "/images/ar-glasses-1.jpg",
      "/images/ar-glasses-2.jpg",
      "/images/ar-glasses-3.jpg",
    ],
    colors: [
      { name: "Onyx", hex: "#353839" },
      { name: "Titanium", hex: "#878681" },
    ],
    sizes: [],
    stock: 15,
    isFeatured: true,
    isNew: true,
    badge: "Limited",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Sneaker Collector",
    avatar: "AR",
    text: "The 3D product viewer changed how I shop online. Being able to rotate and zoom into every angle sold me instantly.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Tech Reviewer",
    avatar: "SC",
    text: "NovaPods Pro are hands down the best earbuds I've reviewed this year. The spatial audio is incredible.",
    rating: 5,
  },
  {
    id: 3,
    name: "Marcus Johnson",
    role: "Outdoor Enthusiast",
    avatar: "MJ",
    text: "Glacier Boots survived a 3-day mountain trek. The Vibram sole grip is unreal. Highly recommended.",
    rating: 5,
  },
];

export const stats = [
  { label: "Products", value: "2,500+" },
  { label: "Customers", value: "150K+" },
  { label: "Countries", value: "45+" },
  { label: "5★ Reviews", value: "98%" },
];
