import { FadeIn } from "@/components/FadeIn";
import { copy } from "@/lib/content/copy";

export function RiskReversal() {
  const { riskReversal } = copy;

  return (
    <section
      className="border-y-2 border-heavy bg-surface-2 py-8"
      aria-label="Garantias e condições"
      data-testid="risk-reversal"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <ul className="grid gap-4 sm:grid-cols-3">
            {riskReversal.items.map((item) => (
              <li
                key={item.label}
                className="border-2 border-heavy bg-surface px-5 py-4 text-center sm:text-left"
              >
                <p className="font-display text-base font-bold">{item.label}</p>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
