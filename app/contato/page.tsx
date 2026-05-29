import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { contactPage } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_PATH } from "@/lib/paths";

export const metadata = pageMetadata(
  "Contato — AnúncioIA",
  "E-mail oficial, prazo de resposta, suporte pós-compra Hotmart e informações sobre afiliados do pack AnúncioIA.",
  CONTACT_PATH
);

export default function ContactPage() {
  return (
    <PageShell>
      <ContentPage content={contactPage} />
    </PageShell>
  );
}
