import { copy } from "@/lib/content/copy";

function ProductThumb({ variant }: { variant: "dim" | "bright" }) {
  return (
    <div
      className={`flex h-14 w-14 shrink-0 items-center justify-center border-2 border-heavy ${
        variant === "dim" ? "bg-surface-2" : "bg-surface"
      }`}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-muted" fill="currentColor">
        <path d="M8 18a6 6 0 0 1 12 0v2H8v-2zm6-8a8 8 0 0 0-8 8v4h16v-4a8 8 0 0 0-8-8z" />
      </svg>
    </div>
  );
}

export function HeroBeforeAfter() {
  const { demo, proof } = copy.hero;

  return (
    <div data-testid="hero-demo">
      <div className="card-heavy overflow-hidden">
        {/* Chrome do marketplace */}
        <div className="flex items-center justify-between border-b-2 border-heavy bg-ink-2 px-3 py-2 md:px-4">
          <div className="flex items-center gap-2">
            <span className="text-[0.6rem] font-bold uppercase tracking-widest text-muted">
              {demo.eyebrow}
            </span>
            <span className="hidden text-[0.6rem] text-muted sm:inline">
              · {demo.category}
            </span>
          </div>
          <span className="bg-accent px-2 py-0.5 text-[0.6rem] font-bold uppercase text-white">
            {demo.platforms}
          </span>
        </div>

        <div className="grid md:grid-cols-2">
          {/* Antes */}
          <div className="border-b-2 border-heavy bg-surface-2/50 p-4 md:border-b-0 md:border-r-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.65rem] font-bold uppercase text-muted">
                {demo.before.label}
              </p>
              <span className="border border-heavy px-1.5 py-0.5 text-[0.55rem] font-bold uppercase text-muted line-through">
                {demo.timeBefore}
              </span>
            </div>

            <div className="mt-3 flex gap-3">
              <ProductThumb variant="dim" />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted line-through decoration-heavy/40">
                  {demo.before.title}
                </p>
                <ul className="mt-2 space-y-0.5">
                  {demo.before.bullets.map((b) => (
                    <li key={b} className="text-[0.65rem] text-muted/80">
                      · {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {demo.before.issues.map((issue) => (
                <li
                  key={issue}
                  className="border border-heavy bg-surface px-1.5 py-0.5 text-[0.55rem] font-bold uppercase text-muted"
                >
                  ✕ {issue}
                </li>
              ))}
            </ul>
          </div>

          {/* Depois */}
          <div className="relative bg-surface p-4">
            <div
              className="pointer-events-none absolute -left-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center border-2 border-heavy bg-accent text-xs font-black text-white md:flex"
              aria-hidden
            >
              →
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.65rem] font-bold uppercase text-accent">
                {demo.after.label}
              </p>
              <span className="border-2 border-accent bg-accent/10 px-1.5 py-0.5 text-[0.55rem] font-bold uppercase text-accent">
                {demo.timeAfter}
              </span>
            </div>

            <div className="mt-3 flex gap-3">
              <ProductThumb variant="bright" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold leading-snug">
                  {demo.after.title}
                </p>
                <ul className="mt-2 space-y-0.5">
                  {demo.after.bullets.map((b) => (
                    <li key={b} className="text-xs text-cream/90">
                      — {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-3 border-t border-line pt-3 text-[0.7rem] leading-relaxed text-muted">
              {demo.after.description}
            </p>
          </div>
        </div>

        {/* Barra de resultado ilustrativa */}
        <div className="grid grid-cols-2 border-t-2 border-heavy text-center text-[0.6rem] font-bold uppercase tracking-wider">
          <div className="border-r-2 border-heavy bg-surface-2 px-3 py-2 text-muted">
            Clique estimado · baixo
          </div>
          <div className="bg-accent/15 px-3 py-2 text-accent">
            Clareza · alta · publicável
          </div>
        </div>
      </div>

      <p className="mt-3 text-[0.65rem] text-muted">{proof}</p>
    </div>
  );
}
