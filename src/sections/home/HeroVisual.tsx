import { useId } from 'react';
import { Logo } from '../../components/brand/Logo';
import { Planet } from '../../components/brand/Planet';
import { Spark } from '../../components/brand/Spark';
import styles from './HeroVisual.module.css';

/** One tilted orbit, split so its far side passes behind the planet and its near side in front. */
function OrbitHalf({ half, gradientId, clipId }: { half: 'back' | 'front'; gradientId: string; clipId: string }) {
  return (
    <svg className={styles.orbitSvg} viewBox="0 0 600 600" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00D9FF" />
          <stop offset="0.3" stopColor="#286BFF" />
          <stop offset="0.5" stopColor="#792BFF" />
          <stop offset="0.68" stopColor="#F000C8" />
          <stop offset="0.85" stopColor="#FF852E" />
          <stop offset="1" stopColor="#FFD84A" />
        </linearGradient>
        <clipPath id={clipId}>
          {half === 'back' ? <rect x="-50" y="-100" width="700" height="400" /> : <rect x="-50" y="300" width="700" height="400" />}
        </clipPath>
      </defs>
      <g transform="rotate(-18 300 300)" clipPath={`url(#${clipId})`}>
        <ellipse className={styles.orbitTrack} cx="300" cy="300" rx="292" ry="86" stroke={`url(#${gradientId})`} />
        <ellipse className={styles.orbitRibbon} cx="300" cy="300" rx="292" ry="86" stroke={`url(#${gradientId})`} pathLength={1000} />
        <ellipse className={styles.orbitComet} cx="300" cy="300" rx="292" ry="86" pathLength={1000} />
      </g>
      <g transform="rotate(14 300 300)" clipPath={`url(#${clipId})`}>
        <ellipse className={styles.orbitDashed} cx="300" cy="300" rx="250" ry="62" />
      </g>
    </svg>
  );
}

export function HeroVisual() {
  const id = useId().replace(/:/g, '');
  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.halo} />
      <div className={`${styles.layer} ${styles.depth1}`}>
        <OrbitHalf half="back" gradientId={`og-b-${id}`} clipId={`oc-b-${id}`} />
      </div>
      <div className={`${styles.layer} ${styles.depth2} ${styles.planetLayer}`}>
        <Planet className={styles.planet} />
      </div>
      <div className={`${styles.layer} ${styles.depth3}`}>
        <OrbitHalf half="front" gradientId={`og-f-${id}`} clipId={`oc-f-${id}`} />
      </div>

      <div className={`${styles.float} ${styles.moon}`}>
        <Planet palette="warm" bands={false} />
      </div>
      <div className={`${styles.float} ${styles.moonSmall}`}>
        <Planet palette="cool" bands={false} />
      </div>

      <div className={`${styles.float} ${styles.cubeWrap}`}>
        <div className={styles.cube}>
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face) => (
            <span key={face} className={`${styles.face} ${styles[face]}`} />
          ))}
        </div>
      </div>

      <div className={`${styles.float} ${styles.ring}`} />

      <div className={`${styles.float} ${styles.tile}`}>
        <Spark size={26} palette="warm" />
      </div>

      <div className={`${styles.float} ${styles.logoCard}`}>
        <Logo size="md" priority alt="" />
      </div>

      <Spark size={34} palette="warm" className={`${styles.spark} ${styles.s1}`} />
      <Spark size={18} palette="cool" className={`${styles.spark} ${styles.s2}`} />
      <Spark size={14} palette="white" className={`${styles.spark} ${styles.s3}`} />
      <Spark size={22} palette="spectrum" className={`${styles.spark} ${styles.s4}`} />
    </div>
  );
}
