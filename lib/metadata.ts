import { siteConfig } from "@/lib/cta";
import type { Metadata } from "next";

export function pageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: "/og-cover.svg", width: 1200, height: 630 }],
    },
  };
}
