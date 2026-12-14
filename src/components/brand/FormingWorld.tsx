import type { CSSProperties } from 'react';
import { Spark } from './Spark';
import styles from './FormingWorld.module.css';

// Deterministic star field (identical on server and client).
const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 97.3 + 13) % 100,
  y: (i * 61.7 + 7) % 100,
  r: i % 7 === 0 ? 2 : i % 3 === 0 ? 1.4 : 1,
  d: (i % 5) * 0.7,
}));

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  angle: (i * 360) / 14,
  delay: (i % 7) * 0.55,
  dist: 120 + (i % 4) * 24,
}));

/**
 * A world in the act of forming: orbit rings, converging particles and a
 * glowing core. Communicates "taking shape" without depicting any game.
 */
export function FormingWorld({ className }: { className?: string }) {
  return (
    <div className={[styles.world, className].filter(Boolean).join(' ')} aria-hidden="true">
      <div className={styles.stars}>
        {STARS.map((star, i) => (
          <span
            key={i}
            style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.r * 2, height: star.r * 2, animationDelay: `${star.d}s` }}
          />
        ))}
      </div>
      <svg className={styles.constellation} viewBox="0 0 400 400">
        <polyline points="40,320 92,262 150,286 196,200" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="3 5" />
        <polyline points="204,200 262,120 330,140 360,74" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="3 5" />
        {[
          [40, 320],
          [92, 262],
          [150, 286],
          [262, 120],
          [330, 140],
          [360, 74],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#fff" opacity="0.7" />
        ))}
      </svg>
      <div className={styles.core}>
        <span className={`${styles.ring} ${styles.r1}`} />
        <span className={`${styles.ring} ${styles.r2}`} />
        <span className={`${styles.ring} ${styles.r3}`} />
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={styles.particle}
            style={{ '--a': `${p.angle}deg`, '--dist': `${p.dist}px`, animationDelay: `${p.delay}s` } as CSSProperties}
          />
        ))}
        <span className={styles.nucleus} />
        <Spark size={30} palette="white" className={styles.coreSpark} />
      </div>
    </div>
  );
}
