import { matchPath } from 'react-router';
import { CASE_STUDIES, isCaseStudyKey } from '../case-studies/registry';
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

const ALL = [...TABLE.map((entry) => entry.page), NotFoundPage, ...Object.values(CASE_STUDIES)];

/** Loads the page module(s) needed to render `pathname` without suspending. */
export function preloadRoute(pathname: string) {
  let params: Record<string, string | undefined> = {};
  const match = TABLE.find((entry) => {
    const found = matchPath({ path: entry.path, end: true }, pathname);
    if (found) params = found.params;
    return !!found;
  });
  const loads = [match ? match.page.preload() : NotFoundPage.preload()];
  if (match?.page === GameDetailPage) {
    // Game detail pages fall back to the 404 page for unknown slugs, and games
    // with a bespoke case study need that chunk before the first render.
    loads.push(NotFoundPage.preload());
    if (isCaseStudyKey(params.slug)) loads.push(CASE_STUDIES[params.slug].preload());
  }
  return Promise.all(loads);
}

export const preloadAllRoutes = () => Promise.all(ALL.map((page) => page.preload()));
