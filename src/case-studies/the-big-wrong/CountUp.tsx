import { useEffect, useState } from 'react';
import { useMotionPreference } from '../../context/MotionPreference';
import { useInView } from '../../hooks/useInView';

const format = (value: number) => value.toLocaleString('en-GB');

/**
 * A number that counts up when it scrolls into view. The final value is in the
 * server-rendered HTML, so it's correct without JavaScript and for screen
 * readers (the animated digits are aria-hidden).
 */
export function CountUp({ value, duration = 1600 }: { value: number; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const { calm } = useMotionPreference();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || calm) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setDisplay(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, calm, value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{format(display)}</span>
      <span className="visually-hidden">{format(value)}</span>
    </span>
  );
}
