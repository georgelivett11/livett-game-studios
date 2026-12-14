import { Spark } from '../brand/Spark';
import styles from './Marquee.module.css';

/** Decorative, endlessly scrolling words. Hidden from assistive tech; pausable via the motion toggle. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const sequence = [...items, ...items];
  return (
    <div className={[styles.marquee, className].filter(Boolean).join(' ')} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy}>
            {sequence.map((item, i) => (
              <span className={styles.item} key={`${copy}-${i}`}>
                {item}
                <Spark size={22} palette="white" className={styles.spark} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
