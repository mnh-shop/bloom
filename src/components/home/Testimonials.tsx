
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sofia R.",
    location: "Bogota, Colombia",
    text: "I bought the pearl hair clip set and they're even prettier in person. So elegant and they actually hold my thick hair!",
    rating: 5,
    initials: "SR",
  },
  {
    name: "Emma L.",
    location: "Miami, FL",
    text: "The layered necklace set is my everyday staple. I get compliments every single time I wear it. Great quality for the price.",
    rating: 5,
    initials: "EL",
  },
  {
    name: "Valentina P.",
    location: "Medellin, Colombia",
    text: "Fast shipping and everything arrived beautifully packaged. The scrunchies are SO soft — my hair thanks me. Already ordering more!",
    rating: 5,
    initials: "VP",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-bloom-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-bloom-charcoal">What Our Customers Say</h2>
          <p className="text-bloom-muted mt-2">Real reviews from real babes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-bloom-card rounded-2xl p-6 border border-bloom-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-bloom-pink text-bloom-pink" />
                ))}
              </div>
              <p className="text-bloom-charcoal leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-bloom-pink/10 flex items-center justify-center text-sm font-bold text-bloom-pink">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm text-bloom-charcoal">{t.name}</div>
                  <div className="text-xs text-bloom-muted">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
