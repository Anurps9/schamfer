import Link from "next/link";
import { getFeaturedProducts } from "@/data/products";
import ProductCard from "@/components/shop/ProductCard";

export default function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-ink-muted text-xs tracking-[0.3em] uppercase mb-2">Collection</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-ink">Featured Products</h2>
        </div>
        <Link
          href="/shop"
          className="text-sm text-brass hover:text-brass-dark transition-colors hidden md:inline-block"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 text-center md:hidden">
        <Link href="/shop" className="text-sm text-brass hover:text-brass-dark transition-colors">
          View all products →
        </Link>
      </div>
    </section>
  );
}
