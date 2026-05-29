import { WAITLIST_PATH } from "@/lib/paths";

export const CTA_MODES = {
  WAITLIST: "waitlist",
  CHECKOUT: "checkout",
} as const;

export type CtaMode = (typeof CTA_MODES)[keyof typeof CTA_MODES];

export function isValidCheckoutUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname.includes("hotmart");
  } catch {
    return false;
  }
}

export function buildPrimaryCtaHref(
  mode: CtaMode,
  checkoutUrl: string
): { href: string; external?: boolean } {
  if (mode === CTA_MODES.CHECKOUT) {
    if (!isValidCheckoutUrl(checkoutUrl)) {
      throw new Error("Invalid Hotmart checkout URL");
    }
    return { href: checkoutUrl, external: true };
  }
  return { href: WAITLIST_PATH };
}

export function buildWaitlistMailto(email: string, mailtoBase: string): string {
  const subject = encodeURIComponent("Lista de espera — AnúncioIA");
  const body = encodeURIComponent(
    `Quero entrar na lista de espera.\n\nE-mail: ${email}`
  );
  const base = mailtoBase.includes("?") ? mailtoBase.split("?")[0] : mailtoBase;
  return `mailto:${base}?subject=${subject}&body=${body}`;
}

export const siteConfig = {
  name: "AnúncioIA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://projeto01-flame.vercel.app",
  ctaMode: (process.env.NEXT_PUBLIC_CTA_MODE ?? "waitlist") as CtaMode,
  checkoutUrl: process.env.NEXT_PUBLIC_HOTMART_URL ?? "https://pay.hotmart.com/",
  waitlistMailto: process.env.NEXT_PUBLIC_WAITLIST_MAILTO ?? "contato@anuncioia.com.br",
};
