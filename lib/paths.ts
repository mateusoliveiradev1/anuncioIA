/** Lista de espera */
export const WAITLIST_PATH = "/lista-de-espera";

/** Páginas institucionais e legais (footer) */
export const ABOUT_PATH = "/sobre";
export const CONTACT_PATH = "/contato";
export const PRIVACY_PATH = "/privacidade";
export const TERMS_PATH = "/termos";
export const DISCLAIMER_PATH = "/aviso-legal";

export const FOOTER_ROUTES = {
  product: [
    { href: "/#por-dentro", label: "Por dentro do pack" },
    { href: "/#comparativo", label: "Comparativo" },
    { href: "/#como-funciona", label: "Como funciona" },
    { href: "/#o-pack", label: "O pack" },
    { href: WAITLIST_PATH, label: "Lista de espera" },
  ],
  company: [
    { href: ABOUT_PATH, label: "Sobre" },
    { href: CONTACT_PATH, label: "Contato" },
  ],
  legal: [
    { href: PRIVACY_PATH, label: "Privacidade" },
    { href: TERMS_PATH, label: "Termos de uso" },
    { href: DISCLAIMER_PATH, label: "Aviso legal" },
  ],
} as const;

export const ALL_STATIC_PATHS = [
  WAITLIST_PATH,
  ABOUT_PATH,
  CONTACT_PATH,
  PRIVACY_PATH,
  TERMS_PATH,
  DISCLAIMER_PATH,
] as const;
