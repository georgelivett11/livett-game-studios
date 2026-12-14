import type { CSSProperties } from 'react';
import styles from './Planet.module.css';

interface PlanetProps {
  palette?: 'spectrum' | 'cool' | 'warm' | 'violet';
  size?: string;
  className?: string;
  style?: CSSProperties;
  /** Show slowly drifting atmospheric bands. */
  bands?: boolean;
}

/** A glossy, 3D-feeling world rendered entirely in CSS. Decorative. */
export function Planet({ palette = 'spectrum', size = '100%', className, style, bands = true }: PlanetProps) {
  return (
    <span
      aria-hidden="true"
      className={[styles.planet, styles[palette], bands ? styles.bands : null, className].filter(Boolean).join(' ')}
      style={{ width: size, ...style }}
    >
      <span className={styles.shade} />
    </span>
  );
}
