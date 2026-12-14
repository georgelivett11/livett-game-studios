import { useEffect, type RefObject } from 'react';

/**
 * Writes normalised pointer coordinates (-1…1) to CSS custom properties
 * --px / --py on the target element, throttled to animation frames.
 * Layers then translate by calc(var(--px) * depth). Disabled when `enabled`
 * is false and on coarse (touch) pointers.
 */
export function usePointerParallax(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!enabled || !window.matchMedia('(pointer: fine)').matches) {
      node.style.setProperty('--px', '0');
      node.style.setProperty('--py', '0');
      return;
    }

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      node.style.setProperty('--px', currentX.toFixed(4));
      node.style.setProperty('--py', currentY.toFixed(4));
      frame = Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.001 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);
}
