# SCHAMFER — Premium Indian Drinkware

E-commerce website for SCHAMFER, built with Next.js 16, TypeScript, Tailwind CSS v4, Zustand, and Razorpay.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your Razorpay credentials:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

Get your keys from the [Razorpay Dashboard](https://dashboard.razorpay.com/app/keys). Use `rzp_test_*` keys for development.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/
  page.tsx                 # Home (/)
  shop/
    page.tsx               # Shop listing (/shop)
    [slug]/page.tsx        # Product detail (/shop/[slug])
  about/page.tsx           # About (/about)
  contact/page.tsx         # Contact (/contact)
  cart/page.tsx            # Cart (/cart)
  checkout/page.tsx        # Checkout (/checkout)
  order-confirmation/      # Post-payment confirmation
  api/create-order/        # Razorpay order creation API
components/
  layout/                  # Header, Footer, CartDrawer
  home/                    # Hero, FeaturedProducts, BrandValues
  shop/                    # ProductCard, CategoryFilter
  product/                 # ImageGallery, AddToCartButton, DetailsAccordion
  cart/                    # CartContents
  checkout/                # CheckoutForm
  contact/                 # ContactForms
data/
  products.ts              # Product catalog (edit this to add products)
lib/
  types.ts                 # Shared TypeScript types
store/
  cart.ts                  # Zustand cart store (persisted to localStorage)
```

---

## Adding a New Product

Open `data/products.ts` and add an entry to the `products` array:

```ts
{
  id: "my-new-product",          // Unique ID
  name: "My New Product",
  slug: "my-new-product",        // URL slug: /shop/my-new-product
  price: 799,                    // Price in INR
  category: "Drinkware",         // "Shakers" | "Drinkware"
  description: "...",
  images: [
    "https://images.unsplash.com/photo-xxx?w=800&q=80",
  ],
  inStock: true,
  comingSoon: false,
  amazonUrl: "https://www.amazon.in/...",  // Optional
  details: {
    material: "...",
    dimensions: "...",
    care: "...",
  },
}
```

No other changes needed — the product will appear on the shop page and get its own detail page.

---

## Adding the Logo

Replace the text fallback in `components/layout/Header.tsx` with your SVG:

```tsx
// Before:
<span className="text-ink font-semibold tracking-[0.2em] text-sm uppercase">
  SCHAMFER
</span>

// After:
<Image src="/logo.svg" alt="SCHAMFER" width={120} height={32} priority />
```

Place your `logo.svg` in the `public/` directory.

---

## Razorpay Integration

- **API route**: `app/api/create-order/route.ts` — creates a Razorpay order (server-side, secret key stays secure)
- **Frontend**: `components/checkout/CheckoutForm.tsx` — loads Razorpay checkout.js, opens the modal, handles success
- **After payment**: User is redirected to `/order-confirmation` with `payment_id` and `order_id` in the URL

For production, add webhook verification in a separate `/api/payment-webhook` route to confirm payments server-side.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `RAZORPAY_KEY_ID` | Yes | Razorpay key ID (server-only) |
| `RAZORPAY_KEY_SECRET` | Yes | Razorpay secret (server-only, never expose) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Yes | Razorpay key ID (browser, for checkout modal) |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Cart state**: Zustand (persisted to localStorage)
- **Payments**: Razorpay (UPI, cards, netbanking, wallets)
- **Images**: next/image with Unsplash placeholders
- **Fonts**: Plus Jakarta Sans (Google Fonts)
