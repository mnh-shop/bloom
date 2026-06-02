
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bloom-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bloom-pink/10 text-bloom-pink text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>New Arrivals Every Week</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-bloom-charcoal leading-[1.1] tracking-tight">
              Bloom Your{" "}
              <span className="text-bloom-pink">Style</span>
            </h1>

            <p className="text-lg text-bloom-muted leading-relaxed max-w-lg">
              Discover your new favorite accessories — from pearl hair clips and satin scrunchies to layered necklaces and dainty rings. Cute, affordable, and made to last.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg">
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  Our Story
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div>
                <div className="text-2xl font-bold text-bloom-charcoal">30K+</div>
                <div className="text-sm text-bloom-muted">Happy Customers</div>
              </div>
              <div className="w-px h-10 bg-bloom-border" />
              <div>
                <div className="text-2xl font-bold text-bloom-charcoal">4.9★</div>
                <div className="text-sm text-bloom-muted">Average Rating</div>
              </div>
              <div className="w-px h-10 bg-bloom-border" />
              <div>
                <div className="text-2xl font-bold text-bloom-charcoal">Free</div>
                <div className="text-sm text-bloom-muted">Shipping $50+</div>
              </div>
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-bloom-pink/20 to-bloom-cream overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">💎</div>
                <p className="text-bloom-charcoal/60 font-medium">Trendy Accessories</p>
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-4 -left-4 bg-bloom-card rounded-2xl shadow-xl p-4 border border-bloom-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-bloom-pink/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-bloom-pink" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-bloom-charcoal">In Stock</div>
                  <div className="text-xs text-bloom-muted">Ships in 24h</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
