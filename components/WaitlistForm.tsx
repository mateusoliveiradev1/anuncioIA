"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/FadeIn";
import { UrgencyStrip } from "@/components/UrgencyStrip";
import { buildWaitlistMailto, siteConfig } from "@/lib/cta";
import { copy } from "@/lib/content/copy";
import { WAITLIST_PATH } from "@/lib/paths";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FormEvent, useState } from "react";

type WaitlistFormProps = {
  emailInputId?: string;
  className?: string;
  /** Página dedicada: layout mais largo, sem link para /lista-de-espera */
  variant?: "home" | "page";
};

export function WaitlistForm({
  emailInputId = "email",
  className,
  variant = "home",
}: WaitlistFormProps) {
  const [feedback, setFeedback] = useState("");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    if (!email.includes("@")) {
      setFeedback("Informe um e-mail válido para receber o aviso.");
      return;
    }
    window.location.href = buildWaitlistMailto(email, siteConfig.waitlistMailto);
    setFeedback("Abrindo seu e-mail — confirme o envio para entrar na lista.");
  }

  const page = copy.waitlist.page;
  const home = copy.waitlist.home;
  const headline = variant === "page" ? page.formHeadline : home.headline;
  const subhead = variant === "page" ? page.formSubhead : home.subhead;
  const cta = variant === "page" ? page.cta : home.cta;
  const bullets = variant === "page" ? [] : home.bullets;
  const microcopy =
    variant === "page"
      ? `${page.guarantee} · ${page.priceAnchor}`
      : home.microcopy;

  return (
    <section
      id="waitlist"
      className={cn(
        variant === "home" ? "pb-24 pt-4 md:pb-32" : "pb-16 pt-4 md:pb-24",
        className
      )}
      aria-labelledby="waitlist-title"
    >
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <div
            className={cn(
              "grid overflow-hidden border-4 border-heavy",
              variant === "home"
                ? "lg:grid-cols-[1.15fr_0.85fr]"
                : "max-w-3xl mx-auto"
            )}
          >
            {variant === "home" && (
              <div className="band-heavy flex flex-col justify-center p-8 md:p-12 lg:p-14">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {copy.waitlist.home.eyebrow}
                </p>
                <h2
                  id="waitlist-title"
                  className="mt-4 font-display text-3xl font-bold leading-tight text-ink md:text-4xl"
                >
                  {copy.waitlist.home.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/80 md:text-lg">
                  {copy.waitlist.home.subhead}
                </p>
                <ul className="mt-8 space-y-3">
                  {bullets.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink/90 md:text-base"
                    >
                      <span
                        className="mt-1 h-2 w-2 shrink-0 bg-accent"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-4">
                  <UrgencyStrip />
                  <p className="text-xs font-bold uppercase tracking-wider text-ink/60">
                    {copy.waitlist.page.priceAnchor}
                  </p>
                </div>
              </div>
            )}

            <div
              className={cn(
                "bg-surface p-8 md:p-10",
                variant === "page" && "text-center"
              )}
            >
              {variant === "page" && (
                <>
                  <h2
                    id="waitlist-title"
                    className="font-display text-2xl font-bold md:text-3xl"
                  >
                    {headline}
                  </h2>
                  <p className="mt-3 text-muted">{subhead}</p>
                </>
              )}

              {variant === "home" && (
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Seu e-mail
                </p>
              )}

              {variant === "page" && (
                <UrgencyStrip variant="compact" className="mt-6" />
              )}

              <form
                onSubmit={onSubmit}
                className={cn(
                  "mt-6 flex flex-col gap-3",
                  variant === "home" ? "" : "sm:mx-auto sm:max-w-md"
                )}
                data-testid="waitlist-form"
              >
                <label className="sr-only" htmlFor={emailInputId}>
                  E-mail para lista de espera
                </label>
                <input
                  id={emailInputId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={
                    variant === "page"
                      ? copy.waitlist.home.placeholder
                      : copy.waitlist.home.placeholder
                  }
                  className="w-full rounded-[var(--radius-ui)] border-2 border-heavy bg-surface-2 px-5 py-4 text-cream placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
                <Button type="submit" className="w-full justify-center !py-4">
                  {cta}
                </Button>
              </form>

              {feedback && (
                <p
                  className="mt-4 text-sm font-semibold text-accent"
                  role="status"
                >
                  {feedback}
                </p>
              )}

              <p className="mt-5 text-xs leading-relaxed text-muted">
                {microcopy}
              </p>

              {variant === "home" && (
                <p className="mt-4 text-sm">
                  <Link
                    href={WAITLIST_PATH}
                    className="font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {copy.waitlist.home.linkDetail}
                  </Link>
                </p>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
