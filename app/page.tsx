import Link from "next/link";

const features = [
  {
    title: "AI content engine",
    desc: "Drafts, rewrites, and SEO-aware structure tuned for your brand voice.",
  },
  {
    title: "Embeds anywhere",
    desc: "Drop one snippet on your site — article + related posts, no rebuild.",
  },
  {
    title: "Automation ready",
    desc: "Schedule publishing and keep feeds in sync with your growth stack.",
  },
  {
    title: "Performance first",
    desc: "Lightweight scripts, cache-friendly delivery, and clear error states.",
  },
  {
    title: "Secure by design",
    desc: "Tokens scoped per post; public reads only for published content.",
  },
  {
    title: "Developer friendly",
    desc: "REST JSON for feeds and posts — wire Next, Webflow, or plain HTML.",
  },
];

const steps = [
  { n: "01", title: "Connect", text: "Point the demo to your API URL and tokens." },
  { n: "02", title: "Compose", text: "Publish from the portal — posts land in MongoDB." },
  { n: "03", title: "Ship", text: "List and detail routes pull live data for visitors." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-violet-500/20 bg-gradient-to-b from-slate-950 via-violet-950/40 to-slate-950 px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            AI-powered growth demo
          </p>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Ship content that ranks, converts, and stays on-brand.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            This micro-site mirrors how ZeroEfforts feels: a bold hero, crisp sections,
            and a real blog flow — list first, detail on click — backed by your local or
            live API.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/blog"
              className="rounded-full bg-violet-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-400"
            >
              Open blog
            </Link>
            <a
              href="#features"
              className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/5"
            >
              Explore sections
            </a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-white/5 bg-slate-900/50 py-10">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Built for teams who outgrow generic CMS templates
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-slate-400">
            <span>SEO &amp; speed</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span>AI blog &amp; embeds</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span>Portal + API</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-16 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Why teams pick AI-first content</h2>
            <p className="mt-4 text-slate-400">
              Six pillars — from generation to distribution — shown as a simple grid you can
              replace with your real product copy.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl shadow-black/20"
              >
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="border-y border-white/5 bg-slate-900/30 py-20 sm:py-28">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 lg:flex-row lg:items-center sm:px-6">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white">From draft to embedded article</h2>
            <p className="mt-4 text-slate-400">
              The portal publishes HTML content; this demo consumes it via public embed
              endpoints — perfect for landing pages, docs, or customer microsites.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2">
                <span className="text-violet-400">✓</span> List view uses feed token or falls back to post + related.
              </li>
              <li className="flex gap-2">
                <span className="text-violet-400">✓</span> Detail view renders title, meta, cover, and body HTML.
              </li>
              <li className="flex gap-2">
                <span className="text-violet-400">✓</span> Optional paste-in embed playground under /embed.
              </li>
            </ul>
          </div>
          <div className="flex-1 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-950/80 to-slate-900 p-8 shadow-2xl">
            <div className="aspect-video rounded-lg bg-slate-950/80 ring-1 ring-white/10" />
            <p className="mt-4 text-center text-xs text-slate-500">Placeholder for product / blog screenshot</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">How this demo works</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-white/10 bg-slate-900/50 p-8 pt-12">
                <span className="absolute left-8 top-6 text-3xl font-black text-violet-500/40">
                  {s.n}
                </span>
                <h3 className="text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 text-sm text-slate-400">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-violet-950/20 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6">
          {[
            ["10x", "Faster drafts"],
            ["1", "Snippet embed"],
            ["API", "First design"],
            ["24/7", "Content ready"],
          ].map(([a, b]) => (
            <div key={b} className="text-center">
              <div className="text-3xl font-black text-white sm:text-4xl">{a}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide text-violet-200/80">
                {b}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <blockquote className="text-xl font-medium leading-relaxed text-slate-200 sm:text-2xl">
            “We stopped rebuilding blog UIs for every campaign — embed + API got us live in an
            afternoon.”
          </blockquote>
          <p className="mt-6 text-sm text-slate-500">— Demo quote for layout polish</p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 bg-gradient-to-t from-slate-950 to-violet-950/30 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-3xl border border-violet-500/30 bg-slate-900/80 p-10 text-center shadow-2xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to read the blog?</h2>
          <p className="mt-3 text-slate-400">
            Start on the list page — each card links to a full article when an embed token is
            available.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/blog"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-violet-100"
            >
              Go to blog list
            </Link>
            <Link
              href="/embed"
              className="rounded-full border border-white/25 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Raw embed playground
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-xs text-slate-600">
        ZeroEfforts demo site — local test only.
      </footer>
    </>
  );
}
