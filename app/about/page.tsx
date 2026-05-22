import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "SCHAMFER is a premium Indian drinkware brand built for modern India — confident, minimal, and built to last.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1400&q=80"
          alt="SCHAMFER products"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-cream/60 text-xs tracking-[0.3em] uppercase mb-3">Our Story</p>
            <h1 className="text-cream text-3xl md:text-5xl font-semibold">About SCHAMFER</h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <div className="space-y-8">
          <div>
            <p className="text-xs text-ink-muted tracking-[0.3em] uppercase mb-4">Who We Are</p>
            <p className="text-ink text-lg leading-relaxed">
              SCHAMFER was built on a simple conviction: everyday objects deserve to be beautiful.
              Too much of what&apos;s on the market is either a cheap commodity or an overpriced import
              dressed up in influencer packaging. We wanted something in between — something uncompromising,
              honest, and designed for the way people in India actually live and work.
            </p>
          </div>

          <div>
            <p className="text-ink text-base leading-relaxed text-ink-light">
              The name comes from a machining technique — chamfering — the precise bevelling of edges to
              remove sharpness without sacrificing strength. It&apos;s a small act of craft that transforms
              a rough form into something refined. That&apos;s the philosophy behind every product we make.
              No excess. No noise. Just the right material, the right form, and the right finish.
            </p>
          </div>

          <div>
            <p className="text-ink text-base leading-relaxed text-ink-light">
              We started with a single product — the Black Gym Shaker — because we believed a shaker bottle
              shouldn&apos;t look like an afterthought. From there, we&apos;re building a full drinkware system
              that takes you from the gym to the office to the trail without switching bags.
              Our products are sold on Amazon and Flipkart, and directly on this site.
            </p>
          </div>

          {/* Marketplace links */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="https://www.amazon.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-ink text-ink text-sm font-medium px-6 py-3.5 hover:bg-ink hover:text-cream transition-colors"
            >
              Shop on Amazon India
            </a>
            <a
              href="https://www.flipkart.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-ink text-ink text-sm font-medium px-6 py-3.5 hover:bg-ink hover:text-cream transition-colors"
            >
              Shop on Flipkart
            </a>
          </div>
        </div>
      </section>

      {/* Values strip */}
      <section className="bg-ink">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { stat: "700ml", label: "First product capacity" },
            { stat: "BPA-free", label: "All materials" },
            { stat: "Made for India", label: "Designed locally" },
          ].map(({ stat, label }) => (
            <div key={stat}>
              <p className="text-cream text-3xl font-semibold mb-1">{stat}</p>
              <p className="text-cream/50 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
