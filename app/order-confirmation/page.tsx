import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your SCHAMFER order has been placed successfully.",
};

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ payment_id?: string; order_id?: string }>;
}) {
  const { payment_id, order_id } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      {/* Checkmark */}
      <div className="w-16 h-16 rounded-full bg-brass/10 flex items-center justify-center mx-auto mb-8">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brass">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <p className="text-xs text-ink-muted tracking-[0.3em] uppercase mb-3">Order Confirmed</p>
      <h1 className="text-3xl font-semibold text-ink mb-4">Thank you for your order.</h1>
      <p className="text-sm text-ink-muted leading-relaxed mb-8 max-w-sm mx-auto">
        We&apos;ve received your payment and will dispatch your order within 1–2 business days.
        You&apos;ll receive a confirmation email shortly.
      </p>

      {/* Order details */}
      {(payment_id || order_id) && (
        <div className="bg-surface rounded-sm p-6 text-left mb-8 space-y-3">
          <p className="text-xs text-ink-muted tracking-wide uppercase mb-4">Order Reference</p>
          {order_id && (
            <div className="flex justify-between text-sm">
              <span className="text-ink-muted">Order ID</span>
              <span className="text-ink font-medium font-mono">{order_id}</span>
            </div>
          )}
          {payment_id && (
            <div className="flex justify-between text-sm">
              <span className="text-ink-muted">Payment ID</span>
              <span className="text-ink font-medium font-mono">{payment_id}</span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/shop"
          className="bg-ink text-cream text-sm font-medium px-8 py-4 tracking-wide hover:bg-ink-light transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="border border-ink text-ink text-sm font-medium px-8 py-4 tracking-wide hover:bg-ink hover:text-cream transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
