import { Planet } from '../../components/brand/Planet';
import { Spark } from '../../components/brand/Spark';
import { Button } from '../../components/buttons/Button';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={`${styles.page} grain`} data-hero aria-labelledby="page-title">
      <div className={styles.space} aria-hidden="true">
        <span className={styles.grid} />
        <div className={styles.drift}>
          <Planet palette="warm" className={styles.planet} />
          <svg className={styles.brokenOrbit} viewBox="0 0 400 400">
            <defs>
              <linearGradient id="nf-orbit" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#00D9FF" />
                <stop offset="0.45" stopColor="#792BFF" />
                <stop offset="0.75" stopColor="#F000C8" />
                <stop offset="1" stopColor="#FF852E" />
              </linearGradient>
            </defs>
            {/* An orbit with a gap in it — you've strayed from the path */}
            <ellipse cx="200" cy="200" rx="196" ry="58" fill="none" stroke="url(#nf-orbit)" strokeWidth="3" strokeLinecap="round" strokeDasharray="520 90 140 400" transform="rotate(-14 200 200)" />
          </svg>
        </div>
        <Spark size={22} className={styles.s1} />
        <Spark size={14} palette="cool" className={styles.s2} />
        <Spark size={18} palette="white" className={styles.s3} />
      </div>

      <div className={`container ${styles.inner}`}>
        <p className={styles.code}>
          <span className={styles.digit}>4</span>
          <span className={styles.zero} aria-hidden="true" />
          <span className="visually-hidden">0</span>
          <span className={styles.digit}>4</span>
        </p>
        <p className={styles.coords} aria-hidden="true">
          Uncharted sector · signal lost
        </p>
        <h1 id="page-title" className={styles.title}>
          You&rsquo;ve left <span className="gradient-text">the map.</span>
        </h1>
        <p className={styles.text}>This page doesn&rsquo;t exist, but there&rsquo;s always another world to explore.</p>
        <Button to="/" size="lg">
          Return home
        </Button>
      </div>
    </section>
  );
}
