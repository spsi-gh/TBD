import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { generateTshirt } from "@/lib/generate.functions";
import { SiteHeader, SiteFooter } from "@/components/site-header";

export const Route = createFileRoute("/studio")({
  component: Studio,
  head: () => ({
    meta: [
      { title: "Studio — ATELIER//404" },
      {
        name: "description",
        content:
          "Type a prompt. Get a custom AI-generated t-shirt design in under a minute.",
      },
      { property: "og:title", content: "Studio — ATELIER//404" },
      {
        property: "og:description",
        content: "Type a prompt. Get a custom AI-generated t-shirt design.",
      },
    ],
  }),
});

const SUGGESTIONS = [
  "a melting chrome skull dripping liquid mercury",
  "vintage 1970s sunset over a brutalist concrete city",
  "a single line drawing of a running horse, minimal",
  "psychedelic mushroom forest with risograph texture",
  "japanese woodblock wave but it's made of static",
];

function Studio() {
  const fn = useServerFn(generateTshirt);
  const [prompt, setPrompt] = useState("");

  const mutation = useMutation({
    mutationFn: (p: string) => fn({ data: { prompt: p } }),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = prompt.trim();
    if (p.length < 3) return;
    mutation.mutate(p);
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />

      <section className="relative grain border-b border-foreground">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-0 px-6 py-12 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              [ 01 / Studio ]
            </div>
            <h1
              className="mt-4 font-bold leading-[0.85] tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 9vw, 8rem)",
              }}
            >
              Type a thought.
              <br />
              Wear the{" "}
              <span className="relative inline-block">
                <span className="relative z-10">result.</span>
                <span className="absolute inset-x-0 bottom-2 -z-0 h-4 bg-accent" />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
              Describe a feeling, an object, an aesthetic — we ship a
              print-ready t-shirt design in under a minute.
            </p>

            <form onSubmit={onSubmit} className="mt-10">
              <label
                htmlFor="prompt"
                className="block font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground"
              >
                Describe your design
              </label>
              <div className="mt-3 border-2 border-foreground bg-card">
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  maxLength={500}
                  rows={3}
                  placeholder="e.g. a melting chrome skull dripping liquid mercury…"
                  className="block w-full resize-none bg-transparent p-4 text-lg outline-none placeholder:text-muted-foreground"
                />
                <div className="flex items-center justify-between border-t-2 border-foreground px-4 py-2">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {prompt.length}/500
                  </span>
                  <button
                    type="submit"
                    disabled={mutation.isPending || prompt.trim().length < 3}
                    className="group inline-flex items-center gap-2 bg-foreground px-5 py-2 font-mono text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {mutation.isPending ? "Printing…" : "Generate →"}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPrompt(s)}
                    className="border border-foreground bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background"
                  >
                    {s.length > 40 ? s.slice(0, 40) + "…" : s}
                  </button>
                ))}
              </div>
            </form>
          </div>

          <div className="mt-12 lg:col-span-5 lg:mt-0">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              [ 02 / Output ]
            </div>
            <div className="relative mt-4 aspect-square border-2 border-foreground bg-card">
              <Tick className="left-0 top-0" />
              <Tick className="right-0 top-0 rotate-90" />
              <Tick className="bottom-0 right-0 rotate-180" />
              <Tick className="bottom-0 left-0 -rotate-90" />

              {mutation.isPending && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin border-2 border-foreground border-t-transparent" />
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      Cutting & sewing pixels…
                    </p>
                  </div>
                </div>
              )}

              {!mutation.isPending && mutation.data?.image && (
                <img
                  src={mutation.data.image}
                  alt="Generated t-shirt design"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              {!mutation.isPending && !mutation.data?.image && (
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-center">
                    <div
                      className="mx-auto font-bold leading-none tracking-tight text-muted-foreground"
                      style={{ fontFamily: "var(--font-display)", fontSize: "clamp(4rem, 14vw, 9rem)" }}
                    >
                      404
                    </div>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      No design — yet.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {mutation.data?.error && (
              <p className="mt-3 border border-destructive bg-destructive/10 px-3 py-2 font-mono text-xs uppercase tracking-[0.2em] text-destructive">
                {mutation.data.error}
              </p>
            )}

            {mutation.data?.image && (
              <div className="mt-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
                <span className="text-muted-foreground">
                  SKU // {Math.random().toString(36).slice(2, 8).toUpperCase()}
                </span>
                <a
                  href={mutation.data.image}
                  download="atelier404-tshirt.png"
                  className="bg-foreground px-3 py-1 text-background hover:bg-accent hover:text-accent-foreground"
                >
                  Download ↓
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Tick({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-4 w-4 ${className}`}
      style={{
        borderLeft: "2px solid var(--foreground)",
        borderTop: "2px solid var(--foreground)",
        margin: "-2px",
      }}
    />
  );
}
