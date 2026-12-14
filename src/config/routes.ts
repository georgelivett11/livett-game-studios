import type { Game, GameImage } from '../types/game';

/** Per-route SEO metadata. Used by the prerenderer and by client-side navigation. */
export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from sitemap and marked noindex when true. */
  noindex?: boolean;
  changefreq?: 'weekly' | 'monthly' | 'yearly';
  priority?: number;
  /** Human-readable name used in route-change announcements. */
  label: string;
  /** Page-specific share image (defaults to the studio image). */
  ogImage?: GameImage;
  /** Parent page for breadcrumbs. */
  parent?: { name: string; path: string };
  /** Present on game pages: drives VideoGame structured data. */
  game?: Game;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'LIVETT GAME STUDIOS | Independent Game Development Studio',
    description:
      'Discover LIVETT GAME STUDIOS, an independent game development studio established in 2027, focused on creating original and immersive gaming experiences.',
    changefreq: 'monthly',
    priority: 1,
  },
  {
    path: '/about',
    label: 'About',
    title: 'About | LIVETT GAME STUDIOS',
    description:
      'Meet LIVETT GAME STUDIOS: an independent game development studio built around imagination, creativity and the ambition to bring original gaming experiences to life.',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/portfolio',
    label: 'Portfolio',
    title: 'Portfolio | LIVETT GAME STUDIOS',
    description:
      'Our work, our worlds, our future. The LIVETT GAME STUDIOS portfolio will showcase the original games developed by the studio as they take shape.',
    changefreq: 'weekly',
    priority: 0.8,
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact | LIVETT GAME STUDIOS',
    description:
      'Questions, ideas, opportunities or general enquiries. Get in touch with LIVETT GAME STUDIOS through our secure contact form.',
    changefreq: 'yearly',
    priority: 0.7,
  },
  {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | LIVETT GAME STUDIOS',
    description: 'How LIVETT GAME STUDIOS collects, uses and protects information submitted through this website.',
    changefreq: 'yearly',
    priority: 0.3,
  },
  {
    path: '/cookie-policy',
    label: 'Cookie Policy',
    title: 'Cookie Policy | LIVETT GAME STUDIOS',
    description: 'Information about cookies and similar technologies on the LIVETT GAME STUDIOS website.',
    changefreq: 'yearly',
    priority: 0.3,
  },
];

export const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  label: 'Page not found',
  title: 'Page Not Found | LIVETT GAME STUDIOS',
  description: "This page doesn't exist, but there's always another world to explore.",
  noindex: true,
};

export function getRouteMeta(pathname: string, extra: RouteMeta[] = []): RouteMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return [...ROUTES, ...extra].find((route) => route.path === clean) ?? NOT_FOUND_META;
}
