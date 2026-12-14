import type { ReactNode } from 'react';
import styles from './PageHero.module.css';

interface PageHeroProps {
  eyebrow: ReactNode;
  titleLines: ReactNode[];
  children?: ReactNode;
  /** Decorative composition placed on the right / behind the copy. */
  visual?: ReactNode;
  palette?: 'violet' | 'cyan' | 'sunset';
  compact?: boolean;
}

/** Shared cinematic opening for inner pages. */
export function PageHero({ eyebrow, titleLines, children, visual, palette = 'violet', compact = false }: PageHeroProps) {
  return (
    <section
      className={[styles.hero, styles[palette], compact ? styles.compact : null, 'grain'].filter(Boolean).join(' ')}
      data-hero
      aria-labelledby="page-title"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.blobA} />
        <span className={styles.blobB} />
        <span className={styles.grid} />
      </div>
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>
          {/* Above the fold: animated with CSS on first paint, independent of JavaScript. */}
          <h1 id="page-title" className={styles.title}>
            {titleLines.map((line, index) => (
              <span className={styles.line} key={index}>
                <span style={{ animationDelay: `${0.2 + index * 0.1}s` }}>{line}</span>
              </span>
            ))}
          </h1>
          {children && <div className={styles.body}>{children}</div>}
        </div>
        {visual && <div className={styles.visual}>{visual}</div>}
      </div>
    </section>
  );
}
