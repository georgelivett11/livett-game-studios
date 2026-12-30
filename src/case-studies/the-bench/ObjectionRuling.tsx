import { useState } from 'react';
import { OBJECTION } from './content';
import styles from './ObjectionRuling.module.css';

type Ruling = 'sustained' | 'overruled';

/**
 * The objection from screenshot 10 as a transcript the visitor can rule on.
 * It records the ruling and explains how the game treats rulings; it does not
 * claim either answer is correct.
 */
export function ObjectionRuling() {
  const [ruling, setRuling] = useState<Ruling | null>(null);

  return (
    <figure className={styles.transcript}>
      <figcaption className={styles.head}>
        <span>Transcript</span>
        <span className={styles.live}>
          <span className={styles.dot} aria-hidden="true" /> Live
        </span>
      </figcaption>
      <ol className={styles.lines}>
        <li>
          <span className={styles.speaker}>Defence counsel</span>
          <p>{OBJECTION.objection}</p>
        </li>
        <li>
          <span className={styles.speaker}>For the Crown</span>
          <p>{OBJECTION.response}</p>
        </li>
        {ruling && (
          <li className={styles.ruled}>
            <span className={styles.speaker}>The court</span>
            <p>Objection {ruling}.</p>
          </li>
        )}
      </ol>

      <div className={styles.actions}>
        <p className={styles.prompt} id="objection-prompt">
          {ruling ? 'Ruling entered on the transcript.' : 'Your ruling:'}
        </p>
        {ruling ? (
          <button type="button" className={styles.reset} onClick={() => setRuling(null)}>
            Strike the ruling
          </button>
        ) : (
          <div className={styles.buttons} role="group" aria-labelledby="objection-prompt">
            <button type="button" className={styles.rule} onClick={() => setRuling('sustained')}>
              Sustain
            </button>
            <button type="button" className={styles.rule} onClick={() => setRuling('overruled')}>
              Overrule
            </button>
          </div>
        )}
      </div>
      <p className={styles.explain} aria-live="polite">
        {ruling &&
          'In THE BENCH, no single ruling is simply right or wrong. Each finding is assessed against an ideal outcome, a set of acceptable outcomes and a set of unsafe ones, and debatable rulings are deliberately not penalised. What counts is the reasoning that follows.'}
      </p>
    </figure>
  );
}
