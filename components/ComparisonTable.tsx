import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

function CellValue({ value, positive }: { value: string; positive?: boolean }) {
  const isYes = value === "Sim" || value.startsWith("Sim");
  const isNo = value === "Não" || value.startsWith("Não");

  return (
    <span
      className={
        positive === true
          ? "font-semibold text-accent"
          : positive === false
            ? "text-muted"
            : isYes
              ? "font-semibold text-accent"
              : isNo
                ? "text-muted line-through decoration-heavy/30"
                : "text-cream"
      }
    >
      {value}
    </span>
  );
}

export function ComparisonTable() {
  const { comparison } = copy;

  return (
    <section
      id="comparativo"
      className="py-20 md:py-28"
      aria-labelledby="comparison-title"
      data-testid="comparison-table"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <SectionLabel>{comparison.label}</SectionLabel>
          <h2
            id="comparison-title"
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            {comparison.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
            {comparison.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="mt-12 overflow-x-auto border-2 border-heavy">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-heavy bg-surface-2">
                  <th className="px-4 py-4 font-display text-base font-bold md:px-6">
                    {comparison.columns.feature}
                  </th>
                  <th className="border-l-2 border-heavy px-4 py-4 text-center font-display text-base font-bold text-muted md:px-6">
                    {comparison.columns.without}
                  </th>
                  <th className="border-l-2 border-heavy bg-accent/10 px-4 py-4 text-center font-display text-base font-bold text-accent md:px-6">
                    {comparison.columns.with}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-heavy bg-surface ${i % 2 === 1 ? "bg-surface-2/50" : ""}`}
                  >
                    <td className="px-4 py-4 font-medium md:px-6">{row.feature}</td>
                    <td className="border-l-2 border-heavy px-4 py-4 text-center md:px-6">
                      <CellValue value={row.without} positive={false} />
                    </td>
                    <td className="border-l-2 border-heavy bg-accent/5 px-4 py-4 text-center md:px-6">
                      <CellValue value={row.with} positive={true} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <p className="mt-6 text-sm text-muted leading-relaxed">{comparison.footer}</p>
        </FadeIn>
      </div>
    </section>
  );
}
