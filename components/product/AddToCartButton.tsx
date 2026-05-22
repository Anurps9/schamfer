"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { useCartStore } from "@/store/cart";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      onClick={handleAdd}
      className="w-full bg-ink text-cream text-sm font-medium py-4 tracking-wide hover:bg-ink-light transition-colors duration-200 flex items-center justify-center gap-2"
    >
      {added ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Added to Cart
        </>
      ) : (
        "Add to Cart"
      )}
    </button>
  );
}
