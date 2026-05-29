import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { copy } from "@/lib/content/copy";

export function Testimonial() {
  const { testimonials } = copy;

  return (
    <section className="band-heavy py-16 md:py-24" aria-labelledby="proof-title">
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <SectionLabel className="!border-accent !text-ink">
            {testimonials.label}
          </SectionLabel>
          <h2
            id="proof-title"
            className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl"
          >
            {testimonials.title}
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-0 border-2 border-heavy md:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <FadeIn key={item.niche} delay={i * 0.06}>
              <blockquote
                className={`flex h-full flex-col bg-heavy/40 p-6 md:p-8 ${
                  i > 0 ? "border-t-2 border-heavy md:border-t-0 md:border-l-2" : ""
                }`}
              >
                <span className="inline-block w-fit border border-accent/50 bg-accent/10 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-accent">
                  {item.niche}
                </span>
                <p className="mt-4 flex-1 font-display text-lg font-bold leading-snug text-ink md:text-xl">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-5 text-sm not-italic text-ink/70">
                  {item.cite}
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.15}>
          <p className="mt-8 text-center text-xs text-ink/60">{testimonials.disclaimer}</p>
        </FadeIn>
      </div>
    </section>
  );
}
