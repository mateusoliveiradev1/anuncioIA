# AnúncioIA

Landing em **Next.js 15** + **Tailwind CSS 4** + **Framer Motion** + logo própria.

## Stack

| Camada | Tecnologia |
|--------|------------|
| Framework | Next.js (App Router) |
| Estilo | Tailwind CSS v4 |
| Animação | Framer Motion |
| Testes | Vitest + Playwright |
| Deploy | Vercel |

A pasta `site/` é a versão antiga em HTML estático (legado).

## Desenvolvimento

```powershell
cd projeto_01
npm install
npm run dev
```

Abra http://localhost:3000

## Testes

```powershell
npm run test
npm run test:e2e
npm run build
```

## Logo

- Marca: `public/logo-mark.svg`
- Wordmark no header: componente `Logo.tsx` (Unbounded + destaque laranja em **IA**)

## Variáveis de ambiente

Copie `.env.example` para `.env.local`:

- `NEXT_PUBLIC_CTA_MODE=waitlist` ou `checkout`
- `NEXT_PUBLIC_HOTMART_URL` quando Hotmart estiver pronta

## Deploy Vercel

Importe o repositório. O `vercel.json` já define framework Next.js.

Após deploy, configure Search Console com `/sitemap.xml`.
