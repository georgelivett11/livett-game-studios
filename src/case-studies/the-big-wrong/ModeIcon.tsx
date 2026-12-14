import type { ModeIcon as Icon } from './content';

const PATHS: Record<Icon, string> = {
  pin: 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  clue: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z',
  ladder: 'M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10',
  verdict: 'M4 12.5 8 16.5 13 8M14 9l6 6M20 9l-6 6',
  estimate: 'M5 9h14M5 15h14M10 4 8 20M16 4l-2 16',
  brain: 'M9.5 4A2.5 2.5 0 0 0 7 6.5 3 3 0 0 0 4.5 10a3 3 0 0 0 .8 4.8A3 3 0 0 0 9 19.5h.5V4Zm5 0A2.5 2.5 0 0 1 17 6.5a3 3 0 0 1 2.5 3.5 3 3 0 0 1-.8 4.8 3 3 0 0 1-3.7 4.7h-.5V4Z',
};

export function ModeIcon({ name, size = 22 }: { name: Icon; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
