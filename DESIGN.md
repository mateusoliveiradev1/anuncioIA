# AnúncioIA — Design System

> Alinhado a [Impeccable](https://github.com/pbakaus/impeccable): sem Inter, sem gradiente roxo, sem cards aninhados.

## Register

Product marketing — confiança + energia comercial, não “startup genérica de IA”.

## Typography

- **Display / H1:** `"Libre Baskerville", Georgia, serif` — personalidade
- **UI / body:** `"Outfit", system-ui, sans-serif` — legibilidade
- **Scale:** 1.25 modular (16 → 20 → 25 → 31 → 39)

## Color (OKLCH)

- **Background:** `oklch(0.98 0.01 95)` — off-white quente
- **Surface:** `oklch(1 0 0)`
- **Text primary:** `oklch(0.22 0.02 260)` — quase preto tintado
- **Text muted:** `oklch(0.45 0.02 260)`
- **Accent:** `oklch(0.55 0.14 145)` — verde mercado/comércio
- **Accent hover:** `oklch(0.48 0.14 145)`
- **Border:** `oklch(0.88 0.02 95)`

## Spacing

- Base unit: 8px
- Section padding: 64px / 32px mobile
- Max content width: 72rem

## Motion

- Transitions: 200ms ease-out
- `prefers-reduced-motion: reduce` → desliga animações

## Components

- Botão primário: fundo accent, texto branco, radius 8px
- FAQ: `details/summary`, sem card dentro de card
- Hero: tipografia grande, sem ícone quadrado genérico acima do H1

## Anti-patterns (evitar)

- Inter, Roboto, Arial
- Gradiente roxo→azul
- Gray `#999` em fundo colorido
- Bounce easing
