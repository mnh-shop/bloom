
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, CreditCard } from "lucide-react";

const trustItems = [
  { icon: Truck, label: "Free Shipping $50+" },
  { icon: ShieldCheck, label: "Secure Payments" },
  { icon: RotateCcw, label: "30-Day Returns" },
  { icon: CreditCard, label: "Stripe - Wompi - Crypto" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Testimonials />
      <Newsletter />
      <section className="py-12 bg-bloom-card border-y border-bloom-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map((item) => (
              <div key={item.label} className="flex items-center gap-3 justify-center">
                <item.icon className="w-5 h-5 text-bloom-pink" />
                <span className="text-sm font-medium text-bloom-charcoal">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-bloom-pink">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Bloom Your Style?</h2>
          <p className="text-white/80 mb-8">Discover cute hair accessories, jewelry, and headbands that make every outfit pop. Free shipping over $50.</p>
          <Link href="/products">
            <Button size="lg" variant="secondary">Shop All Products</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
