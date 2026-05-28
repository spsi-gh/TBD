import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — ATELIER//404" },
      {
        name: "description",
        content:
          "ATELIER//404 is an AI-native graphics studio for one-of-one wearable design.",
      },
      { property: "og:title", content: "About — ATELIER//404" },
      {
        property: "og:description",
        content: "An AI-native graphics studio for one-of-one wearable design.",
      },
    ],
  }),
});

function About() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <section className="border-b border-foreground">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-12 lg:py-36">
          <div className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              [ 04 / Manifesto ]
            </div>
            <h1
              className="mt-4 font-bold leading-[0.9] tracking-tight"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              A studio for one of one.
            </h1>
          </div>
          <div className="space-y-6 lg:col-span-7">
            <p className="text-lg leading-relaxed">
              We don't drop collections. We drop{" "}
              <span className="bg-accent text-accent-foreground px-1">individuals</span>.
              Every shirt generated here has been worn by exactly one person — the
              one who wrote the prompt.
            </p>
            <p className="text-muted-foreground">
              ATELIER//404 sits where prompt engineering meets streetwear: a
              low-friction tool for makers, bands, internet weirdos, brand
              designers chasing a quick concept, and anyone tired of the same
              five graphic-tee tropes.
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-foreground pt-6 font-mono text-xs uppercase tracking-[0.2em]">
              <Stat label="Designs / day" value="2,300+" />
              <Stat label="Avg. generation" value="00:18" />
              <Stat label="Print-ready" value="300 DPI" />
              <Stat label="Returns" value="0%" />
            </div>
            <div className="pt-6">
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 bg-foreground px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Enter the studio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-muted-foreground">{label}</div>
      <div
        className="mt-1 font-bold text-foreground"
        style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}
      >
        {value}
      </div>
    </div>
  );
}
