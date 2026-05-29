import { copy } from "@/lib/content/copy";

export type HeadlineVariant = keyof typeof copy.hero.variants;

export function getHeadlineVariant(): HeadlineVariant {
  const raw = (process.env.NEXT_PUBLIC_HEADLINE_VARIANT ?? "a").toLowerCase();
  if (raw in copy.hero.variants) return raw as HeadlineVariant;
  return "a";
}

export function getHeroHeadline() {
  const variant = getHeadlineVariant();
  return copy.hero.variants[variant];
}
