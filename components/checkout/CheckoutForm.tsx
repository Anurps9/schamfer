"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";

interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: RazorpaySuccessResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open(): void;
}

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutForm() {
  const router = useRouter();
  const { items, total, clearCart } = useCartStore();
  const cartTotal = total();

  const [details, setDetails] = useState<CustomerDetails>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Failed to load payment gateway. Please try again.");
      }

      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: cartTotal, currency: "INR" }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to create order.");
      }

      const order = await res.json();

      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: order.amount,
        currency: order.currency,
        name: "SCHAMFER",
        description: "Premium Drinkware",
        order_id: order.id,
        prefill: {
          name: details.name,
          email: details.email,
          contact: details.phone,
        },
        theme: { color: "#B8956A" },
        handler(response: RazorpaySuccessResponse) {
          clearCart();
          router.push(
            `/order-confirmation?payment_id=${response.razorpay_payment_id}&order_id=${response.razorpay_order_id}`
          );
        },
        modal: {
          ondismiss() {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border border-border bg-transparent text-sm text-ink px-4 py-3 focus:outline-none focus:border-ink placeholder:text-ink-muted/40 transition-colors";
  const labelClass =
    "block text-xs text-ink-muted tracking-wide uppercase mb-1.5";

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left — delivery details */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-base font-semibold text-ink mb-6">Delivery Details</h2>
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name <span className="text-brass">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={details.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Arjun Sharma"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email <span className="text-brass">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={details.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="arjun@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone <span className="text-brass">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={details.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label htmlFor="address" className={labelClass}>
                  Address <span className="text-brass">*</span>
                </label>
                <input
                  id="address"
                  name="address"
                  required
                  value={details.address}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Flat 4B, Sunrise Apartments, MG Road"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="city" className={labelClass}>
                    City <span className="text-brass">*</span>
                  </label>
                  <input
                    id="city"
                    name="city"
                    required
                    value={details.city}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Bengaluru"
                  />
                </div>
                <div>
                  <label htmlFor="state" className={labelClass}>
                    State <span className="text-brass">*</span>
                  </label>
                  <input
                    id="state"
                    name="state"
                    required
                    value={details.state}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Karnataka"
                  />
                </div>
                <div>
                  <label htmlFor="pincode" className={labelClass}>
                    Pincode <span className="text-brass">*</span>
                  </label>
                  <input
                    id="pincode"
                    name="pincode"
                    required
                    value={details.pincode}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="560001"
                    maxLength={6}
                    pattern="[0-9]{6}"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment notice */}
          <div className="flex items-start gap-3 bg-surface p-4 text-sm text-ink-muted">
            <LockIcon />
            <p className="leading-relaxed">
              Payment is processed securely via Razorpay. We accept UPI, credit/debit cards,
              net banking, and wallets.
            </p>
          </div>
        </div>

        {/* Right — order summary */}
        <div className="lg:col-span-1">
          <div className="bg-surface p-6 sticky top-24">
            <h2 className="text-sm font-semibold text-ink tracking-wide uppercase mb-5">
              Order Summary
            </h2>
            <ul className="space-y-3 mb-5 text-sm">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex justify-between">
                  <span className="text-ink-muted truncate mr-2">
                    {product.name} × {quantity}
                  </span>
                  <span className="text-ink font-medium flex-shrink-0">
                    ₹{(product.price * quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-4 flex justify-between mb-6">
              <span className="text-sm font-semibold text-ink">Total</span>
              <span className="text-lg font-semibold text-ink">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>

            {error && (
              <p className="text-sm text-red-600 mb-4 bg-red-50 px-4 py-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || items.length === 0}
              className="w-full bg-ink text-cream text-sm font-medium py-4 tracking-wide hover:bg-ink-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <SpinnerIcon />
                  Opening Payment…
                </>
              ) : (
                `Pay ₹${cartTotal.toLocaleString("en-IN")}`
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-shrink-0 mt-0.5">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
