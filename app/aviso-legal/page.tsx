import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { disclaimerPage } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { DISCLAIMER_PATH } from "@/lib/paths";

export const metadata = pageMetadata(
  "Aviso legal — AnúncioIA",
  "Avisos legais do AnúncioIA: material educativo, limites de IA, resultados, marketplaces e marcas de terceiros.",
  DISCLAIMER_PATH
);

export default function DisclaimerPage() {
  return (
    <PageShell>
      <ContentPage content={disclaimerPage} />
    </PageShell>
  );
}
