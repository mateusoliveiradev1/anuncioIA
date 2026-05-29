import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { privacyPage } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { PRIVACY_PATH } from "@/lib/paths";

export const metadata = pageMetadata(
  "Privacidade — AnúncioIA",
  "Política de privacidade LGPD: dados coletados, finalidades, cookies, direitos do titular e contato do AnúncioIA.",
  PRIVACY_PATH
);

export default function PrivacyPage() {
  return (
    <PageShell>
      <ContentPage content={privacyPage} />
    </PageShell>
  );
}
