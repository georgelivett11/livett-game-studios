import { createContext, useContext, useState, type ReactNode } from 'react';
import type { BenchShot as Shot } from '../../data/games/the-bench';
import styles from './BenchShot.module.css';

/** Opens the page's full-screen viewer at the given screenshot. */
export const BenchGalleryContext = createContext<(shot: Shot) => void>(() => undefined);

interface BenchShotProps {
  shot: Shot;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Show the short caption under the image. */
  caption?: boolean;
  /**
   * Hide the image behind a veil until the visitor chooses to see it. Used
   * for screenshots that reveal a case outcome.
   */
  spoiler?: boolean;
  children?: ReactNode;
}

const ZoomIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A framed, genuine screenshot that opens the viewer when activated. */
export function BenchShot({ shot, className, sizes = '(max-width: 900px) 92vw, 50vw', priority = false, caption = true, spoiler = false, children }: BenchShotProps) {
  const open = useContext(BenchGalleryContext);
  const [veiled, setVeiled] = useState(spoiler);

  return (
    <figure className={[styles.figure, className].filter(Boolean).join(' ')}>
      <div className={styles.frame} data-veiled={veiled || undefined}>
        <button type="button" className={styles.shot} onClick={() => open(shot)} tabIndex={veiled ? -1 : undefined} aria-hidden={veiled || undefined}>
          <img
            src={shot.src}
            srcSet={`${shot.src} 960w, ${shot.full} 1440w`}
            sizes={sizes}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
          />
          <span className={styles.zoom} aria-hidden="true">
            <ZoomIcon />
          </span>
          <span className="visually-hidden"> (view full screen)</span>
        </button>
        {veiled && (
          <div className={styles.veil}>
            <p className={styles.veilLabel}>Contains a case outcome</p>
            <button type="button" className={styles.veilButton} onClick={() => setVeiled(false)}>
              Show screenshot {shot.number}
              <span className="visually-hidden">: {shot.caption}</span>
            </button>
          </div>
        )}
        {children}
      </div>
      {caption && (
        <figcaption className={styles.caption}>
          <span className={styles.number}>{shot.number}</span>
          <span>
            {shot.caption}
            {shot.note && <span className={styles.note}> {shot.note}</span>}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
