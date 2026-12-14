import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { FormingWorld } from '../../components/brand/FormingWorld';
import { Button } from '../../components/buttons/Button';
import { FeaturedGameCard } from '../../components/portfolio/FeaturedGameCard';
import { featuredGames, games } from '../../data/games';
import styles from './PortfolioPreview.module.css';

export function PortfolioPreview() {
  const count = String(games.length).padStart(2, '0');
  return (
    <section className={`section surface-mist on-light ${styles.section}`} aria-labelledby="preview-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal as="p" className={`eyebrow ${styles.eyebrow}`}>
            <span className="mono-num">03</span> Portfolio
          </Reveal>
          <Reveal as="h2" id="preview-title" lines className={styles.title}>
            <MaskedLines lines={['A new universe', 'is taking', <span key="s" className="gradient-text gradient-text--light">shape.</span>]} />
          </Reveal>
          <Reveal className={`stack prose-light ${styles.text}`} delay={120}>
            <p className={styles.strong}>Every studio has a beginning. This is ours.</p>
            <p>Our portfolio is currently taking shape as we develop our first original gaming experiences.</p>
          </Reveal>
          <Reveal delay={200}>
            <Button to="/portfolio" tone="light" size="lg">
              Visit our portfolio
            </Button>
          </Reveal>
        </div>

        <Reveal variant="scale" className={styles.panel}>
          <div className={styles.panelHead}>
            <span className={styles.dots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className={styles.panelLabel}>livett://portfolio</span>
          </div>
          <FormingWorld className={styles.world} />
          <dl className={styles.readout}>
            <div>
              <dt>Chapter</dt>
              <dd>01</dd>
            </div>
            <div>
              <dt>Titles announced</dt>
              <dd className="mono-num">{count}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className={styles.status}>
                <span className={styles.statusDot} aria-hidden="true" /> Taking shape
              </dd>
            </div>
          </dl>
          <div className={styles.loader} aria-hidden="true">
            <span />
          </div>
        </Reveal>
      </div>

      {featuredGames.length > 0 && (
        <div className={`container ${styles.featured}`}>
          <Reveal as="p" className={`eyebrow ${styles.featuredEyebrow}`}>
            Featured project
          </Reveal>
          {featuredGames.map((game) => (
            <Reveal key={game.slug} variant="scale">
              <FeaturedGameCard game={game} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
