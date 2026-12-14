import { useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { Button } from '../../components/buttons/Button';
import { useMotionPreference } from '../../context/MotionPreference';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import { siteConfig } from '../../config/site';
import { HeroVisual } from './HeroVisual';
import styles from './HomeHero.module.css';

const TITLE_LINES = [
  { text: 'We build' },
  { text: 'worlds', accent: true },
  { text: 'worth getting' },
  { text: 'lost in.' },
];

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { calm } = useMotionPreference();
  usePointerParallax(ref, !calm);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 160]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.85], [1, calm ? 1 : 0.2]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 70]);

  return (
    <section ref={ref} className={`${styles.hero} grain`} data-hero aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.blob} ${styles.blobA}`} />
        <span className={`${styles.blob} ${styles.blobB}`} />
        <span className={`${styles.blob} ${styles.blobC}`} />
        <span className={styles.stars} />
        <span className={styles.floor} />
      </div>

      <div className={`container ${styles.layout}`}>
        <m.div className={styles.visualWrap} style={{ y: visualY, opacity: visualOpacity }}>
          <HeroVisual />
        </m.div>

        <m.div className={styles.copy} style={{ y: copyY }}>
          <p className={styles.kicker}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              EST. {siteConfig.established}
            </span>
            <span className={styles.kickerText}>Independent game development</span>
          </p>

          <h1 id="hero-title" className={styles.title}>
            {TITLE_LINES.map((line, index) => (
              <span className={styles.line} key={line.text} style={{ animationDelay: `${0.35 + index * 0.11}s` }}>
                <span className={line.accent ? `${styles.accent} gradient-text` : undefined} style={{ animationDelay: `${0.35 + index * 0.11}s` }}>
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <p className={styles.lead}>
            LIVETT GAME STUDIOS is an independent game development studio creating original, immersive and engaging gaming
            experiences. We turn ambitious ideas into interactive worlds, bringing creativity and imagination to life through
            games.
          </p>

          <div className={styles.ctas}>
            <Button to="/about" size="lg">
              Explore our studio
            </Button>
            <Button to="/portfolio" size="lg" variant="secondary">
              Explore our portfolio
            </Button>
          </div>
        </m.div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <p className={styles.micro}>Original ideas. Interactive worlds.</p>
        <a href="#introducing" className={styles.scrollCue}>
          <span className={styles.scrollTrack} aria-hidden="true">
            <span className={styles.scrollDot} />
          </span>
          <span>Scroll to explore</span>
        </a>
        <p className={`${styles.micro} ${styles.microRight}`}>
          <span className="mono-num">N°001</span> — The journey begins
        </p>
      </div>
    </section>
  );
}
