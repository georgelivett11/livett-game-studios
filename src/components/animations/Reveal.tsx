import { createElement, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

type Variant = 'up' | 'fade' | 'scale' | 'left';

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: Variant;
  /** Delay in milliseconds. */
  delay?: number;
  /** Reveal child `.line-mask` spans line by line instead of the whole block. */
  lines?: boolean;
  children: ReactNode;
}

/**
 * Scroll-triggered entrance. Content is fully visible without JavaScript and
 * for visitors who prefer reduced motion (see utilities.css).
 */
export function Reveal({ as = 'div', variant = 'up', delay = 0, lines = false, className, style, children, ...rest }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  const classes = [className, inView ? 'is-revealed' : null].filter(Boolean).join(' ') || undefined;
  const mergedStyle = delay ? ({ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties) : style;
  const dataAttrs = lines ? { 'data-reveal-lines': '' } : { 'data-reveal': variant === 'up' ? '' : variant };

  return createElement(as, { ref, className: classes, style: mergedStyle, ...dataAttrs, ...rest }, children);
}

interface LinesProps {
  lines: ReactNode[];
}

/** Renders each line inside an overflow mask, for use within <Reveal lines>. */
export function MaskedLines({ lines }: LinesProps) {
  return (
    <>
      {lines.map((line, index) => (
        <span className="line-mask" key={index} style={{ '--line-index': index } as CSSProperties}>
          <span>{line}</span>
        </span>
      ))}
    </>
  );
}
