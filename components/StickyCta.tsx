"use client";

import { Button } from "@/components/ui/Button";
import { buildPrimaryCtaHref, siteConfig } from "@/lib/cta";
import { copy } from "@/lib/content/copy";
import { useEffect, useState } from "react";

export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const cta = buildPrimaryCtaHref(siteConfig.ctaMode, siteConfig.checkoutUrl);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-heavy bg-surface/95 p-3 backdrop-blur-sm md:hidden"
      data-testid="sticky-cta"
      role="region"
      aria-label="Ação rápida"
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <p className="min-w-0 flex-1 text-xs font-semibold leading-snug text-muted">
          <span className="block font-bold text-cream">R$ 47 no lançamento</span>
          {copy.urgency.slotsRemaining} vagas restantes
        </p>
        <Button
          href={cta.href}
          external={cta.external}
          className="!px-4 !py-3 text-xs whitespace-nowrap"
        >
          Garantir vaga
        </Button>
      </div>
    </div>
  );
}
