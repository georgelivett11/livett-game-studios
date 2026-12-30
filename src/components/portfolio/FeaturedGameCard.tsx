import '@fontsource-variable/playfair-display/wght.css';
import { Link } from 'react-router';
import { RELEASE_STATUS_LABEL, type Game } from '../../types/game';
import { ArrowIcon } from '../buttons/Button';
import styles from './FeaturedGameCard.module.css';

interface FeaturedGameCardProps {
  game: Game;
  headingLevel?: 'h2' | 'h3';
}

/** Wide spotlight card for a featured title. The whole card links to its page. */
export function FeaturedGameCard({ game, headingLevel: Heading = 'h3' }: FeaturedGameCardProps) {
  const stack = game.cardStack ?? [];
  return (
    <article className={styles.card} data-accent={game.accent ?? 'violet'}>
      <Link to={`/portfolio/${game.slug}`} className={styles.link}>
        <div className={styles.media} aria-hidden="true">
          {stack.slice(0, 2).map((shot, index) => (
            <img key={shot.src} className={styles.back} data-index={index} src={shot.src} alt="" width={960} height={540} loading="lazy" decoding="async" />
          ))}
          <img className={styles.cover} src={game.cover.src} alt="" width={game.cover.width} height={game.cover.height} loading="lazy" decoding="async" />
          <span className={styles.shine} />
        </div>

        <div className={styles.body}>
          <p className={styles.kicker}>
            <span className={styles.featured}>Featured project</span>
            <span className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              {RELEASE_STATUS_LABEL[game.status]}
            </span>
          </p>
          <Heading className={game.logo ? styles.title : styles.textTitle}>
            {game.logo ? (
              <img src={game.logo.src} alt={game.title} width={game.logo.width} height={game.logo.height} loading="lazy" decoding="async" />
            ) : (
              game.title
            )}
          </Heading>
          <p className={styles.tagline}>{game.tagline}</p>
          <p className={styles.summary}>{game.summary ?? game.description.split(/\n\s*\n/)[0]}</p>
          <ul className={styles.chips} aria-label="Genres">
            {game.genres.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
          <dl className={styles.meta}>
            <div>
              <dt>Platform</dt>
              <dd>
                {game.platforms.join(' / ')}
                {game.platformNote ? ` · ${game.platformNote}` : ''}
              </dd>
            </div>
            {game.players && (
              <div>
                <dt>Players</dt>
                <dd>{game.players}</dd>
              </div>
            )}
            <div>
              <dt>Studio</dt>
              <dd>{game.studio}</dd>
            </div>
          </dl>
          <span className={styles.cta}>
            {game.cardCta ?? 'Explore the case study'}
            <span className={styles.ctaArrow}>
              <ArrowIcon />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
