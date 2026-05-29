import { Benefits } from "@/components/Benefits";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { PageShell } from "@/components/PageShell";
import { HowItWorks } from "@/components/HowItWorks";
import { Includes } from "@/components/Includes";
import { PackPreview } from "@/components/PackPreview";
import { RiskReversal } from "@/components/RiskReversal";
import { StickyCta } from "@/components/StickyCta";
import { Testimonial } from "@/components/Testimonial";
import { WaitlistForm } from "@/components/WaitlistForm";
import { siteConfig } from "@/lib/cta";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "O que é o pack AnúncioIA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É um conjunto de 50 prompts, guia em PDF, exemplos de anúncios e planilha para vendedores criarem títulos e descrições com IA.",
      },
    },
    {
      "@type": "Question",
      name: "Serve para Mercado Livre e Shopee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim. Os prompts e o guia foram pensados para marketplaces brasileiros.",
      },
    },
    {
      "@type": "Question",
      name: "Preciso saber programar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Não. Você copia os prompts para ChatGPT, Claude ou similar.",
      },
    },
    {
      "@type": "Question",
      name: "Quando posso comprar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Entre na lista de espera nesta página.",
      },
    },
    {
      "@type": "Question",
      name: "Posso copiar anúncio de concorrente?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Não recomendamos. O pack ensina copy original.",
      },
    },
    {
      "@type": "Question",
      name: "Qual o preço?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O lançamento será por volta de R$ 47, com garantia de 7 dias na Hotmart.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: siteConfig.name,
            description: "Prompts IA para anúncios Mercado Livre e Shopee",
            inLanguage: "pt-BR",
            url: siteConfig.url,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageShell>
        <Hero />
        <Benefits />
        <HowItWorks />
        <PackPreview />
        <ComparisonTable />
        <Includes />
        <Testimonial />
        <FAQ />
        <RiskReversal />
        <WaitlistForm />
        <StickyCta />
      </PageShell>
    </>
  );
}
