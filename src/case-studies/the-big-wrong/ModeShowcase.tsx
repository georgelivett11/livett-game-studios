import { useContext, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { MODES } from './content';
import { GalleryContext, ShotButton } from './GalleryContext';
import { ModeIcon } from './ModeIcon';
import styles from './ModeShowcase.module.css';

/**
 * The six main modes as an accessible tab interface (WAI-ARIA tabs pattern,
 * automatic activation, roving tabindex). Every panel is in the HTML; without
 * JavaScript they are all shown in sequence.
 */
export function ModeShowcase() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const open = useContext(GalleryContext);

  const select = (index: number, focus = false) => {
    const next = (index + MODES.length) % MODES.length;
    setActive(next);
    if (focus) tabsRef.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(active + 1, true),
      ArrowRight: () => select(active + 1, true),
      ArrowUp: () => select(active - 1, true),
      ArrowLeft: () => select(active - 1, true),
      Home: () => select(0, true),
      End: () => select(MODES.length - 1, true),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className={styles.showcase} style={{ '--mode-accent': MODES[active]!.accent } as CSSProperties}>
      <div className={styles.tabs} role="tablist" aria-label="Game modes" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {MODES.map((mode, index) => (
          <button
            key={mode.id}
            ref={(node) => {
              tabsRef.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`mode-tab-${mode.id}`}
            aria-controls={`mode-panel-${mode.id}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className={styles.tab}
            style={{ '--accent': mode.accent } as CSSProperties}
            onClick={() => select(index)}
          >
            <span className={styles.tabNum} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className={styles.tabIcon}>
              <ModeIcon name={mode.icon} />
            </span>
            <span className={styles.tabText}>
              <span className={styles.tabName}>{mode.name}</span>
              <span className={styles.tabShort}>{mode.short}</span>
            </span>
            <span className={styles.tabBar} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className={styles.panels}>
        {MODES.map((mode, index) => (
          <section
            key={mode.id}
            role="tabpanel"
            id={`mode-panel-${mode.id}`}
            aria-labelledby={`mode-tab-${mode.id}`}
            hidden={active !== index}
            className={styles.panel}
            style={{ '--accent': mode.accent } as CSSProperties}
          >
            <div className={styles.media}>
              <ShotButton shot={mode.shot} sizes="(max-width: 900px) 92vw, 58vw" className={styles.shot} />
              {mode.reveal && (
                <button type="button" className={styles.reveal} onClick={() => open(mode.reveal!)}>
                  <img src={mode.reveal.src} alt="" width={192} height={108} loading="lazy" decoding="async" />
                  <span>
                    <strong>See the reveal</strong>
                    <span className="visually-hidden">: {mode.reveal.alt}</span>
                  </span>
                </button>
              )}
            </div>
            <div className={styles.info}>
              <p className={styles.kicker}>
                Mode {String(index + 1).padStart(2, '0')} / {String(MODES.length).padStart(2, '0')}
              </p>
              <h3 className={styles.name}>{mode.name}</h3>
              <p className={styles.description}>{mode.description}</p>
              <ul className={styles.points}>
                {mode.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {mode.note && <p className={styles.note}>{mode.note}</p>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
