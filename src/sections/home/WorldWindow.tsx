import { useId, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { Spark } from '../../components/brand/Spark';
import { useMotionPreference } from '../../context/MotionPreference';
import styles from './WorldWindow.module.css';

/**
 * An original illustrated landscape — a "window" into an imagined world.
 * Purely atmospheric brand artwork, not a depiction of any LIVETT game.
 */
export function WorldWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, '');
  const { calm } = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const far = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [30, -30]);
  const mid = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [60, -50]);
  const near = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [100, -80]);
  const sun = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [-20, 40]);

  return (
    <div ref={ref} className={styles.wrap} aria-hidden="true">
      <div className={styles.frame}>
        <svg className={styles.art} viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#08091A" />
              <stop offset="0.38" stopColor="#2A1680" />
              <stop offset="0.62" stopColor="#792BFF" />
              <stop offset="0.8" stopColor="#F000C8" />
              <stop offset="1" stopColor="#FF852E" />
            </linearGradient>
            <linearGradient id={`sun-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFD84A" />
              <stop offset="0.55" stopColor="#FF852E" />
              <stop offset="1" stopColor="#FF4D86" />
            </linearGradient>
            <linearGradient id={`m1-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5B22D6" />
              <stop offset="1" stopColor="#2A1680" />
            </linearGradient>
            <linearGradient id={`m2-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2B1F8F" />
              <stop offset="1" stopColor="#120F45" />
            </linearGradient>
            <linearGradient id={`m3-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#14123F" />
              <stop offset="1" stopColor="#08091A" />
            </linearGradient>
            <linearGradient id={`ring-${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#00D9FF" />
              <stop offset="0.5" stopColor="#F000C8" />
              <stop offset="1" stopColor="#FFD84A" />
            </linearGradient>
            <mask id={`stripes-${id}`}>
              <rect width="600" height="720" fill="white" />
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x="0" y={318 + i * 16} width="600" height={3 + i * 1.6} fill="black" />
              ))}
            </mask>
          </defs>

          <rect width="600" height="720" fill={`url(#sky-${id})`} />
          {Array.from({ length: 34 }, (_, i) => {
            const x = (i * 137.5) % 600;
            const y = (i * 71.3) % 300;
            return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 1.6 : 0.9} fill="#fff" opacity={0.35 + (i % 4) * 0.15} />;
          })}

          <m.g style={{ y: sun }}>
            <circle cx="300" cy="330" r="118" fill={`url(#sun-${id})`} mask={`url(#stripes-${id})`} />
            <ellipse cx="300" cy="330" rx="210" ry="38" fill="none" stroke={`url(#ring-${id})`} strokeWidth="4" transform="rotate(-10 300 330)" opacity="0.9" />
          </m.g>

          <m.path style={{ y: far }} d="M0 470 L70 400 L120 430 L190 350 L250 420 L320 380 L380 440 L450 360 L520 420 L600 380 L600 720 L0 720Z" fill={`url(#m1-${id})`} opacity="0.85" />
          <m.g style={{ y: mid }}>
            <path d="M0 520 L90 450 L160 500 L240 430 L330 510 L420 450 L500 500 L600 440 L600 720 L0 720Z" fill={`url(#m2-${id})`} />
            {/* floating island */}
            <path d="M408 300 h70 l-12 18 h-46z" fill="#2B1F8F" />
            <path d="M420 318 h46 l-23 34z" fill="#14123F" />
            <circle cx="443" cy="292" r="9" fill="#00D9FF" opacity="0.9" />
          </m.g>
          <m.g style={{ y: near }}>
            <path d="M0 600 Q120 540 240 590 T480 580 T600 560 L600 720 L0 720Z" fill={`url(#m3-${id})`} />
            {/* perspective grid lines on the ground */}
            {[-240, -150, -60, 30, 120, 210, 300, 390, 480, 570, 660, 750, 840].map((x) => (
              <line key={x} x1="300" y1="600" x2={x} y2="740" stroke="#792BFF" strokeOpacity="0.45" strokeWidth="1" />
            ))}
            {[618, 640, 668, 702].map((y) => (
              <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#00D9FF" strokeOpacity="0.28" strokeWidth="1" />
            ))}
          </m.g>
        </svg>
        <div className={styles.sheen} />
      </div>

      <div className={`${styles.chip} ${styles.chipTop}`}>
        <Spark size={16} />
        <span>Every project begins with an idea.</span>
      </div>
      <div className={`${styles.chip} ${styles.chipBottom}`}>
        <span className={styles.chipDot} />
        <span>What matters is what that idea becomes.</span>
      </div>
    </div>
  );
}
