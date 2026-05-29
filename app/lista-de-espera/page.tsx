import { PageShell } from "@/components/PageShell";
import { WaitlistPageContent } from "@/components/WaitlistPageContent";
import { siteConfig } from "@/lib/cta";
import { WAITLIST_PATH } from "@/lib/paths";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lista de espera — AnúncioIA",
  description:
    "Anúncio completo em 10 minutos, sem copiar concorrente. Entre na lista e garanta aviso + preço de lançamento R$ 47.",
  alternates: { canonical: WAITLIST_PATH },
  openGraph: {
    title: "Lista de espera — AnúncioIA",
    description:
      "Seja avisado no lançamento do pack de prompts IA para sellers BR.",
    url: `${siteConfig.url}${WAITLIST_PATH}`,
    images: [{ url: "/og-cover.svg", width: 1200, height: 630 }],
  },
};

export default function WaitlistPage() {
  return (
    <PageShell>
      <WaitlistPageContent />
    </PageShell>
  );
}
