"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";

export default function CartContents() {
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-6 text-center">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-ink-muted/30">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <div>
          <p className="text-ink font-medium mb-1">Your cart is empty</p>
          <p className="text-sm text-ink-muted">Add some products and come back here.</p>
        </div>
        <Link
          href="/shop"
          className="bg-ink text-cream text-sm font-medium px-8 py-4 tracking-wide hover:bg-ink-light transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Line items */}
      <div className="lg:col-span-2">
        <div className="divide-y divide-border">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-5 py-6">
              <Link href={`/shop/${product.slug}`} className="relative w-24 h-24 flex-shrink-0 bg-surface overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/shop/${product.slug}`}>
                  <p className="text-sm font-medium text-ink hover:text-brass transition-colors mb-0.5">
                    {product.name}
                  </p>
                </Link>
                <p className="text-xs text-ink-muted mb-3">{product.category}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm text-ink">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-xs text-ink-muted hover:text-ink transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <p className="text-sm font-medium text-ink">
                  ₹{(product.price * quantity).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-ink-muted">
                  ₹{product.price.toLocaleString("en-IN")} each
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="lg:col-span-1">
        <div className="bg-surface p-6 sticky top-24">
          <h2 className="text-sm font-semibold text-ink tracking-wide uppercase mb-6">
            Order Summary
          </h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm text-ink-muted">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-sm text-ink-muted">
              <span>Shipping</span>
              <span className="text-brass">Calculated at checkout</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between">
              <span className="text-sm font-semibold text-ink">Total</span>
              <span className="text-lg font-semibold text-ink">₹{cartTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="block w-full bg-ink text-cream text-sm font-medium text-center py-4 tracking-wide hover:bg-ink-light transition-colors"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/shop"
            className="block w-full text-center text-sm text-ink-muted hover:text-ink transition-colors mt-3 py-2"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
