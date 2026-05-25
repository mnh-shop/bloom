
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos M.",
    location: "Bogotá, Colombia",
    text: "The headband tool is insane. My jawline looks more defined after just 2 weeks. Actually worth every penny.",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Jake R.",
    location: "Miami, FL",
    text: "I was skeptical about men's accessories but this starter kit changed my mind. Simple routine, great results.",
    rating: 5,
    initials: "JR",
  },
  {
    name: "Andrés P.",
    location: "Medellín, Colombia",
    text: "Fast shipping to Colombia and the quality is top-notch. The jewelry cream is legit — my skin is smoother already.",
    rating: 5,
    initials: "AP",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-bloom-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-bloom-charcoal">What Our Customers Say</h2>
          <p className="text-bloom-muted mt-2">Real results from real people</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-bloom-card rounded-2xl p-6 border border-bloom-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-bloom-pink text-bloom-pink" />
                ))}
              </div>
              <p className="text-bloom-charcoal leading-relaxed mb-4">"{t.text}"</p>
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
