import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "gym-shaker-black-700ml",
    name: "Black Gym Shaker 700ml",
    slug: "black-gym-shaker-700ml",
    price: 499,
    category: "Shakers",
    description:
      "Engineered for performance, finished for life beyond the gym. The SCHAMFER Shaker in matte black holds 700ml and features a leak-proof lid, stainless mixing ball, and a carry loop machined from aircraft-grade aluminium.",
    images: [
      "/images/products/shakers/black-gym-shaker-hero.jpg",
    ],
    inStock: true,
    comingSoon: false,
    amazonUrl: "https://www.amazon.in",
    details: {
      material: "BPA-free Tritan™ co-polyester body with stainless steel mixing ball",
      dimensions: "Height 22cm × Diameter 8cm · 700ml capacity",
      care: "Top-rack dishwasher safe. Hand wash recommended for the lid to preserve the seal.",
    },
  },
  {
    id: "insulated-tumbler-1000ml",
    name: "Insulated Tumbler 1000ml",
    slug: "insulated-tumbler-1000ml",
    price: 899,
    category: "Drinkware",
    description:
      "Double-wall vacuum insulation keeps beverages hot for 12 hours and cold for 24. A daily carry that earns its place on every desk.",
    images: [
      "/images/products/drinkware/double_insulated_bottle.png",
    ],
    inStock: true,
    comingSoon: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.slice(0, 4);
}
