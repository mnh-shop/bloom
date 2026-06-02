
"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How long does shipping take?", a: "US orders: 3-5 business days. Latin America: 7-14 business days. Orders over $50 ship free." },
  { q: "Do you ship to Colombia?", a: "Yes! We ship to all of Colombia via certified carriers. Delivery typically takes 7-10 business days. We accept PSE and Nequi payments through Wompi." },
  { q: "What payment methods do you accept?", a: "We accept credit/debit cards (via Stripe), Wompi (PSE, Nequi for Colombia), and cryptocurrency (BTC, ETH, USDC, USDT, SOL)." },
  { q: "What is your return policy?", a: "30-day money-back guarantee. If you're not satisfied, contact us for a full refund. Items must be unused and in original packaging." },
  { q: "Are your products authentic?", a: "100%. We source directly from trusted manufacturers. Every product comes with our quality guarantee." },
  { q: "How do I care for my jewelry?", a: "Keep your pieces dry and store them in the included pouch. Avoid contact with lotions, perfumes, and water. Wipe with a soft cloth after each wear to keep them sparkling." },
  { q: "Can I pay with crypto?", a: "Yes! We accept Bitcoin, Ethereum, USDC, USDT, Solana, and 100+ other cryptocurrencies." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-bloom-charcoal mb-8">Frequently Asked Questions</h1>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-bloom-border rounded-xl overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left cursor-pointer">
              <span className="font-semibold text-bloom-charcoal">{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-bloom-muted transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <div className="px-5 pb-5 text-bloom-muted leading-relaxed">{faq.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
