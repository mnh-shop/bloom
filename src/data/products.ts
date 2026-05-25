export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  features: string[];
  benefits: string[];
  badge?: string;
}

export const products: Product[] = [
  {
    id: "satin-scrunchie-set",
    name: "Satin Scrunchie Set (6-pack)",
    slug: "satin-scrunchie-set",
    description: "Luxury satin scrunchies in 6 colors. No-tear elastic, hair-friendly fabric. Your hair deserves better.",
    price: 12.99, category: "hair-accessories",
    images: ["https://placehold.co/600x600/FFF8F0/F8C9D4?text=Scrunchies"],
    features: ["6 colors included", "Satin fabric", "No-tear elastic"],
    benefits: ["Prevents breakage", "Gentle on all hair types"],
    badge: "Bestseller",
  },
  {
    id: "pearl-hair-clips",
    name: "Pearl Hair Clip Collection",
    slug: "pearl-hair-clip-collection",
    description: "Set of 4 pearl-embellished hair clips. Elegant and trendy — perfect for any outfit.",
    price: 9.99, category: "hair-accessories",
    images: ["https://placehold.co/600x600/FFF8F0/E0BBE4?text=Pearl+Clips"],
    features: ["4-piece set", "Pearl embellishment", "Strong grip"],
    benefits: ["Versatile styling", "Instagram-worthy"],
  },
  {
    id: "gold-hoops",
    name: "Gold Plated Hoops (3 sizes)",
    slug: "gold-plated-hoops",
    description: "Classic gold-plated hoop earrings in small, medium, and large. Hypoallergenic. Your everyday essential.",
    price: 14.99, category: "earrings",
    images: ["https://placehold.co/600x600/FFF8F0/D4AF37?text=Gold+Hoops"],
    features: ["3 sizes included", "Gold-plated brass", "Hypoallergenic"],
    benefits: ["Wear all day", "Tarnish-resistant"],
    badge: "Popular",
  },
  {
    id: "layered-necklace-set",
    name: "Layered Necklace Set",
    slug: "layered-necklace-set",
    description: "Three delicate layered necklaces that mix and match. Gold-tone chain with dainty pendants.",
    price: 16.99, category: "necklaces",
    images: ["https://placehold.co/600x600/FFF8F0/B2C9AD?text=Layered+Necklace"],
    features: ["3-piece set", "Length adjustable", "Gold-tone"],
    benefits: ["Perfect layering", "Mix and match"],
  },
  {
    id: "crystal-drop-earrings",
    name: "Crystal Drop Earrings",
    slug: "crystal-drop-earrings",
    description: "Sparkling crystal drop earrings that catch the light with every movement. Clutch-back closure.",
    price: 11.99, category: "earrings",
    images: ["https://placehold.co/600x600/FFF8F0/E0BBE4?text=Crystal+Earrings"],
    features: ["Crystal stones", "Drop design", "Clutch-back closure"],
    benefits: ["Eye-catching", "Lightweight"],
    badge: "Trending",
  },
  {
    id: "floral-headband",
    name: "Bohemian Floral Headband",
    slug: "bohemian-floral-headband",
    description: "Delicate floral headband with pastel fabric flowers. Perfect for festivals, brunch, or everyday boho vibes.",
    price: 8.99, category: "hair-accessories",
    images: ["https://placehold.co/600x600/FFF8F0/F8C9D4?text=Floral+Headband"],
    features: ["Fabric flowers", "Flexible band", "Handmade look"],
    benefits: ["Festival-ready", "Comfortable all day"],
  },
  {
    id: "minimalist-ring-set",
    name: "Minimalist Ring Set (5-pack)",
    slug: "minimalist-ring-set",
    description: "Simple gold-tone rings to stack or wear alone. Adjustable five sizes included.",
    price: 10.99, category: "rings",
    images: ["https://placehold.co/600x600/FFF8F0/D4AF37?text=Ring+Set"],
    features: ["5-pack", "Adjustable", "Gold-tone"],
    benefits: ["Stackable", "Everyday wearable"],
  },
  {
    id: "charm-bracelet",
    name: "Charm Bracelet Collection",
    slug: "charm-bracelet-collection",
    description: "Delicate chain bracelets with hearts, stars, and moons. Layer them up or wear solo.",
    price: 13.99, category: "bracelets",
    images: ["https://placehold.co/600x600/FFF8F0/B2C9AD?text=Charm+Bracelets"],
    features: ["3-bracelet set", "Charm details", "Adjustable length"],
    benefits: ["Cute layering", "Gift-ready"],
    badge: "Gift Pick",
  },
  {
    id: "butterfly-pins",
    name: "Butterfly Hair Pins",
    slug: "butterfly-hair-pins",
    description: "Set of 6 enamel butterfly hair pins in pastel colors. The Y2K trend that keeps going.",
    price: 7.99, category: "hair-accessories",
    images: ["https://placehold.co/600x600/FFF8F0/E0BBE4?text=Butterfly+Pins"],
    features: ["6 pastel colors", "Enamel finish", "Spring clips"],
    benefits: ["Y2K trend", "Versatile styling"],
    badge: "Trending",
  },
  {
    id: "complete-kit",
    name: "Complete Accessory Kit",
    slug: "complete-accessory-kit",
    description: "Everything you need: scrunchies, clips, earrings, necklace, rings, and bracelets. Ultimate BLOOM collection.",
    price: 24.99, category: "kits",
    images: ["https://placehold.co/600x600/FFF8F0/F8C9D4?text=Complete+Kit"],
    features: ["20+ pieces", "Storage pouch included", "All accessories"],
    benefits: ["Save $15", "Everything in one order", "Perfect gift"],
    badge: "Best Value",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const categories = [
  { id: "all", name: "All" },
  { id: "hair-accessories", name: "Hair Accessories" },
  { id: "earrings", name: "Earrings" },
  { id: "necklaces", name: "Necklaces" },
  { id: "rings", name: "Rings" },
  { id: "bracelets", name: "Bracelets" },
  { id: "kits", name: "Kits" },
];
