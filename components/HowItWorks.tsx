import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

export function HowItWorks() {
  const { howItWorks } = copy;

  return (
    <section
      id="como-funciona"
      className="py-20 md:py-28"
      aria-labelledby="how-title"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <SectionLabel>{howItWorks.label}</SectionLabel>
          <h2
            id="how-title"
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            {howItWorks.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
            {howItWorks.subtitle}
          </p>
        </FadeIn>

        <ol className="mt-12 grid gap-0 border-2 border-heavy md:grid-cols-3">
          {howItWorks.steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.08}>
              <li
                className={`flex h-full flex-col bg-surface p-8 ${
                  i > 0 ? "border-t-2 border-heavy md:border-t-0 md:border-l-2" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-5xl font-black text-heavy/10 dark:text-ink/20">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="shrink-0 border-2 border-heavy bg-surface-2 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-muted leading-relaxed">{step.text}</p>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
