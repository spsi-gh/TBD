import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="border-b border-foreground bg-background">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <Link to="/" className="font-mono text-xs uppercase tracking-[0.2em]">
          ATELIER<span className="text-muted-foreground">//</span>404
        </Link>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.2em] md:flex">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{ className: "bg-accent text-accent-foreground" }}
            className="px-1 hover:bg-accent hover:text-accent-foreground"
          >
            Home
          </Link>
          <Link
            to="/studio"
            activeProps={{ className: "bg-accent text-accent-foreground" }}
            className="px-1 hover:bg-accent hover:text-accent-foreground"
          >
            Studio
          </Link>
          <Link
            to="/about"
            activeProps={{ className: "bg-accent text-accent-foreground" }}
            className="px-1 hover:bg-accent hover:text-accent-foreground"
          >
            About
          </Link>
        </nav>
        <div className="font-mono text-xs uppercase tracking-[0.2em]">EST. 2026</div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-end">
        <div
          className="font-bold leading-none tracking-tight"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 10vw, 7rem)" }}
        >
          ATELIER<span className="text-accent">//</span>404
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.25em]">
          © 2026 — All prompts welcome.
        </div>
      </div>
    </footer>
  );
}
