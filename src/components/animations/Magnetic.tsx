import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useMotionPreference } from '../../context/MotionPreference';

/** Gently pulls its child toward the pointer on fine-pointer devices. */
export function Magnetic({ children, strength = 0.25, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { calm } = useMotionPreference();

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (calm || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * strength;
    const y = (event.clientY - rect.top - rect.height / 2) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ display: 'inline-block', transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </div>
  );
}
