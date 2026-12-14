export type ValueKey = 'creativity' | 'originality' | 'experimentation' | 'player' | 'ambition' | 'improvement';

/** Small bespoke glyphs for the studio values. Decorative. */
export function ValueGlyph({ value }: { value: ValueKey }) {
  const common = { width: 56, height: 56, viewBox: '0 0 56 56', 'aria-hidden': true, focusable: false } as const;
  switch (value) {
    case 'creativity':
      return (
        <svg {...common}>
          <path d="M28 4C29.6 19 37 26.4 52 28C37 29.6 29.6 37 28 52C26.4 37 19 29.6 4 28C19 26.4 26.4 19 28 4Z" fill="currentColor" />
        </svg>
      );
    case 'originality':
      return (
        <svg {...common}>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) =>
              r === 1 && c === 1 ? (
                <rect key={`${r}${c}`} x={22} y={22} width={12} height={12} rx={3} fill="currentColor" transform="rotate(45 28 28)" />
              ) : (
                <circle key={`${r}${c}`} cx={10 + c * 18} cy={10 + r * 18} r={3.5} fill="currentColor" opacity={0.45} />
              ),
            ),
          )}
        </svg>
      );
    case 'experimentation':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="21" cy="22" r="13" />
          <circle cx="35" cy="22" r="13" opacity="0.6" />
          <circle cx="28" cy="34" r="13" opacity="0.35" />
        </svg>
      );
    case 'player':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="28" cy="28" r="6" fill="currentColor" />
          <circle cx="28" cy="28" r="14" opacity="0.6" />
          <circle cx="28" cy="28" r="23" opacity="0.3" />
        </svg>
      );
    case 'ambition':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 48 C 18 44, 30 34, 42 14" />
          <path d="M34 12 L44 10 L46 20" />
          <circle cx="8" cy="47" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'improvement':
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M8 28c0-6 4.5-10 10-10 9 0 11 20 20 20 5.5 0 10-4 10-10s-4.5-10-10-10c-9 0-11 20-20 20-5.5 0-10-4-10-10Z" />
        </svg>
      );
  }
}
