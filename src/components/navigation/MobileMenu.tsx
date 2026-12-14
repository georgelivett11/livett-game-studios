import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Link } from 'react-router';
import type { NavItem } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { useMotionPreference } from '../../context/MotionPreference';
import { Spark } from '../brand/Spark';
import { MotionToggle } from './MotionToggle';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  isActive: (to: string) => boolean;
}

/**
 * Full-screen navigation for small screens. The header (with its close
 * button) stays operable above it; everything else becomes inert.
 */
export function MobileMenu({ open, onClose, items, isActive }: MobileMenuProps) {
  const { calm } = useMotionPreference();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const background = document.querySelectorAll<HTMLElement>('[data-menu-inert]');
    background.forEach((node) => node.setAttribute('inert', ''));
    document.body.classList.add('is-locked');
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), calm ? 0 : 180);
    return () => {
      background.forEach((node) => node.removeAttribute('inert'));
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose, calm]);

  const duration = calm ? 0 : 0.7;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          className={styles.menu}
          initial={{ clipPath: 'circle(0% at calc(100% - 52px) 44px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 52px) 44px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 52px) 44px)' }}
          transition={{ duration, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className={styles.aurora} aria-hidden="true" />
          <nav aria-label="Mobile" className={styles.nav}>
            <ul className={styles.list}>
              {items.map((item, index) => (
                <m.li
                  key={item.to}
                  initial={{ opacity: 0, y: calm ? 0 : 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: calm ? 0 : 20, transition: { duration: calm ? 0 : 0.2 } }}
                  transition={{ duration: calm ? 0 : 0.6, delay: calm ? 0 : 0.18 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    to={item.to}
                    className={styles.link}
                    aria-current={isActive(item.to) ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span className={styles.index} aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className={styles.label}>{item.label}</span>
                    {isActive(item.to) && <Spark size={22} className={styles.spark} />}
                  </Link>
                </m.li>
              ))}
            </ul>
          </nav>
          <m.div
            className={styles.footer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: calm ? 0 : 0.5, delay: calm ? 0 : 0.45 }}
          >
            <p className={styles.est}>
              {siteConfig.name} · EST. {siteConfig.established}
            </p>
            <MotionToggle withLabel />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
