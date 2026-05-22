const values = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: "Precision Design",
    body: "Every curve, thread, and tolerance is deliberate. We obsess over the details so you don't have to.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Built to Last",
    body: "We use materials that earn their place — BPA-free polymers, aircraft-grade aluminium, 18/8 stainless steel.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Everyday Carry",
    body: "From a 5 AM run to a 10 PM desk session — SCHAMFER products move with you, without asking for attention.",
  },
];

export default function BrandValues() {
  return (
    <section className="bg-surface">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-ink-muted text-xs tracking-[0.3em] uppercase mb-2">Our Ethos</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-ink">Why SCHAMFER</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {values.map(({ icon, title, body }) => (
            <div key={title} className="flex flex-col items-center text-center gap-5">
              <div className="text-brass">{icon}</div>
              <div>
                <h3 className="text-base font-semibold text-ink mb-2">{title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
