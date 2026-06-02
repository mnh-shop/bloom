"use client";

import { useCartStore } from "@/lib/store";
import { ShoppingBag, Check, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: string[];
  };
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const addQty = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        id: i === 0 ? product.id : `${product.id}-${i}-${Date.now()}`,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0],
      });
    }
  };

  const handleAdd = () => {
    addQty();
    setAdded(true);
    setQty(1);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 600);
  };

  const handleBuyNow = () => {
    addQty();
    router.push("/checkout");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-bloom-charcoal">Quantity</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            disabled={qty <= 1}
            className="p-2 rounded-xl border border-bloom-border bg-bloom-card hover:bg-bloom-cream transition-colors disabled:opacity-40"
          >
            <Minus className="w-4 h-4 text-bloom-charcoal" />
          </button>
          <span className="w-10 text-center font-semibold text-bloom-charcoal tabular-nums">{qty}</span>
          <button
            onClick={() => setQty(Math.min(99, qty + 1))}
            className="p-2 rounded-xl border border-bloom-border bg-bloom-card hover:bg-bloom-cream transition-colors"
          >
            <Plus className="w-4 h-4 text-bloom-charcoal" />
          </button>
        </div>
        {qty > 1 && (
          <span className="text-sm text-bloom-muted">
            ${(product.price * qty).toFixed(2)} total
          </span>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleAdd}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-semibold transition-all active:scale-[0.98] ${
            added
              ? "bg-bloom-accent text-white"
              : "bg-bloom-pink text-white hover:bg-bloom-pink/90"
          }`}
        >
          {added ? (
            <>
              <Check className="w-5 h-5" /> Added! ({qty})
            </>
          ) : (
            <>
              <ShoppingBag className="w-5 h-5" /> Add to Cart
            </>
          )}
        </button>
        <button
          onClick={handleBuyNow}
          className="inline-flex items-center px-6 py-4 rounded-xl font-semibold border-2 border-bloom-pink text-bloom-charcoal hover:bg-bloom-pink hover:text-bloom-cream transition-all"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
