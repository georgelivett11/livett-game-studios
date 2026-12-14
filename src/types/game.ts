/**
 * Content model for a LIVETT GAME STUDIOS title. Add entries to
 * src/data/games.ts — cards, detail pages, routing, sitemap and metadata
 * are generated from this data automatically.
 */

export type ReleaseStatus = 'announced' | 'in-development' | 'feature-complete' | 'early-access' | 'released';

export type Platform =
  | 'PC'
  | 'Mac'
  | 'Linux'
  | 'PlayStation 5'
  | 'Xbox Series X|S'
  | 'Nintendo Switch'
  | 'Nintendo Switch 2'
  | 'iOS'
  | 'Android'
  | 'Web';

export interface GameImage {
  /** Path under /public, e.g. "/games/my-game/cover.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface StoreLink {
  label: string; // e.g. "Steam", "PlayStation Store"
  href: string;
}

export interface Game {
  /** URL segment: /portfolio/<slug>. Lowercase, hyphenated. */
  slug: string;
  title: string;
  /** One-line hook shown on cards. */
  tagline: string;
  /** Full description; separate paragraphs with blank lines. */
  description: string;
  genres: string[];
  platforms: Platform[];
  status: ReleaseStatus;
  /** ISO date (YYYY-MM-DD) or a descriptive window such as "2028". */
  releaseDate?: string;
  cover: GameImage;
  hero: GameImage;
  screenshots: GameImage[];
  /** YouTube or other public trailer URL. */
  trailerUrl?: string;
  storeLinks: StoreLink[];
  /** Accent gradient used across the game's card and page. */
  accent?: 'cyan' | 'violet' | 'sunset';
  /** Studio credit shown on cards and pages. */
  studio: string;
  /** Meta description for the game's page (about 150 characters). */
  seoDescription?: string;
  /** Short card blurb (falls back to the tagline). */
  summary?: string;
  /** Official game logo, ideally with a transparent background. */
  logo?: GameImage;
  /** Screenshots fanned behind the cover on the featured card. */
  cardStack?: GameImage[];
  /** Featured titles get a wide spotlight card in the catalogue and on the home page. */
  featured?: boolean;
  /** Short qualifier shown with the platforms, e.g. "Desktop and mobile browsers". */
  platformNote?: string;
  /** Player count, e.g. "1–6 per room". */
  players?: string;
  /** Technology highlights shown on the card. */
  techTags?: string[];
  /** 1200×630 share image for the game's page. */
  socialImage?: GameImage;
  /** Key of a bespoke case-study layout in src/case-studies (otherwise the standard template is used). */
  caseStudy?: 'the-big-wrong';
  /** Minimum and maximum players, for structured data. */
  playerRange?: [number, number];
}

export const RELEASE_STATUS_LABEL: Record<ReleaseStatus, string> = {
  announced: 'Announced',
  'in-development': 'In development',
  'feature-complete': 'Feature-complete',
  'early-access': 'Early access',
  released: 'Out now',
};
