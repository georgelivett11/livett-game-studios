import { Spark } from '../brand/Spark';
import styles from './EmptyPortal.module.css';

/** The animated gradient portal shown while the portfolio awaits its first title. Decorative. */
export function EmptyPortal() {
  return (
    <div className={styles.portal} aria-hidden="true">
      <span className={styles.glow} />
      <span className={`${styles.ring} ${styles.ring1}`} />
      <span className={`${styles.ring} ${styles.ring2}`} />
      <span className={`${styles.ring} ${styles.ring3}`} />
      <span className={styles.core}>
        <span className={styles.swirl} />
      </span>
      <span className={`${styles.shape} ${styles.tri}`} />
      <span className={`${styles.shape} ${styles.sq}`} />
      <span className={`${styles.shape} ${styles.dot}`} />
      <Spark size={28} className={styles.spark1} />
      <Spark size={16} palette="cool" className={styles.spark2} />
      <span className={styles.label}>EST. 2027</span>
    </div>
  );
}
