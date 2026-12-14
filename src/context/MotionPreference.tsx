import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

const STORAGE_KEY = 'livett-motion';

interface MotionPreferenceValue {
  /** Visitor paused decorative animation using the on-site control. */
  paused: boolean;
  togglePaused: () => void;
  /** True when motion should be minimised for any reason. */
  calm: boolean;
}

const MotionPreferenceContext = createContext<MotionPreferenceValue>({
  paused: false,
  togglePaused: () => undefined,
  calm: false,
});

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(false);

  // Read the saved choice after hydration (an inline script in index.html has
  // already applied it to <html> before first paint, so there is no flash).
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === 'paused') setPaused(true);
    } catch {
      /* storage unavailable — default to running */
    }
  }, []);

  const togglePaused = useCallback(() => {
    setPaused((current) => {
      const next = !current;
      document.documentElement.dataset.motion = next ? 'paused' : 'running';
      try {
        if (next) window.localStorage.setItem(STORAGE_KEY, 'paused');
        else window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ paused, togglePaused, calm: paused || prefersReduced }), [paused, togglePaused, prefersReduced]);

  return <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>;
}

export const useMotionPreference = () => useContext(MotionPreferenceContext);
