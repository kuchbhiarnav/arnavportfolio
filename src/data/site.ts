/** Single source for identity, contact and link facts. Public-safe values only. */
export const site = {
  name: 'Arnav Patnaik',
  title: "Arnav Patnaik's Portfolio",
  description:
    'Arnav Patnaik is a Program Manager at Plutas.ai and a management master’s student at Vrije Universiteit Brussel. His work spans product strategy, data analytics, parametric insurance and groundwater research.',
  tagline: 'I turn complex environmental and business data into decisions, products, and stories people can use.',
  locale: 'en',
  productionHost: 'arnavpatnaik.in',
  /** Location per the CV (baseline). The earlier résumé said Pune; see docs/01-content-audit.md, item C1. */
  location: 'Brussels, Belgium',
  email: 'patnaikarnav3@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/arnavpatnaik/',
    github: 'https://github.com/kuchbhiarnav',
    researchgate: 'https://www.researchgate.net/profile/Arnav-Patnaik',
    calendly: 'https://calendly.com/patnaikarnav3',
  },
  cv: { href: '/cv/Arnav-Patnaik-CV.pdf', file: 'Arnav-Patnaik-CV.pdf', updated: 'October 2026', updatedIso: '2026-10-30' },
  /** Public GA4 measurement ID. Loaded only after the visitor consents (see components/ConsentBanner). */
  analyticsId: 'G-4C1Y2YKWNK',
} as const;

export type Status = 'verified' | 'owner-supplied' | 'needs-review';
