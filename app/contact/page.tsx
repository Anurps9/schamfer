import type { Metadata } from "next";
import ContactForms from "@/components/contact/ContactForms";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SCHAMFER for general inquiries or wholesale and B2B opportunities.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      {/* Header */}
      <div className="mb-14">
        <p className="text-ink-muted text-xs tracking-[0.3em] uppercase mb-2">Get in Touch</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-ink">Contact</h1>
      </div>

      <ContactForms />
    </div>
  );
}
