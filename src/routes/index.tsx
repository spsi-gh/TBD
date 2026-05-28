import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "ATELIER//404 — Wear your prompt" },
      {
        name: "description",
        content:
          "A minimalist AI-native design studio. Describe an idea, get a print-ready t-shirt graphic in under a minute.",
      },
      { property: "og:title", content: "ATELIER//404 — Wear your prompt" },
      {
        property: "og:description",
        content: "Describe an idea, get a print-ready t-shirt graphic in under a minute.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap",
      },
    ],
  }),
});

function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      {/* Marquee */}
      <div className="overflow-hidden border-b border-foreground bg-foreground text-background">
        <div className="marquee-track flex whitespace-nowrap py-2 font-mono text-xs uppercase tracking-[0.3em]">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-8 pr-8">
              {Array.from({ length: 8 }).map((__, j) => (
                <span key={j} className="flex items-center gap-8">
                  Wear your prompt
                  <span className="text-accent">★</span>
                  One-off graphics
                  <span className="text-accent">★</span>
                  Made in 30 seconds
                  <span className="text-accent">★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative grain border-b border-foreground">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-12 lg:py-36">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              [ 00 / Index ]
            </div>
            <h1
              className="mt-6 font-bold leading-[0.82] tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 12vw, 11rem)",
              }}
            >
              Wear
              <br />
              your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">prompt.</span>
                <span className="absolute inset-x-0 bottom-3 -z-0 h-5 bg-accent" />
              </span>
            </h1>
            <p className="mt-10 max-w-xl text-base text-muted-foreground md:text-lg">
              An AI-native graphics studio. One prompt in, one print-ready
              t-shirt design out. No mood boards, no revisions, no waiting.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 bg-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Enter the studio →
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] transition-colors hover:bg-foreground hover:text-background"
              >
                About
              </Link>
            </div>
          </div>

          {/* Side spec */}
          <aside className="lg:col-span-4 lg:border-l lg:border-foreground lg:pl-8">
            <div className="space-y-8 font-mono text-xs uppercase tracking-[0.2em]">
              <SpecRow k="Index" v="00" />
              <SpecRow k="Output" v="PNG · 300 DPI" />
              <SpecRow k="Avg. time" v="00:18" />
              <SpecRow k="Drops" v="One of one" />
              <SpecRow k="Latitude" v="48.8566° N" />
            </div>
          </aside>
        </div>
      </section>

      {/* Quiet manifesto */}
      <section className="border-b border-foreground">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                [ 01 / Note ]
              </div>
            </div>
            <div className="lg:col-span-8">
              <p
                className="font-bold leading-[1.05] tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
                }}
              >
                We don't drop collections. We drop{" "}
                <span className="bg-accent text-accent-foreground px-1">
                  individuals
                </span>
                . Every shirt is worn by exactly one person — the one who wrote
                the prompt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-step */}
      <section className="border-b border-foreground">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                [ 02 / Flow ]
              </div>
              <h2
                className="mt-3 font-bold leading-[0.9] tracking-tight"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                Three steps.
              </h2>
            </div>
            <Link
              to="/studio"
              className="hidden font-mono text-xs uppercase tracking-[0.25em] underline-offset-4 hover:underline md:inline"
            >
              Start now →
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-px border border-foreground bg-foreground md:grid-cols-3">
            {[
              { n: "01", t: "Describe", d: "A vibe, a reference, a contradiction. The weirder, the better." },
              { n: "02", t: "Generate", d: "Words become a print-ready chest graphic in seconds." },
              { n: "03", t: "Wear", d: "Download the design or order the shirt. Either way, you made it." },
            ].map((s) => (
              <div key={s.n} className="bg-background p-10">
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {s.n}
                </div>
                <h3
                  className="mt-6 font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem" }}
                >
                  {s.t}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-b border-foreground">
        <div className="mx-auto max-w-[1400px] px-6 py-32 text-center">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            [ 03 / Enter ]
          </div>
          <h2
            className="mx-auto mt-6 max-w-4xl font-bold leading-[0.9] tracking-tight"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 8vw, 7rem)" }}
          >
            Type a thought.
          </h2>
          <div className="mt-10">
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 bg-foreground px-8 py-4 font-mono text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Open the studio →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-foreground pb-2">
      <span className="text-muted-foreground">{k}</span>
      <span>{v}</span>
    </div>
  );
}
