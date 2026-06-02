"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-20 bg-bloom-card">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bloom-pink/10 text-bloom-pink text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>Exclusive Offers</span>
        </div>
        <h2 className="text-3xl font-bold text-bloom-charcoal mb-3">
          Get 10% Off Your First Order
        </h2>
        <p className="text-bloom-muted mb-8 leading-relaxed">
          Be the first to know about new arrivals, exclusive sales, and styling tips. 
          No spam — just cute accessories straight to your inbox.
        </p>
        {status === "success" ? (
          <div className="bg-bloom-cream rounded-2xl p-8 border border-bloom-border">
            <p className="text-lg font-semibold text-bloom-charcoal">
              You&apos;re in! Check your inbox for your 10% off code. 💌
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-5 py-3.5 rounded-xl border border-bloom-border bg-bloom-cream text-bloom-charcoal placeholder:text-bloom-muted focus:outline-none focus:ring-2 focus:ring-bloom-pink/50 focus:border-bloom-pink transition-all"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-bloom-pink text-white font-semibold hover:bg-bloom-pink/90 transition-all active:scale-[0.98] disabled:opacity-60 whitespace-nowrap"
            >
              {status === "submitting" ? (
                "Subscribing..."
              ) : (
                <>
                  Subscribe <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="text-red-500 text-sm mt-3">Something went wrong. Please try again or email us directly.</p>
        )}
        <p className="text-xs text-bloom-muted mt-4">
          By subscribing, you agree to our{" "}
          <a href="/privacy" className="underline hover:text-bloom-charcoal">Privacy Policy</a>.
        </p>
      </div>
    </section>
  );
}
