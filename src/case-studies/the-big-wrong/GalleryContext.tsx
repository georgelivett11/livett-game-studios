import { createContext, useContext, type ReactNode } from 'react';
import type { GalleryShot } from '../../data/games/the-big-wrong';
import styles from './ShotButton.module.css';

export const GalleryContext = createContext<(shot: GalleryShot) => void>(() => undefined);

interface ShotButtonProps {
  shot: GalleryShot;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Use the 1920px file as a srcset candidate (for large placements). */
  large?: boolean;
  children?: ReactNode;
}

/** A real screenshot that opens the full-screen viewer when activated. */
export function ShotButton({ shot, className, sizes = '(max-width: 900px) 92vw, 50vw', priority = false, large = true, children }: ShotButtonProps) {
  const open = useContext(GalleryContext);
  return (
    <button type="button" className={[styles.shot, className].filter(Boolean).join(' ')} onClick={() => open(shot)}>
      <img
        src={shot.src}
        srcSet={large ? `${shot.src} 960w, ${shot.full} 1920w` : undefined}
        sizes={large ? sizes : undefined}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
      <span className={styles.zoom} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="visually-hidden"> (view full screen)</span>
      {children}
    </button>
  );
}
