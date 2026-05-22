import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandValues from "@/components/home/BrandValues";

export const metadata: Metadata = {
  title: "SCHAMFER — Premium Indian Drinkware",
  description:
    "Precision-crafted drinkware for modern India. Shop shakers, tumblers, flasks and mugs built to last a lifetime.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrandValues />
    </>
  );
}
