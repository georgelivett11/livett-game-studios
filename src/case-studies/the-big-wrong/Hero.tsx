import { useContext, useRef } from 'react';
import { Link } from 'react-router';
import { Button } from '../../components/buttons/Button';
import { useMotionPreference } from '../../context/MotionPreference';
import { TBW_LOGO, TBW_SHOTS, theBigWrong } from '../../data/games/the-big-wrong';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import { RELEASE_STATUS_LABEL } from '../../types/game';
import { GalleryContext } from './GalleryContext';
import styles from './Hero.module.css';

const BULBS = Array.from({ length: 28 }, (_, i) => i);

export function Hero() {
  const stageRef = useRef<HTMLElement>(null);
  const { calm } = useMotionPreference();
  const open = useContext(GalleryContext);
  usePointerParallax(stageRef, !calm);

  const geo = TBW_SHOTS.geography;
  const results = TBW_SHOTS.results;

  return (
    <header ref={stageRef} className={`${styles.hero} grain`} data-hero aria-labelledby="page-title">
      <div className={styles.stage} aria-hidden="true">
        <span className={styles.glow} />
        <span className={`${styles.beam} ${styles.beamA}`} />
        <span className={`${styles.beam} ${styles.beamB}`} />
        <span className={`${styles.beam} ${styles.beamC}`} />
        <span className={styles.floor} />
        <span className={styles.bulbs}>
          {BULBS.map((i) => (
            <span key={i} style={{ animationDelay: `${(i % 7) * 0.35}s` }} />
          ))}
        </span>
      </div>

      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li aria-current="page">{theBigWrong.title}</li>
            </ol>
          </nav>

          <p className={`eyebrow ${styles.eyebrow}`}>Featured project · {theBigWrong.studio}</p>

          <h1 id="page-title" className={styles.title}>
            <img
              className={styles.logo}
              src={TBW_LOGO.src}
              srcSet={`${TBW_LOGO.src} 640w, ${TBW_LOGO.srcLarge} 1186w`}
              sizes="(max-width: 900px) 86vw, 500px"
              alt={TBW_LOGO.alt}
              width={TBW_LOGO.width}
              height={TBW_LOGO.height}
              fetchPriority="high"
            />
          </h1>

          <p className={styles.tagline}>{theBigWrong.tagline}</p>
          <p className={styles.summary}>{theBigWrong.summary}</p>

          <div className={styles.actions}>
            <Button to="#modes" size="lg">
              Explore the game modes
            </Button>
            <Button to="#gallery" variant="secondary" size="lg">
              View the gallery
            </Button>
          </div>

          <dl className={styles.meta}>
            <div>
              <dt>Studio</dt>
              <dd>{theBigWrong.studio}</dd>
            </div>
            <div>
              <dt>Genre</dt>
              <dd>{theBigWrong.genres.join(' · ')}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Web · {theBigWrong.platformNote}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className={styles.statusDot} aria-hidden="true" />
                {RELEASE_STATUS_LABEL[theBigWrong.status]}
              </dd>
            </div>
          </dl>
        </div>

        <div className={styles.visual}>
          <div className={styles.screens}>
            <button type="button" className={`${styles.screen} ${styles.screenBack}`} onClick={() => open(results)} tabIndex={-1} aria-hidden="true">
              <img src={results.src} alt="" width={results.width} height={results.height} decoding="async" />
            </button>
            <button type="button" className={`${styles.screen} ${styles.screenMain}`} onClick={() => open(geo)}>
              <span className={styles.chrome} aria-hidden="true">
                <span />
                <span />
                <span />
                <em>Where The Hell Is That?</em>
              </span>
              <img
                src={geo.src}
                srcSet={`${geo.src} 960w, ${geo.full} 1920w`}
                sizes="(max-width: 900px) 92vw, 48vw"
                alt={geo.alt}
                width={geo.width}
                height={geo.height}
                fetchPriority="high"
              />
              <span className="visually-hidden"> (view full screen)</span>
            </button>
          </div>

          <figure className={styles.host} aria-label="Graham, the host">
            <img src="/games/the-big-wrong/graham.webp" alt="" width={540} height={680} decoding="async" />
            <figcaption className={styles.bubble}>
              <span className={styles.bubbleName}>Graham</span>
              Guessing Gary, that’s 3,862 km out. Even the satellite’s embarrassed.
            </figcaption>
          </figure>

          <p className={styles.chip} aria-hidden="true">
            <span className={styles.chipDot} /> Real gameplay · 1920×1080 capture
          </p>
        </div>
      </div>

      <a href="#overview" className={styles.scrollCue}>
        <span className="visually-hidden">Skip to the overview</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </a>
    </header>
  );
}
