import { Planet } from './Planet';
import { Spark } from './Spark';
import styles from './OrbitVisual.module.css';

/** Compact planet-and-orbit composition for inner page heroes. Decorative. */
export function OrbitVisual({ palette = 'cool' }: { palette?: 'cool' | 'warm' | 'violet' }) {
  return (
    <div className={`${styles.wrap} ${styles[palette]}`} aria-hidden="true">
      <span className={styles.ringOuter} />
      <span className={styles.ringTilt} />
      <Planet palette={palette} className={styles.planet} />
      <span className={styles.ringFront} />
      <span className={styles.moon} />
      <Spark size={26} palette={palette === 'warm' ? 'warm' : 'spectrum'} className={styles.s1} />
      <Spark size={14} palette="white" className={styles.s2} />
    </div>
  );
}
