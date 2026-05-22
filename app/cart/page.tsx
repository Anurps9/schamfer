import type { Metadata } from "next";
import CartContents from "@/components/cart/CartContents";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your SCHAMFER cart before checkout.",
};

export default function CartPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <div className="mb-10">
        <p className="text-ink-muted text-xs tracking-[0.3em] uppercase mb-2">Review Order</p>
        <h1 className="text-3xl font-semibold text-ink">Your Cart</h1>
      </div>
      <CartContents />
    </div>
  );
}
