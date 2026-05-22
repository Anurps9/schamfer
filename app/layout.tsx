import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "SCHAMFER — Premium Indian Drinkware",
    template: "%s | SCHAMFER",
  },
  description:
    "SCHAMFER makes precision-crafted drinkware for modern India. Shakers, tumblers, flasks and mugs built to last a lifetime.",
  openGraph: {
    type: "website",
    siteName: "SCHAMFER",
    title: "SCHAMFER — Premium Indian Drinkware",
    description:
      "Precision-crafted drinkware for modern India. Shop shakers, tumblers, flasks and mugs.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
