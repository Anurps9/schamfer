import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, products } from "@/data/products";
import ImageGallery from "@/components/product/ImageGallery";
import AddToCartButton from "@/components/product/AddToCartButton";
import DetailsAccordion from "@/components/product/DetailsAccordion";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage(props: PageProps<"/shop/[slug]">) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const accordionItems = [
    {
      label: "Material & Construction",
      content:
        product.details?.material ??
        "Premium-grade materials selected for durability and food safety. All SCHAMFER products are BPA-free and tested to exceed Indian safety standards.",
    },
    {
      label: "Dimensions & Capacity",
      content:
        product.details?.dimensions ??
        "Product dimensions and capacity are printed on the packaging. Contact us if you need specific measurements before purchase.",
    },
    {
      label: "Care Instructions",
      content:
        product.details?.care ??
        "Hand wash recommended. Avoid abrasive cleaners. Do not microwave. For best results, rinse thoroughly after each use.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-ink-muted mb-10">
        <Link href="/shop" className="hover:text-ink transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Gallery */}
        <ImageGallery images={product.images} name={product.name} />

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-xs text-ink-muted tracking-[0.3em] uppercase mb-2">
            {product.category}
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold text-ink mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-semibold text-ink">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.comingSoon && (
              <span className="text-xs tracking-widest uppercase bg-surface text-ink-muted px-3 py-1">
                Coming Soon
              </span>
            )}
          </div>

          <p className="text-sm text-ink-muted leading-relaxed mb-8">
            {product.description}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col gap-3 mb-10">
            {product.comingSoon ? (
              <div className="w-full bg-surface text-ink-muted text-sm font-medium py-4 tracking-wide text-center cursor-not-allowed">
                Coming Soon
              </div>
            ) : (
              <AddToCartButton product={product} />
            )}

            {product.amazonUrl && (
              <a
                href={product.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border border-ink text-ink text-sm font-medium py-4 tracking-wide text-center hover:bg-ink hover:text-cream transition-colors duration-200 block"
              >
                Buy on Amazon
              </a>
            )}
          </div>

          {/* Accordion */}
          <DetailsAccordion items={accordionItems} />
        </div>
      </div>
    </div>
  );
}
