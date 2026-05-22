import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/shop/ProductCard";
import CategoryFilter from "@/components/shop/CategoryFilter";
import { Product } from "@/lib/types";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse the SCHAMFER collection — gym shakers, insulated tumblers, wide-mouth flasks and more. Premium drinkware for modern India.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const filtered =
    category && category !== "All"
      ? products.filter(
          (p) => p.category === (category as Product["category"])
        )
      : products;

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      {/* Page header */}
      <div className="mb-10">
        <p className="text-ink-muted text-xs tracking-[0.3em] uppercase mb-2">
          SCHAMFER Collection
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold text-ink">Shop</h1>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
        <Suspense fallback={null}>
          <CategoryFilter />
        </Suspense>
        <p className="text-xs text-ink-muted hidden sm:block">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 text-ink-muted text-sm">
          No products in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
