/**
 * Central site configuration. Update this file (not individual components)
 * when the studio's public details are confirmed.
 */

declare const __SITE_URL__: string;

export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'LIVETT GAME STUDIOS',
  shortName: 'LIVETT',
  established: 2027,
  tagline: 'We build worlds worth getting lost in.',
  footerStatement: ['Original ideas.', 'Limitless possibilities.'],
  description:
    'LIVETT GAME STUDIOS is an independent game development studio creating original, immersive and engaging gaming experiences.',

  /** Canonical origin, injected at build time from SITE_URL / Netlify's URL. */
  url: __SITE_URL__,

  /**
   * Optional public email address shown on the contact page. Leave as null
   * to route every enquiry through the secure contact form only.
   */
  publicEmail: null as string | null,

  /** Contact form endpoint (served by netlify/functions/contact.ts). */
  contactEndpoint: '/api/contact',

  /**
   * Social profiles. Add genuine accounts only — links render automatically
   * in the footer when this list is not empty.
   */
  social: [] as SocialLink[],
} as const;

export const absoluteUrl = (path = '/') => `${siteConfig.url}${path === '/' ? '/' : path}`;
