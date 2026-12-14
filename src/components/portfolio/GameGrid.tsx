import type { Game } from '../../types/game';
import { Reveal } from '../animations/Reveal';
import { FeaturedGameCard } from './FeaturedGameCard';
import { GameCard } from './GameCard';
import styles from './GameGrid.module.css';

/** Featured titles get a full-width spotlight card; the rest form the grid. */
export function GameGrid({ games }: { games: Game[] }) {
  const featured = games.filter((game) => game.featured);
  const rest = games.filter((game) => !game.featured);

  return (
    <>
      {featured.length > 0 && (
        <ul className={styles.featuredList}>
          {featured.map((game) => (
            <Reveal as="li" key={game.slug} variant="scale">
              <FeaturedGameCard game={game} />
            </Reveal>
          ))}
        </ul>
      )}
      {rest.length > 0 && (
        <ul className={styles.grid}>
          {rest.map((game, index) => (
            <Reveal as="li" key={game.slug} delay={(index % 3) * 90}>
              <GameCard game={game} />
            </Reveal>
          ))}
        </ul>
      )}
    </>
  );
}
