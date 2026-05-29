import { Button } from "@/components/ui/Button";

import { FadeIn } from "@/components/FadeIn";

import Link from "next/link";

import type { PageContent } from "@/lib/content/pages";



export function ContentPage({ content }: { content: PageContent }) {

  const isLegal = content.kind === "legal";



  return (

    <article className="pb-20 pt-28 md:pb-28 md:pt-36">

      <div className="mx-auto max-w-3xl px-5">

        <FadeIn>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">

            {content.eyebrow}

          </p>

          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">

            {content.title}

          </h1>

          <p className="mt-5 border-l-4 border-accent pl-5 text-lg text-muted leading-relaxed">

            {content.lead}

          </p>

          {content.updatedAt && (

            <p className="mt-6 inline-block border-2 border-heavy bg-surface-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-muted">

              Atualizado em {content.updatedAt}

            </p>

          )}

        </FadeIn>



        {content.contactChannels && content.contactChannels.length > 0 && (

          <FadeIn delay={0.05}>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              {content.contactChannels.map((channel) => (

                <div

                  key={channel.label}

                  className="border-2 border-heavy bg-surface-2 p-6"

                >

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">

                    {channel.label}

                  </p>

                  <p className="mt-3 font-display text-lg font-bold">{channel.value}</p>

                  {channel.note && (

                    <p className="mt-2 text-sm text-muted leading-relaxed">

                      {channel.note}

                    </p>

                  )}

                  <Button

                    href={channel.href}

                    external={false}

                    variant="secondary"

                    className="mt-5 w-full justify-center sm:w-auto"

                  >

                    {channel.action}

                  </Button>

                </div>

              ))}

            </div>

          </FadeIn>

        )}



        <div className="mt-14 space-y-10">

          {content.sections.map((section, i) => (

            <FadeIn key={section.heading} delay={i * 0.04}>

              <section

                className={`border-2 border-heavy bg-surface p-6 md:p-8 ${

                  isLegal ? "border-l-4 border-l-accent" : ""

                }`}

              >

                <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold tracking-tight">

                  {isLegal && (

                    <span className="font-display text-sm font-black text-accent/50">

                      {String(i + 1).padStart(2, "0")}

                    </span>

                  )}

                  {section.heading}

                </h2>

                <div className="mt-4 space-y-4 text-muted leading-relaxed">

                  {section.paragraphs.map((p, pi) => (

                    <p key={`${section.heading}-p-${pi}`}>{p}</p>

                  ))}

                </div>

                {section.list && (

                  <ul className="mt-5 space-y-2.5 border-t-2 border-heavy pt-5">

                    {section.list.map((item) => (

                      <li

                        key={item}

                        className="flex gap-3 text-sm text-cream before:mt-0.5 before:shrink-0 before:font-bold before:text-accent before:content-['—']"

                      >

                        {item}

                      </li>

                    ))}

                  </ul>

                )}

                {section.callout && (

                  <div

                    className={`mt-5 border-2 border-heavy px-5 py-4 text-sm leading-relaxed ${

                      section.callout.type === "warning"

                        ? "bg-surface-2 text-cream"

                        : "bg-ink-2 text-cream/90"

                    }`}

                    role="note"

                  >

                    <p className="text-xs font-bold uppercase tracking-wider text-accent">

                      {section.callout.type === "warning" ? "Atenção" : "Importante"}

                    </p>

                    <p className="mt-2">{section.callout.text}</p>

                  </div>

                )}

              </section>

            </FadeIn>

          ))}

        </div>



        {content.footerNote && (

          <FadeIn delay={0.1}>

            <p className="mt-10 border-l-4 border-heavy pl-5 text-sm text-muted leading-relaxed">

              {content.footerNote}

            </p>

          </FadeIn>

        )}



        {content.cta && (

          <FadeIn delay={0.12}>

            <div className="mt-12 border-4 border-heavy bg-surface-2 p-8 text-center md:p-10">

              <p className="font-display text-2xl font-bold">{content.cta.title}</p>

              <p className="mx-auto mt-3 max-w-md text-muted leading-relaxed">

                {content.cta.text}

              </p>

              <Button href={content.cta.href} className="mt-6">

                {content.cta.buttonLabel}

              </Button>

            </div>

          </FadeIn>

        )}



        {content.relatedLinks && content.relatedLinks.length > 0 && (

          <FadeIn delay={0.14}>

            <nav

              className="mt-12 border-t-2 border-heavy pt-8"

              aria-label="Páginas relacionadas"

            >

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">

                Veja também

              </p>

              <ul className="mt-4 flex flex-wrap gap-3">

                {content.relatedLinks.map((link) => (

                  <li key={link.href}>

                    <Link

                      href={link.href}

                      className="inline-block border-2 border-heavy bg-surface px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"

                    >

                      {link.label}

                    </Link>

                  </li>

                ))}

              </ul>

            </nav>

          </FadeIn>

        )}

      </div>

    </article>

  );

}


