import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

export function Includes() {
  const { includes } = copy;

  return (
    <section
      id="o-pack"
      className="border-y-4 border-heavy bg-ink-2 py-20 md:py-28"
      aria-labelledby="includes-title"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <SectionLabel>{includes.label}</SectionLabel>
          <h2
            id="includes-title"
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            {includes.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted leading-relaxed">
            {includes.subtitle}
          </p>
        </FadeIn>

        <ul className="mt-12 border-2 border-heavy bg-surface">
          {includes.items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.05}>
              <li
                className={`grid gap-3 px-6 py-6 md:grid-cols-[1fr_auto] md:items-start md:gap-6 ${
                  i > 0 ? "border-t-2 border-heavy" : ""
                }`}
              >
                <div className="flex gap-4">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border-2 border-heavy bg-accent text-xs font-bold text-white"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 font-medium leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
                <span className="ml-11 w-fit border-2 border-heavy bg-surface-2 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent md:ml-0">
                  {item.tag}
                </span>
              </li>
            </FadeIn>
          ))}
        </ul>

        <FadeIn delay={0.15}>
          <p className="mt-8 border-l-4 border-accent pl-5 text-sm font-semibold leading-relaxed text-cream/90 md:text-base">
            {includes.footer}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
