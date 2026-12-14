import { useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { useMotionPreference } from '../../context/MotionPreference';
import styles from './BrandStatement.module.css';

const LINES = [
  { text: 'Imagine it.', gradient: 'var(--g-1)' },
  { text: 'Build it.', gradient: 'var(--g-2)' },
  { text: 'Play it.', gradient: 'var(--g-3)' },
];

function StatementLine({ text, gradient, index }: { text: string; gradient: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { calm } = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.42'] });
  const clip = useTransform(scrollYProgress, (p) => `inset(0 ${calm ? 0 : (1 - p) * 100}% 0 0)`);
  const x = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [index % 2 === 0 ? -60 : 60, 0]);

  return (
    <m.span ref={ref} className={styles.line} style={{ x }}>
      <span className={styles.outline}>{text}</span>
      <m.span className={styles.fill} style={{ clipPath: clip, backgroundImage: gradient }} aria-hidden="true">
        {text}
      </m.span>
    </m.span>
  );
}

export function BrandStatement() {
  return (
    <section className={`surface-light on-light ${styles.section}`} aria-label="Imagine it. Build it. Play it.">
      <div className={`container ${styles.inner}`}>
        <p className={styles.kicker}>
          <span className="mono-num">05</span> — The LIVETT way
        </p>
        <p className={styles.statement}>
          {LINES.map((line, index) => (
            <StatementLine key={line.text} index={index} {...line} />
          ))}
        </p>
      </div>
    </section>
  );
}
