"use client";

import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { WaitlistForm } from "@/components/WaitlistForm";
import { copy } from "@/lib/content/copy";
import Link from "next/link";

const c = copy.waitlist.page;

export function WaitlistPageContent() {
  return (
    <>
      <section className="border-b-4 border-heavy pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-4xl px-5">
          <FadeIn>
            <SectionLabel>{c.eyebrow}</SectionLabel>
            <h1
              className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.1rem]"
              data-testid="waitlist-page-title"
            >
              {c.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed md:text-xl">
              {c.subhead}
            </p>
            <p className="mt-6 inline-block border-2 border-heavy bg-surface-2 px-4 py-2 text-sm font-bold">
              {c.priceAnchor}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="border-b-4 border-heavy bg-surface-2 py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <FadeIn>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              {c.problemTitle}
            </h2>
            <ul className="mt-8 space-y-4">
              {c.problems.map((problem) => (
                <li
                  key={problem}
                  className="border-l-4 border-accent pl-5 text-lg leading-relaxed text-cream"
                >
                  {problem}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-muted">{c.notFor}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <FadeIn>
            <SectionLabel>Entrega</SectionLabel>
            <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
              {c.stackTitle}
            </h2>
          </FadeIn>
          <div className="mt-10 border-2 border-heavy">
            {c.stack.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.04}>
                <div
                  className={`grid gap-2 bg-surface p-6 md:grid-cols-[10rem_1fr] md:gap-6 ${i > 0 ? "border-t-2 border-heavy" : ""}`}
                >
                  <p className="font-display text-lg font-bold text-accent">
                    {item.title}
                  </p>
                  <p className="text-muted leading-relaxed">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <WaitlistForm emailInputId="waitlist-page-email" variant="page" />

      <p className="mx-auto max-w-4xl px-5 pb-16 text-center text-sm text-muted">
        <Link href="/" className="font-semibold text-accent hover:underline">
          {c.back}
        </Link>
      </p>
    </>
  );
}
