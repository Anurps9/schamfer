import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <span className="text-cream font-semibold tracking-[0.2em] text-sm uppercase block mb-3">
              SCHAMFER
            </span>
            <p className="text-sm leading-relaxed text-cream/50">
              Premium drinkware designed for modern India.
              Built to last, designed to be seen.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-cream/40 text-xs tracking-widest uppercase mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {[
                { href: "/shop", label: "Shop" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
                { href: "/cart", label: "Cart" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm hover:text-cream transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Marketplace */}
          <div>
            <p className="text-cream/40 text-xs tracking-widest uppercase mb-4">Find Us</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-cream transition-colors flex items-center gap-2"
                >
                  <InstagramIcon />
                  @schamfer
                </a>
              </li>
              <li>
                <a
                  href="https://www.amazon.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-cream transition-colors"
                >
                  Amazon India
                </a>
              </li>
              <li>
                <a
                  href="https://www.flipkart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-cream transition-colors"
                >
                  Flipkart
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/30">© 2024 SCHAMFER. All rights reserved.</p>
          <p className="text-xs text-cream/30">Made in India.</p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
