import { Logo } from "@/components/Logo";
import { FOOTER_ROUTES } from "@/lib/paths";
import Link from "next/link";

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm font-medium text-cream/85 transition hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-0 border-t-4 border-heavy bg-surface-2">
      <div className="band-heavy py-3">
        <p className="mx-auto max-w-6xl px-5 text-center text-xs font-bold uppercase tracking-[0.2em]">
          Pack digital · Sellers Brasil · Copy com IA
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo markSize={52} />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Pack de prompts e guia PDF para anúncios de Mercado Livre e Shopee.
              Marca anônima, foco em quem vende de verdade.
            </p>
          </div>
          <LinkColumn title="Produto" links={FOOTER_ROUTES.product} />
          <LinkColumn title="Institucional" links={FOOTER_ROUTES.company} />
          <LinkColumn title="Legal" links={FOOTER_ROUTES.legal} />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-2 border-heavy pt-8 text-center text-xs text-muted sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} AnúncioIA. Todos os direitos reservados.</p>
          <p>Material educativo · Resultados variam</p>
        </div>
      </div>
    </footer>
  );
}
