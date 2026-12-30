import { lazyPage, type PreloadablePage } from '../routes/lazyPage';
import type { CaseStudyKey } from '../types/game';

/**
 * Bespoke case-study pages, keyed by the game's `caseStudy` value (which is
 * also its slug). Each one is its own code-split chunk, so a visitor to one
 * case study never downloads another. `preloadRoute` loads the right one
 * before hydration, and scripts/prerender.ts links its CSS and JS.
 */
export const CASE_STUDIES: Record<CaseStudyKey, PreloadablePage> = {
  'the-big-wrong': lazyPage(() => import('./the-big-wrong/TheBigWrongCaseStudy')),
  'the-bench': lazyPage(() => import('./the-bench/TheBenchCaseStudy')),
  'order-up': lazyPage(() => import('./order-up/OrderUpCaseStudy')),
  'house-edge': lazyPage(() => import('./house-edge/HouseEdgeCaseStudy')),
};

export const isCaseStudyKey = (value: string | undefined): value is CaseStudyKey =>
  value !== undefined && Object.prototype.hasOwnProperty.call(CASE_STUDIES, value);
