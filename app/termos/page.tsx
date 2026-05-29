import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { termsPage } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { TERMS_PATH } from "@/lib/paths";

export const metadata = pageMetadata(
  "Termos de uso — AnúncioIA",
  "Termos de uso do site e licença do pack digital AnúncioIA: entrega Hotmart, garantia, uso permitido e responsabilidades.",
  TERMS_PATH
);

export default function TermsPage() {
  return (
    <PageShell>
      <ContentPage content={termsPage} />
    </PageShell>
  );
}
