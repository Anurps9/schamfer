export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: "Shakers" | "Drinkware";
  description: string;
  images: string[];
  inStock: boolean;
  comingSoon: boolean;
  amazonUrl?: string;
  details?: {
    material?: string;
    dimensions?: string;
    care?: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
}
