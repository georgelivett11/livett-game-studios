import { useEffect, useState } from 'react';
import { useMotionPreference } from '../../context/MotionPreference';
import { useInView } from '../../hooks/useInView';
import { GRAHAM_LINES } from './content';
import styles from './GrahamStage.module.css';

const TYPE_MS = 28;
const HOLD_MS = 4200;

/**
 * Graham with a typewriter speech bubble that cycles through lines quoted
 * from the supplied screenshots. Auto-advance can be paused (WCAG 2.2.2) and
 * is off when motion is reduced or paused; the controls always work.
 */
export function GrahamStage() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const { calm } = useMotionPreference();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(GRAHAM_LINES[0]!.line.length);
  const [playing, setPlaying] = useState(true);
  const [userDriven, setUserDriven] = useState(false);
  const current = GRAHAM_LINES[index]!;
  const line = current.line;
  const autoplay = playing && inView && !calm;
  const speaking = !calm && typed < line.length;

  // Type the current line.
  useEffect(() => {
    if (calm || !inView) {
      setTyped(line.length);
      return;
    }
    setTyped(0);
    const timer = window.setInterval(() => {
      setTyped((count) => {
        if (count >= line.length) {
          window.clearInterval(timer);
          return count;
        }
        return count + 1;
      });
    }, TYPE_MS);
    return () => window.clearInterval(timer);
  }, [index, line, calm, inView]);

  // Advance after the line has been on screen for a moment.
  useEffect(() => {
    if (!autoplay || typed < line.length) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % GRAHAM_LINES.length), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, typed, line.length]);

  const step = (delta: number) => {
    setUserDriven(true);
    setIndex((i) => (i + delta + GRAHAM_LINES.length) % GRAHAM_LINES.length);
  };

  return (
    <div ref={ref} className={styles.stage} data-speaking={speaking || undefined}>
      <div className={styles.spot} aria-hidden="true" />
      <span className={styles.grahamWrap}>
        <img className={styles.graham} src="/games/the-big-wrong/graham.webp" alt="Graham, the host of THE BIG WRONG: a cartoon presenter with swept grey hair, a purple suit, a gold bow tie and a microphone." width={540} height={680} loading="lazy" decoding="async" />
      </span>

      <figure className={styles.bubble}>
        <figcaption className={styles.moment}>
          <span className={styles.name}>Graham</span>
          <span className={styles.momentLabel}>{current.moment}</span>
        </figcaption>
        <blockquote className={styles.quote}>
          <p aria-hidden="true">
            {line.slice(0, typed)}
            {speaking && <span className={styles.caret} />}
            <span className={styles.ghost}>{line.slice(typed)}</span>
          </p>
          <p className="visually-hidden" aria-live={userDriven && !autoplay ? 'polite' : 'off'}>
            {line}
          </p>
        </blockquote>
      </figure>

      <div className={styles.controls}>
        <button type="button" className={styles.control} onClick={() => step(-1)} aria-label="Previous line">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {!calm && (
          <button type="button" className={styles.control} onClick={() => setPlaying((p) => !p)} aria-pressed={!playing} aria-label="Pause Graham’s lines">
            {playing ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
        <button type="button" className={styles.control} onClick={() => step(1)} aria-label="Next line">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className={styles.count} aria-hidden="true">
          {String(index + 1).padStart(2, '0')} / {String(GRAHAM_LINES.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
