import type { Game } from '../types/game';
import { houseEdge } from './games/house-edge';
import { orderUp } from './games/order-up';
import { theBench } from './games/the-bench';
import { theBigWrong } from './games/the-big-wrong';

/**
 * The LIVETT GAME STUDIOS portfolio.
 *
 * Each entry automatically gets a catalogue card, a detail page at
 * /portfolio/<slug>, a sitemap entry and page metadata. Featured titles get a
 * wide spotlight card. See README → "Adding games to the portfolio".
 */
export const games: Game[] = [theBigWrong, theBench, orderUp, houseEdge];

export const getGameBySlug = (slug: string | undefined) => games.find((game) => game.slug === slug);

export const featuredGames = games.filter((game) => game.featured);
