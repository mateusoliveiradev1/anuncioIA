import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

export function Benefits() {
  const { benefits } = copy;

  return (
    <section
      id="beneficios"
      className="border-b-4 border-heavy bg-surface py-20 md:py-28"
      aria-labelledby="benefits-title"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <SectionLabel>{benefits.label}</SectionLabel>
          <h2
            id="benefits-title"
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            {benefits.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
            {benefits.subtitle}
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-0 border-2 border-heavy md:grid-cols-2 lg:grid-cols-4">
          {benefits.items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.06}>
              <article
                className={`flex h-full flex-col bg-surface-2 p-8 ${
                  i > 0 ? "border-t-2 border-heavy md:border-t-0 md:border-l-2" : ""
                }`}
              >
                <span className="font-display text-4xl font-black text-accent/30">
                  {item.num}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-3 flex-1 text-muted leading-relaxed">{item.text}</p>
                <p className="mt-5 border-t-2 border-heavy pt-4 text-xs font-bold uppercase tracking-wider text-accent">
                  {item.proof}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
