import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

function PdfMock() {
  const { pdf } = copy.packPreview.mocks;
  return (
    <div className="flex h-full flex-col border-2 border-heavy bg-surface">
      <div className="flex items-center gap-2 border-b-2 border-heavy bg-ink-2 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
        <span className="text-[0.6rem] font-bold uppercase tracking-wider text-muted">
          {pdf.filename}
        </span>
      </div>
      <div className="flex-1 space-y-2 p-4">
        <p className="font-display text-sm font-bold">{pdf.title}</p>
        {pdf.chapters.map((ch) => (
          <div key={ch} className="flex items-center gap-2 text-xs text-muted">
            <span className="h-1 w-3 bg-accent" aria-hidden />
            {ch}
          </div>
        ))}
        <div className="mt-3 space-y-1.5 border-t border-line pt-3">
          {pdf.lines.map((_, i) => (
            <div
              key={`pdf-line-${i}`}
              className={`h-1.5 rounded-sm bg-surface-2 ${i === 0 ? "w-full" : i === 1 ? "w-4/5" : "w-3/5"}`}
              aria-hidden
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SheetMock() {
  const { sheet } = copy.packPreview.mocks;
  return (
    <div className="flex h-full flex-col border-2 border-heavy bg-surface">
      <div className="border-b-2 border-heavy bg-accent/15 px-3 py-2">
        <span className="text-[0.6rem] font-bold uppercase tracking-wider text-accent">
          {sheet.filename}
        </span>
      </div>
      <div className="grid grid-cols-4 border-b border-heavy text-[0.55rem] font-bold uppercase tracking-wide">
        {sheet.headers.map((h, i) => (
          <div
            key={h}
            className={`border-heavy px-2 py-1.5 ${i > 0 ? "border-l" : ""} bg-surface-2 text-muted`}
          >
            {h}
          </div>
        ))}
      </div>
      {sheet.rows.map((row, ri) => (
        <div
          key={row.sku}
          className={`grid grid-cols-4 text-[0.6rem] ${ri > 0 ? "border-t border-line" : ""}`}
        >
          <div className="px-2 py-1.5 font-medium">{row.sku}</div>
          <div className="border-l border-line px-2 py-1.5 text-muted">{row.cat}</div>
          <div className="border-l border-line px-2 py-1.5 text-muted">{row.prompt}</div>
          <div className="border-l border-line px-2 py-1.5">
            <span
              className={`inline-block px-1 py-0.5 text-[0.5rem] font-bold uppercase ${
                row.status === "Publicado"
                  ? "bg-accent/20 text-accent"
                  : "bg-surface-2 text-muted"
              }`}
            >
              {row.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function PromptMock() {
  const { prompt } = copy.packPreview.mocks;
  return (
    <div className="flex h-full flex-col border-2 border-heavy bg-surface">
      <div className="flex items-center justify-between border-b-2 border-heavy bg-ink-2 px-3 py-2">
        <span className="text-[0.6rem] font-bold uppercase tracking-wider text-muted">
          {prompt.label}
        </span>
        <span className="text-[0.55rem] font-bold uppercase text-accent">
          {prompt.category}
        </span>
      </div>
      <div className="flex-1 space-y-3 p-4">
        <div className="rounded-[var(--radius-ui)] border border-line bg-surface-2 p-3">
          <p className="text-[0.6rem] font-bold uppercase text-muted">Prompt</p>
          <p className="mt-1 text-xs leading-relaxed text-cream/90">{prompt.text}</p>
        </div>
        <div className="rounded-[var(--radius-ui)] border-2 border-accent/40 bg-accent/5 p-3">
          <p className="text-[0.6rem] font-bold uppercase text-accent">Saída (trecho)</p>
          <p className="mt-1 font-display text-xs font-bold leading-snug">
            {prompt.outputTitle}
          </p>
          <ul className="mt-1.5 space-y-0.5">
            {prompt.outputBullets.map((b) => (
              <li key={b} className="text-[0.65rem] text-muted">
                — {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const mockComponents = {
  pdf: PdfMock,
  sheet: SheetMock,
  prompt: PromptMock,
} as const;

export function PackPreview() {
  const { packPreview } = copy;

  return (
    <section
      id="por-dentro"
      className="border-b-4 border-heavy bg-surface py-20 md:py-28"
      aria-labelledby="pack-preview-title"
      data-testid="pack-preview"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <SectionLabel>{packPreview.label}</SectionLabel>
          <h2
            id="pack-preview-title"
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            {packPreview.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
            {packPreview.subtitle}
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packPreview.items.map((item, i) => {
            const Mock = mockComponents[item.mock];
            return (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div className="flex h-full flex-col">
                  <div className="min-h-[220px] flex-1 lg:min-h-[240px]">
                    <Mock />
                  </div>
                  <div className="mt-4 border-l-4 border-accent pl-4">
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.15}>
          <p className="mt-10 text-center text-xs text-muted">{packPreview.note}</p>
        </FadeIn>
      </div>
    </section>
  );
}
