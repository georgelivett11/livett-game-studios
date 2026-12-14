import { matchPath } from 'react-router';
import { lazyPage } from './lazyPage';

export const HomePage = lazyPage(() => import('../pages/Home/HomePage'));
export const AboutPage = lazyPage(() => import('../pages/About/AboutPage'));
export const PortfolioPage = lazyPage(() => import('../pages/Portfolio/PortfolioPage'));
export const GameDetailPage = lazyPage(() => import('../pages/GameDetail/GameDetailPage'));
export const ContactPage = lazyPage(() => import('../pages/Contact/ContactPage'));
export const PrivacyPolicyPage = lazyPage(() => import('../pages/PrivacyPolicy/PrivacyPolicyPage'));
export const CookiePolicyPage = lazyPage(() => import('../pages/CookiePolicy/CookiePolicyPage'));
export const NotFoundPage = lazyPage(() => import('../pages/NotFound/NotFoundPage'));

const TABLE = [
  { path: '/', page: HomePage },
  { path: '/about', page: AboutPage },
  { path: '/portfolio', page: PortfolioPage },
  { path: '/portfolio/:slug', page: GameDetailPage },
  { path: '/contact', page: ContactPage },
  { path: '/privacy-policy', page: PrivacyPolicyPage },
  { path: '/cookie-policy', page: CookiePolicyPage },
];

const ALL = [...TABLE.map((entry) => entry.page), NotFoundPage];

/** Loads the page module(s) needed to render `pathname` without suspending. */
export function preloadRoute(pathname: string) {
  const match = TABLE.find((entry) => matchPath({ path: entry.path, end: true }, pathname));
  const loads = [match ? match.page.preload() : NotFoundPage.preload()];
  // Game detail pages fall back to the 404 page for unknown slugs.
  if (match?.page === GameDetailPage) loads.push(NotFoundPage.preload());
  return Promise.all(loads);
}

export const preloadAllRoutes = () => Promise.all(ALL.map((page) => page.preload()));
