import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { PRIMARY_NAV } from '../../config/navigation';
import { Logo } from '../brand/Logo';
import { Button } from '../buttons/Button';
import { MobileMenu } from './MobileMenu';
import { MotionToggle } from './MotionToggle';
import styles from './Header.module.css';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const isActivePath = (pathname: string, to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`));

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; w: number; visible: boolean }>({ x: 0, w: 0, visible: false });
  const navRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Glass background once scrolled; tuck away on fast downward scroll, return on upward scroll.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  const moveIndicatorTo = useCallback((element: HTMLElement | null) => {
    if (!element || !navRef.current) {
      setIndicator((current) => ({ ...current, visible: false }));
      return;
    }
    const navBox = navRef.current.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    setIndicator({ x: box.left - navBox.left, w: box.width, visible: true });
  }, []);

  const resetIndicator = useCallback(() => {
    const active = navRef.current?.querySelector<HTMLElement>('a[aria-current="page"]') ?? null;
    moveIndicatorTo(active);
  }, [moveIndicatorTo]);

  useIsoLayoutEffect(() => {
    resetIndicator();
  }, [pathname, resetIndicator]);

  useEffect(() => {
    const onResize = () => resetIndicator();
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(onResize).catch(() => undefined);
    return () => window.removeEventListener('resize', onResize);
  }, [resetIndicator]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const indicatorStyle = {
    '--ind-x': `${indicator.x}px`,
    '--ind-w': `${indicator.w}px`,
  } as CSSProperties;

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled || undefined}
        data-hidden={(hidden && !menuOpen) || undefined}
      >
        <div className={styles.inner}>
          <Link to="/" className={styles.brand} aria-label="LIVETT GAME STUDIOS — home">
            <Logo size="sm" priority alt="" />
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            <ul ref={navRef} className={styles.navList} onMouseLeave={resetIndicator} style={indicatorStyle}>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={styles.navLink}
                    onMouseEnter={(event) => moveIndicatorTo(event.currentTarget)}
                    onFocus={(event) => moveIndicatorTo(event.currentTarget)}
                    onBlur={resetIndicator}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li aria-hidden="true" className={styles.indicator} data-visible={indicator.visible || undefined} />
            </ul>
          </nav>

          <div className={styles.actions}>
            <MotionToggle className={styles.motion} />
            <Button to="/contact" size="md" className={styles.cta}>
              Let&rsquo;s talk
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
              data-open={menuOpen || undefined}
            >
              <span className={styles.burger} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        items={PRIMARY_NAV}
        isActive={(to) => isActivePath(pathname, to)}
      />
    </>
  );
}
