import type { Metadata } from "next";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your SCHAMFER order securely.",
};

export default function CheckoutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="mb-10">
        <p className="text-ink-muted text-xs tracking-[0.3em] uppercase mb-2">Secure Checkout</p>
        <h1 className="text-3xl font-semibold text-ink">Checkout</h1>
      </div>
      <CheckoutForm />
    </div>
  );
}
