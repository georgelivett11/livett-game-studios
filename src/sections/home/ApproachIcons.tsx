import styles from './ApproachIcons.module.css';

/** Bespoke animated glyphs for the four creative pillars. Decorative. */

export function IdeaIcon() {
  return (
    <svg className={`${styles.icon} ${styles.idea}`} viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <g className={styles.rays} stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="40" y1="8" x2="40" y2="16" transform={`rotate(${i * 45} 40 40)`} />
        ))}
      </g>
      <path className={styles.ideaSpark} d="M40 20C41.3 32 48 38.7 60 40C48 41.3 41.3 48 40 60C38.7 48 32 41.3 20 40C32 38.7 38.7 32 40 20Z" fill="currentColor" />
    </svg>
  );
}

export function DesignIcon() {
  const nodes = [
    [16, 16], [40, 16], [64, 16],
    [16, 40], [40, 40], [64, 40],
    [16, 64], [40, 64], [64, 64],
  ];
  return (
    <svg className={`${styles.icon} ${styles.design}`} viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <path className={styles.designPath} d="M16 64 L16 40 L40 40 L40 16 L64 16 L64 64 L40 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" pathLength={100} />
      {nodes.map(([x, y], i) => (
        <circle key={i} className={styles.node} cx={x} cy={y} r={i === 4 ? 5 : 3.2} fill="currentColor" style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
    </svg>
  );
}

export function DevelopmentIcon() {
  return (
    <svg className={`${styles.icon} ${styles.dev}`} viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className={styles.layer}
          d="M40 22 L64 34 L40 46 L16 34 Z"
          fill="currentColor"
          fillOpacity={0.25 + i * 0.3}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          style={{ animationDelay: `${i * 0.25}s`, transform: `translateY(${(2 - i) * 11}px)` }}
        />
      ))}
    </svg>
  );
}

export function ExperienceIcon() {
  return (
    <svg className={`${styles.icon} ${styles.exp}`} viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <g transform="rotate(-20 40 40)">
        <g transform="translate(40 40) scale(1 0.38)">
          <circle r="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
          <g className={styles.orbiter}>
            <circle r="30" fill="none" />
            <circle cx="30" cy="0" r="6" fill="currentColor" />
          </g>
        </g>
      </g>
      <circle cx="40" cy="40" r="13" fill="currentColor" fillOpacity="0.92" />
    </svg>
  );
}
