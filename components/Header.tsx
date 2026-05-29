"use client";

import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { buildPrimaryCtaHref, siteConfig } from "@/lib/cta";
import { cn } from "@/lib/utils";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const cta = buildPrimaryCtaHref(siteConfig.ctaMode, siteConfig.checkoutUrl);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 32);
  });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b-4 transition-colors duration-200",
        scrolled
          ? "border-heavy bg-surface/95 backdrop-blur-sm"
          : "border-transparent bg-ink/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-3 px-5">
        <Logo />
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Button
            href={cta.href}
            external={cta.external}
            variant="primary"
            className="!px-4 !py-2.5 text-xs sm:!px-5 sm:text-sm"
            testId="header-cta"
          >
            Garantir vaga
          </Button>
        </div>
      </div>
    </header>
  );
}
