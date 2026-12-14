import { useMotionPreference } from '../../context/MotionPreference';
import styles from './MotionToggle.module.css';

/** Lets visitors pause all decorative animation (WCAG 2.2.2 Pause, Stop, Hide). */
export function MotionToggle({ withLabel = false, className }: { withLabel?: boolean; className?: string }) {
  const { paused, togglePaused } = useMotionPreference();
  const label = paused ? 'Play animations' : 'Pause animations';
  return (
    <button
      type="button"
      className={[styles.toggle, withLabel ? styles.withLabel : null, className].filter(Boolean).join(' ')}
      onClick={togglePaused}
      aria-pressed={paused}
      aria-label={withLabel ? undefined : label}
      title={label}
    >
      <span className={styles.icon} aria-hidden="true">
        {paused ? (
          <svg width="14" height="14" viewBox="0 0 14 14">
            <path d="M3.5 2.2v9.6L11.6 7z" fill="currentColor" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14">
            <rect x="3" y="2.5" width="2.6" height="9" rx="1" fill="currentColor" />
            <rect x="8.4" y="2.5" width="2.6" height="9" rx="1" fill="currentColor" />
          </svg>
        )}
      </span>
      {withLabel && <span>{paused ? 'Motion paused' : 'Pause motion'}</span>}
    </button>
  );
}
