import { useParams } from 'react-router';
import { Reveal } from '../../components/animations/Reveal';
import { Button } from '../../components/buttons/Button';
import { CASE_STUDIES } from '../../case-studies/registry';
import { getGameBySlug } from '../../data/games';
import { RELEASE_STATUS_LABEL } from '../../types/game';
import NotFoundPage from '../NotFound/NotFoundPage';
import styles from './GameDetailPage.module.css';

/**
 * Template for an individual game. Rendered for /portfolio/:slug; unknown
 * slugs show the 404 page. Games with a `caseStudy` key get their bespoke
 * case-study layout from src/case-studies instead of this template.
 */
export default function GameDetailPage() {
  const { slug } = useParams();
  const game = getGameBySlug(slug);
  if (!game) return <NotFoundPage />;
  if (game.caseStudy) {
    const CaseStudy = CASE_STUDIES[game.caseStudy];
    return <CaseStudy />;
  }

  return (
    <article className={styles.page}>
      <header className={styles.hero} data-hero>
        <img
          className={styles.heroImage}
          src={game.hero.src}
          alt={game.hero.alt}
          width={game.hero.width}
          height={game.hero.height}
          fetchPriority="high"
        />
        <div className={`container ${styles.heroCopy}`}>
          <p className="eyebrow">{RELEASE_STATUS_LABEL[game.status]}</p>
          <h1 id="page-title" className={styles.title}>
            {game.title}
          </h1>
          <p className={styles.tagline}>{game.tagline}</p>
        </div>
      </header>

      <div className={`container section ${styles.body}`}>
        <div className={`stack ${styles.description}`}>
          {game.description.split(/\n\s*\n/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <aside className={styles.facts} aria-label="Game details">
          <dl>
            <div>
              <dt>Genre</dt>
              <dd>{game.genres.join(', ')}</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>{game.platforms.join(', ')}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{RELEASE_STATUS_LABEL[game.status]}</dd>
            </div>
            {game.releaseDate && (
              <div>
                <dt>Release</dt>
                <dd>{game.releaseDate}</dd>
              </div>
            )}
          </dl>
          {game.trailerUrl && (
            <a className={styles.trailer} href={game.trailerUrl} target="_blank" rel="noopener noreferrer">
              Watch the trailer <span aria-hidden="true">↗</span>
            </a>
          )}
          {game.storeLinks.length > 0 && (
            <ul className={styles.stores}>
              {game.storeLinks.map((store) => (
                <li key={store.href}>
                  <a href={store.href} target="_blank" rel="noopener noreferrer">
                    {store.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      {game.screenshots.length > 0 && (
        <section className={`container ${styles.gallery}`} aria-label="Screenshots">
          {game.screenshots.map((shot, index) => (
            <Reveal key={shot.src} delay={(index % 2) * 100}>
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            </Reveal>
          ))}
        </section>
      )}

      <div className={`container ${styles.back}`}>
        <Button to="/portfolio" variant="secondary" tone="light">
          Back to portfolio
        </Button>
      </div>
    </article>
  );
}
