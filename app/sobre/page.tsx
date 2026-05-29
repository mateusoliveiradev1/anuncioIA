import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { aboutPage } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { ABOUT_PATH } from "@/lib/paths";

export const metadata = pageMetadata(
  "Sobre — AnúncioIA",
  "Conheça a missão, o pack de 50 prompts + PDF guia e os compromissos da marca AnúncioIA para sellers de Mercado Livre e Shopee.",
  ABOUT_PATH
);

export default function AboutPage() {
  return (
    <PageShell>
      <ContentPage content={aboutPage} />
    </PageShell>
  );
}
