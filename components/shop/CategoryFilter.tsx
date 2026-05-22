"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = ["All", "Shakers", "Drinkware"] as const;

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("category") ?? "All";

  function setCategory(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.push(`/shop?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`px-4 py-1.5 text-xs tracking-wider uppercase border transition-colors ${
            current === cat
              ? "bg-ink text-cream border-ink"
              : "bg-transparent text-ink-muted border-border hover:border-ink hover:text-ink"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
