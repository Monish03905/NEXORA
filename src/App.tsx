const screens = [
  {
    number: "01",
    title: "Voice AI Search",
    description:
      "Describe what you are looking for and explore the voice-first discovery concept.",
    href: "/voice_ai_search_home/code.html",
    action: "Open voice search",
    tag: "Discovery",
  },
  {
    number: "02",
    title: "Predicted Products",
    description:
      "Browse the current product-match prototype and its discovery controls.",
    href: "/predicted_product_results/code.html",
    action: "Browse predictions",
    tag: "AI Match",
  },
  {
    number: "03",
    title: "3D Product Studio",
    description:
      "Explore the product detail and spatial presentation prototype.",
    href: "/3d_product_detail_view/code.html",
    action: "Enter 3D studio",
    tag: "3D View",
  },
  {
    number: "04",
    title: "Cart & Checkout",
    description:
      "Review the cart and checkout interaction prototype.",
    href: "/cart_express_checkout/code.html",
    action: "Open checkout",
    tag: "Checkout",
  },
];

export default function App() {
  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-slate-200 pb-6">
          <a
            aria-label="NEXORA home"
            className="font-display text-xl font-bold tracking-[0.16em] text-nexora-ink"
            href="/"
          >
            NEXORA<span className="text-nexora-primary">.</span>
          </a>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-nexora-muted">
            Experience preview
          </span>
        </header>

        <section aria-labelledby="welcome-heading" className="py-14 sm:py-20">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-nexora-primary">
            Spatial commerce, thoughtfully explored
          </p>
          <h1
            className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-nexora-ink sm:text-6xl"
            id="welcome-heading"
          >
            Shopping that starts with{" "}
            <span className="text-nexora-primary">what you imagine.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-nexora-muted sm:text-lg">
            Explore the original NEXORA concepts for voice-led discovery,
            product matching, spatial product detail, and express checkout.
          </p>
        </section>

        <section aria-label="NEXORA prototype screens">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-nexora-ink">
              Explore the experience
            </h2>
            <span className="font-mono text-xs text-nexora-muted">
              4 screens
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {screens.map((screen) => (
              <article
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_-24px_rgba(26,27,35,0.22)] transition duration-200 hover:-translate-y-1 hover:border-blue-200"
                key={screen.number}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">
                    / {screen.number}
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-nexora-primary">
                    {screen.tag}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold text-nexora-ink">
                  {screen.title}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-nexora-muted">
                  {screen.description}
                </p>
                <a
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-nexora-primary px-4 py-2 font-display text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nexora-primary"
                  href={screen.href}
                >
                  {screen.action}
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <aside
          aria-label="Prototype status"
          className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/70 p-5"
        >
          <p className="font-display text-sm font-semibold text-amber-950">
            Prototype status
          </p>
          <p className="mt-1 text-sm leading-6 text-amber-900">
            These screens are standalone demos. Product details, availability,
            AI matches, cart totals, and checkout are not verified by a live
            commerce service; no real order or payment is processed.
          </p>
        </aside>

        <footer className="mt-12 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>NEXORA · AI-native spatial commerce</span>
          <a
            className="underline decoration-slate-300 underline-offset-4 hover:text-nexora-primary"
            href="/nexora_design_system.md"
          >
            Design system
          </a>
        </footer>
      </div>
    </main>
  );
}
