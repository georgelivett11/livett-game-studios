import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import styles from './Lightbox.module.css';

const LOCKED = styles.locked ?? 'lightbox-locked';

export interface LightboxImage {
  /** Small version, usually already cached from the page: shown while the full image loads. */
  src: string;
  /** Large version for full-screen viewing. */
  full: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

interface LightboxProps {
  images: LightboxImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
  label?: string;
}

/**
 * Full-screen image viewer built on the native <dialog> element, so focus is
 * trapped, the page behind is inert and Escape closes it. Arrow keys, Home and
 * End, the on-screen buttons, thumbnails and horizontal swipes all navigate.
 * Focus returns to the element that opened it.
 */
export function Lightbox({ images, index, onChange, onClose, label = 'Screenshot viewer' }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<{ x: number; y: number; id: number } | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const open = index !== null;
  const count = images.length;
  const current = open ? images[index] : null;

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null) return;
      setDirection(step);
      onChange((index + step + count) % count);
    },
    [index, count, onChange],
  );

  const goTo = useCallback(
    (target: number) => {
      if (index === null || target === index) return;
      setDirection(target > index ? 1 : -1);
      onChange(target);
    },
    [index, onChange],
  );

  // Open/close the native dialog and manage focus and page scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      document.documentElement.classList.add(LOCKED);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.classList.remove(LOCKED);
      returnFocusRef.current?.focus({ preventScroll: true });
      returnFocusRef.current = null;
    };
    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
      document.documentElement.classList.remove(LOCKED);
    };
  }, []);

  // Preload neighbours for instant navigation.
  useEffect(() => {
    if (index === null) return;
    for (const offset of [1, -1]) {
      const neighbour = images[(index + offset + count) % count];
      if (neighbour) new Image().src = neighbour.full;
    }
  }, [index, images, count]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    if (index === null) return;
    const thumb = thumbsRef.current?.querySelector<HTMLElement>(`[data-thumb="${index}"]`);
    thumb?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index]);

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(count - 1);
    }
  };

  const onPointerDown = (event: ReactPointerEvent) => {
    if (event.pointerType === 'mouse') return;
    swipeRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };
  const onPointerUp = (event: ReactPointerEvent) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {current && index !== null && (
        <div
          className={styles.shell}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div
            className={styles.topBar}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <p className={styles.counter} aria-hidden="true">
              <span className={styles.counterNow}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.counterSep} /> {String(count).padStart(2, '0')}
            </p>
            <button type="button" className={styles.close} onClick={onClose} aria-label="Close viewer" autoFocus>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div
            className={styles.stage}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeRef.current = null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous image">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <figure
              key={index}
              className={styles.figure}
              data-direction={direction}
              style={{ aspectRatio: `${current.width} / ${current.height}`, '--ar': current.width / current.height } as CSSProperties}
            >
              <img className={styles.placeholder} src={current.src} alt="" aria-hidden="true" />
              <img
                className={styles.image}
                src={current.full}
                alt={current.alt}
                width={current.width}
                height={current.height}
                data-loaded={loaded[current.full] || undefined}
                onLoad={() => setLoaded((state) => ({ ...state, [current.full]: true }))}
                draggable={false}
              />
              {!loaded[current.full] && <span className={styles.spinner} aria-hidden="true" />}
            </figure>

            <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Next image">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className={styles.bottom}>
            <p className={styles.caption} aria-live="polite">
              <span className="visually-hidden">
                Image {index + 1} of {count}:{' '}
              </span>
              {current.caption ?? current.alt}
            </p>
            <div className={styles.thumbs} ref={thumbsRef} role="group" aria-label="All images">
              {images.map((image, i) => (
                <button
                  key={image.full}
                  type="button"
                  className={styles.thumb}
                  data-thumb={i}
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={`Show image ${i + 1}: ${image.caption ?? image.alt}`}
                  onClick={() => goTo(i)}
                >
                  <img src={image.src} alt="" width={96} height={54} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <p className={styles.hint} aria-hidden="true">
              ← → to browse · Esc to close
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
