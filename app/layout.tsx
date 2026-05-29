import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import { Libre_Baskerville, Outfit } from "next/font/google";
import "./globals.css";

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anuncioia.vercel.app";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AnúncioIA — Prompts IA para Anúncios Mercado Livre e Shopee",
  description:
    "Pare de perder horas por anúncio. Pack com 50 prompts + guia PDF para Mercado Livre e Shopee. Lista de espera com preço de lançamento R$ 47.",
  alternates: { canonical: "/" },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "AnúncioIA — Prompts IA para Anúncios Mercado Livre e Shopee",
    description:
      "Crie anúncios completos em minutos com 50 prompts + guia PDF. Lista de espera aberta.",
    images: [{ url: "/og-cover.svg", width: 1200, height: 630 }],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "AnúncioIA — Prompts IA para Anúncios Mercado Livre e Shopee",
    description: "Pack de prompts e guia para sellers BR.",
    images: ["/og-cover.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${libre.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="grain mesh-bg min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
