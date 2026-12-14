import { Link } from 'react-router';
import { RELEASE_STATUS_LABEL, type Game } from '../../types/game';
import styles from './GameCard.module.css';

export function GameCard({ game }: { game: Game }) {
  return (
    <article className={styles.card} data-accent={game.accent ?? 'violet'}>
      <Link to={`/portfolio/${game.slug}`} className={styles.link}>
        <div className={styles.media}>
          <img
            src={game.cover.src}
            alt={game.cover.alt}
            width={game.cover.width}
            height={game.cover.height}
            loading="lazy"
            decoding="async"
          />
          <span className={styles.status}>{RELEASE_STATUS_LABEL[game.status]}</span>
        </div>
        <div className={styles.body}>
          <p className={styles.meta}>{game.genres.join(' · ')}</p>
          <h3 className={styles.title}>{game.title}</h3>
          <p className={styles.tagline}>{game.tagline}</p>
          <p className={styles.platforms}>{game.platforms.join(' / ')}</p>
        </div>
      </Link>
    </article>
  );
}
