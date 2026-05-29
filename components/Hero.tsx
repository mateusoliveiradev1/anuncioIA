"use client";

import { HeroBeforeAfter } from "@/components/HeroBeforeAfter";
import { Button } from "@/components/ui/Button";
import { UrgencyStrip } from "@/components/UrgencyStrip";
import { FadeIn } from "@/components/FadeIn";
import { buildPrimaryCtaHref, siteConfig } from "@/lib/cta";
import { copy } from "@/lib/content/copy";
import { getHeroHeadline } from "@/lib/content/headline";

export function Hero() {
  const cta = buildPrimaryCtaHref(siteConfig.ctaMode, siteConfig.checkoutUrl);
  const { hero } = copy;
  const headline = getHeroHeadline();

  return (
    <section className="relative border-b-4 border-heavy pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <FadeIn>
            <p className="kicker">{hero.kicker}</p>
          </FadeIn>

          <FadeIn delay={0.03}>
            <UrgencyStrip className="mt-5 max-w-xl" />
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.15rem]"
              data-testid="hero-title"
            >
              {headline.headline}{" "}
              <span className="underline decoration-accent decoration-4 underline-offset-4">
                {headline.headlineLine2}
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
              {hero.subhead}
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <dl className="mt-10 grid grid-cols-3 gap-0 border-2 border-heavy">
              {hero.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`bg-surface px-3 py-4 md:px-5 ${i > 0 ? "border-l-2 border-heavy" : ""}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold md:text-3xl">
                    {s.value}
                  </dd>
                  <dd className="mt-1 text-[0.65rem] font-bold uppercase tracking-wider text-muted md:text-xs">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={cta.href} external={cta.external} testId="hero-cta">
                {hero.ctaPrimary}
              </Button>
              <Button href="#como-funciona" variant="secondary">
                {hero.ctaSecondary}
              </Button>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} className="lg:pt-4">
          <HeroBeforeAfter />
        </FadeIn>
      </div>
    </section>
  );
}
