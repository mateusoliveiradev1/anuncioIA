# SEO — Acceptance Criteria

## On-page
- [ ] `<title>` ≤ 60 chars, único, marca + keyword
- [ ] `<meta name="description">` 120–160 chars
- [ ] `<link rel="canonical">` absoluto ou relativo consistente
- [ ] Um `<h1>` apenas
- [ ] Hierarquia H2/H3 sem saltos
- [ ] FAQ com long-tail em perguntas

## Social
- [ ] `og:title`, `og:description`, `og:type`, `og:url`, `og:image`
- [ ] `twitter:card` summary_large_image

## Structured data
- [ ] JSON-LD `@type: WebPage` ou Product
- [ ] JSON-LD `@type: FAQPage` com ≥ 6 perguntas

## Technical files
- [ ] `/robots.txt` Allow all, Sitemap URL
- [ ] `/sitemap.xml` válido com URL da home

## Performance
- [ ] CSS crítico inline ou arquivo único leve
- [ ] JS não bloqueante (`defer`)
- [ ] Imagens com `width`/`height` ou SVG

## Automated tests
- [ ] E2E valida meta, og, canonical, JSON-LD parse
- [ ] E2E valida robots + sitemap 200
