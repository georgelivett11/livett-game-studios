import { useId, type CSSProperties } from 'react';

interface SparkProps {
  size?: number | string;
  palette?: 'warm' | 'cool' | 'spectrum' | 'white';
  className?: string;
  style?: CSSProperties;
}

const PALETTES = {
  warm: ['#FFD84A', '#FF852E', '#F000C8'],
  cool: ['#00D9FF', '#286BFF', '#792BFF'],
  spectrum: ['#00D9FF', '#792BFF', '#FF852E'],
  white: ['#FFFFFF', '#FFFFFF', '#FFFFFF'],
} as const;

/** The four-point star — LIVETT's signature spark, echoing the logo. Decorative. */
export function Spark({ size = 24, palette = 'warm', className, style }: SparkProps) {
  const id = useId().replace(/:/g, '');
  const [a, b, c] = PALETTES[palette];
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      <path
        d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z"
        fill={`url(#spark-${id})`}
      />
    </svg>
  );
}
