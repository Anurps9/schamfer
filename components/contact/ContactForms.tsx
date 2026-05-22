"use client";

import { useState } from "react";

function InputField({
  label,
  id,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs text-ink-muted tracking-wide uppercase mb-1.5">
        {label} {required && <span className="text-brass">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border border-border bg-transparent text-sm text-ink px-4 py-3 focus:outline-none focus:border-ink placeholder:text-ink-muted/40 transition-colors"
      />
    </div>
  );
}

function TextareaField({
  label,
  id,
  rows = 4,
  required = false,
  placeholder,
}: {
  label: string;
  id: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs text-ink-muted tracking-wide uppercase mb-1.5">
        {label} {required && <span className="text-brass">*</span>}
      </label>
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className="w-full border border-border bg-transparent text-sm text-ink px-4 py-3 focus:outline-none focus:border-ink placeholder:text-ink-muted/40 transition-colors resize-none"
      />
    </div>
  );
}

function GeneralContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log("[Contact] General inquiry:", data);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <p className="text-brass text-lg font-medium mb-2">Message received.</p>
        <p className="text-sm text-ink-muted">We&apos;ll get back to you within 2 business days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField label="Name" id="general-name" required placeholder="Your name" />
        <InputField label="Email" id="general-email" type="email" required placeholder="you@example.com" />
      </div>
      <InputField label="Subject" id="general-subject" placeholder="What's this about?" />
      <TextareaField label="Message" id="general-message" required rows={5} placeholder="How can we help?" />
      <button
        type="submit"
        className="bg-ink text-cream text-sm font-medium px-8 py-4 tracking-wide hover:bg-ink-light transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}

function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log("[Contact] Wholesale inquiry:", data);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <p className="text-brass text-lg font-medium mb-2">Inquiry submitted.</p>
        <p className="text-sm text-ink-muted">Our B2B team will reach out within 48 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField label="Name" id="ws-name" required />
        <InputField label="Company" id="ws-company" required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField label="City" id="ws-city" required />
        <InputField label="Phone" id="ws-phone" type="tel" placeholder="+91 98765 43210" />
      </div>
      <div>
        <label htmlFor="ws-product" className="block text-xs text-ink-muted tracking-wide uppercase mb-1.5">
          Product Interest <span className="text-brass">*</span>
        </label>
        <select
          id="ws-product"
          name="ws-product"
          required
          defaultValue=""
          className="w-full border border-border bg-cream text-sm text-ink px-4 py-3 focus:outline-none focus:border-ink transition-colors appearance-none"
        >
          <option value="" disabled>Select a product</option>
          <option value="shakers">Gym Shakers</option>
          <option value="tumblers">Tumblers</option>
          <option value="flasks">Flasks</option>
          <option value="mugs">Mugs</option>
          <option value="full-range">Full Range</option>
        </select>
      </div>
      <InputField label="Quantity Estimate" id="ws-quantity" placeholder="e.g. 500 units/month" />
      <TextareaField label="Message" id="ws-message" rows={4} placeholder="Tell us about your business and requirements" />
      <button
        type="submit"
        className="bg-brass text-cream text-sm font-medium px-8 py-4 tracking-wide hover:bg-brass-dark transition-colors"
      >
        Submit Inquiry
      </button>
    </form>
  );
}

export default function ContactForms() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
      {/* General */}
      <div>
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-ink mb-2">General Inquiries</h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Questions about an order, product, or just want to say hello? Drop us a line.
          </p>
        </div>

        <GeneralContactForm />

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-xs text-ink-muted mb-4 tracking-wide uppercase">Or reach us on WhatsApp</p>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#25D366] text-white text-sm font-medium px-6 py-3.5 hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Wholesale */}
      <div>
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-ink mb-2">Wholesale & B2B</h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Looking to stock SCHAMFER in your store, gym, or corporate gifting program? Let&apos;s talk.
          </p>
        </div>

        <WholesaleForm />
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
