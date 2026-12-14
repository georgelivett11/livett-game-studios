import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { OrbitVisual } from '../../components/brand/OrbitVisual';
import { Spark } from '../../components/brand/Spark';
import { Button } from '../../components/buttons/Button';
import { EmptyPortal } from '../../components/portfolio/EmptyPortal';
import { GameGrid } from '../../components/portfolio/GameGrid';
import { games } from '../../data/games';
import { PageHero } from '../../sections/shared/PageHero';
import styles from './PortfolioPage.module.css';

export default function PortfolioPage() {
  const hasGames = games.length > 0;
  const count = String(games.length).padStart(2, '0');

  return (
    <>
      <PageHero
        palette="cyan"
        compact
        eyebrow="Portfolio"
        visual={<OrbitVisual palette="cool" />}
        titleLines={[
          'Our work.',
          'Our worlds.',
          <span key="f" className="gradient-text">
            Our future.
          </span>,
        ]}
      >
        <p>Every great game starts with an idea.</p>
        <p className={styles.heroSub}>
          Our portfolio will showcase the original experiences developed under the LIVETT GAME STUDIOS name as they take
          shape.
        </p>
      </PageHero>

      <section className={`surface-dark grain ${styles.catalogue}`} aria-labelledby="catalogue-title">
        <div className="container">
          <div className={styles.bar}>
            <h2 id="catalogue-title" className={styles.barTitle}>
              Catalogue
            </h2>
            <p className={styles.barMeta}>
              <span className="mono-num">{count}</span> {games.length === 1 ? 'title' : 'titles'}
            </p>
          </div>

          {hasGames ? (
            <div className={styles.gridWrap}>
              <GameGrid games={games} />
            </div>
          ) : (
            <div className={styles.empty}>
              <div className={styles.frame}>
                <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
                <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
                <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
                <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
                <Reveal variant="scale" className={styles.portalWrap}>
                  <EmptyPortal />
                </Reveal>
                <div className={styles.emptyCopy}>
                  <Reveal as="p" className={`eyebrow ${styles.emptyEyebrow}`}>
                    Chapter 01
                  </Reveal>
                  <Reveal as="h3" lines className={styles.emptyTitle}>
                    <MaskedLines
                      lines={[
                        'The first chapter',
                        'is still being',
                        <span key="w" className="gradient-text gradient-text--warm">
                          written.
                        </span>,
                      ]}
                    />
                  </Reveal>
                  <Reveal as="p" className={styles.emptyText} delay={150}>
                    We&rsquo;re currently building towards our first portfolio releases. This is where our original games
                    will be showcased as they are ready to share.
                  </Reveal>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={`section surface-light on-light ${styles.connect}`} aria-labelledby="connect-title">
        <div className={`container ${styles.connectInner}`}>
          <Reveal className={styles.connectMark} variant="scale" aria-hidden="true">
            <Spark size="100%" palette="spectrum" />
          </Reveal>
          <div>
            <Reveal as="h2" id="connect-title" lines className={styles.connectTitle}>
              <MaskedLines lines={['Want to', <span key="c" className="gradient-text gradient-text--light">connect?</span>]} />
            </Reveal>
            <Reveal as="p" className={`prose-light ${styles.connectText}`} delay={100}>
              Questions about the studio, collaboration ideas or press enquiries — we&rsquo;d be glad to hear from you.
            </Reveal>
            <Reveal delay={180}>
              <Button to="/contact" tone="light" size="lg">
                Get in touch
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
