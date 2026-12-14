import { Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { useLocation, useOutlet } from 'react-router';
import { GAME_ROUTES } from '../../config/gameRoutes';
import { getRouteMeta } from '../../config/routes';
import { useMotionPreference } from '../../context/MotionPreference';
import { useRouteMeta } from '../../hooks/useRouteMeta';
import { Footer } from '../footer/Footer';
import { Header } from '../navigation/Header';
import styles from './Layout.module.css';

export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const { calm } = useMotionPreference();
  const meta = getRouteMeta(location.pathname, GAME_ROUTES);
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);
  const [announcement, setAnnouncement] = useState('');
  const [transitioning, setTransitioning] = useState(false);

  useRouteMeta(meta, location.pathname);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setTransitioning(true);
    setAnnouncement(`${meta.label} page`);
  }, [location.pathname, meta.label]);

  return (
    <>
      <div id="top" />
      <a href="#main" className={styles.skip}>
        Skip to main content
      </a>
      <div className={styles.progress} data-active={transitioning || undefined} aria-hidden="true" />
      <Header />
      {/* Stable boundary: navigations run in transitions, so the current page stays visible while the next one loads. */}
      <Suspense fallback={null}>
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }}
      >
        <m.main
          key={location.pathname}
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className={styles.main}
          data-menu-inert
          initial={{ opacity: 0, y: calm ? 0 : 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: calm ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] } }}
          exit={{ opacity: 0, y: calm ? 0 : -12, transition: { duration: calm ? 0 : 0.22, ease: [0.65, 0, 0.35, 1] } }}
          onAnimationStart={() => {
            if (!isFirstRender.current) mainRef.current?.focus({ preventScroll: true });
          }}
          onAnimationComplete={() => setTransitioning(false)}
        >
          {outlet}
        </m.main>
      </AnimatePresence>
      </Suspense>
      <Footer />
      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </>
  );
}
