import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[560px] flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=1600&q=85"
          alt="SCHAMFER Black Gym Shaker on a clean surface"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 pb-16 md:pb-24 w-full">
        <div className="max-w-xl">
          <p className="text-cream/60 text-xs tracking-[0.3em] uppercase mb-4">
            Premium Drinkware
          </p>
          <h1 className="text-cream text-4xl md:text-6xl font-semibold leading-tight mb-6">
            Crafted for
            <br />
            every pursuit.
          </h1>
          <p className="text-cream/70 text-base md:text-lg leading-relaxed mb-8 max-w-sm">
            Precision engineering. Minimal form. Built to carry through every
            day, every workout, every moment that matters.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-cream text-ink text-sm font-medium px-8 py-4 tracking-wide hover:bg-brass hover:text-cream transition-colors duration-200"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
