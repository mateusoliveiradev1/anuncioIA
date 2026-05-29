import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

export function FAQ() {
  const { faq } = copy;

  return (
    <section className="bg-surface py-20 md:py-28" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-5">
        <FadeIn>
          <SectionLabel className="text-center">FAQ</SectionLabel>
          <h2
            id="faq-title"
            className="mt-3 text-center font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            {faq.title}
          </h2>
        </FadeIn>

        <div className="mt-12 border-2 border-heavy">
          {faq.items.map((item, i) => (
            <FadeIn key={item.q} delay={i * 0.04}>
              <details
                className={`group bg-surface ${i > 0 ? "border-t-2 border-heavy" : ""}`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="text-xl font-bold text-accent group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="border-t-2 border-heavy px-6 pb-5 pt-4 text-muted leading-relaxed">
                  {item.a}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
