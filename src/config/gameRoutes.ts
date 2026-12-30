import { games } from '../data/games';
import type { RouteMeta } from './routes';

/** Route metadata generated for every game in the portfolio data. */
export const GAME_ROUTES: RouteMeta[] = games.map((game) => ({
  path: `/portfolio/${game.slug}`,
  label: game.title,
  title: game.seoTitle ?? `${game.title} | ${game.featured ? 'Case Study | ' : ''}LIVETT GAME STUDIOS`,
  description: game.seoDescription ?? `${game.title} by ${game.studio}. ${game.tagline}`,
  changefreq: 'monthly',
  priority: game.featured ? 0.8 : 0.7,
  ogImage: game.socialImage,
  parent: { name: 'Portfolio', path: '/portfolio' },
  game,
}));
