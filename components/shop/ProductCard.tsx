"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { useCartStore } from "@/store/cart";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="group flex flex-col">
      {/* Image container */}
      <Link href={`/shop/${product.slug}`} className="block relative aspect-square bg-surface overflow-hidden mb-4">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {product.comingSoon && (
          <div className="absolute top-3 left-3 bg-ink text-cream text-[10px] tracking-widest uppercase px-2.5 py-1">
            Coming Soon
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1">
        <Link href={`/shop/${product.slug}`} className="block">
          <p className="text-xs text-ink-muted tracking-wider uppercase mb-1">{product.category}</p>
          <h3 className="text-sm font-medium text-ink hover:text-brass transition-colors mb-1.5 leading-snug">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-sm font-semibold text-ink">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.comingSoon ? (
            <span className="text-xs text-ink-muted">Notify me</span>
          ) : (
            <button
              onClick={() => addItem(product)}
              className="text-xs font-medium text-brass hover:text-brass-dark transition-colors"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
