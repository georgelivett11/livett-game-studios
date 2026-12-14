import { useEffect, useRef, useState } from 'react';
import { TBW_LOGO } from '../../data/games/the-big-wrong';
import { SECTIONS } from './content';
import styles from './SectionNav.module.css';

/**
 * Sticky chapter navigation for the case study. It follows the site header:
 * sitting just below it while the header is visible and moving up when the
 * header tucks away on downward scroll. The current section is highlighted.
 */
export function SectionNav() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [shown, setShown] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  // Mirror the header's hide-on-scroll rule (see Header.tsx).
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) {
        setHeaderHidden(y > lastY && y > 480);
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
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Appear once the hero has scrolled away.
  useEffect(() => {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setShown(!entry?.isIntersecting), { rootMargin: '-120px 0px 0px 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targets = SECTIONS.map((section) => document.getElementById(section.id)).filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  // Keep the active chip visible in the horizontally scrolling list.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!list || !link) return;
    const left = link.offsetLeft - list.clientWidth / 2 + link.clientWidth / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  return (
    <nav className={styles.wrap} data-header-hidden={headerHidden || undefined} data-shown={shown || undefined} aria-label="Case study sections">
      <div className={styles.bar}>
        <a href="#top" className={styles.brand} aria-label="Back to the top of THE BIG WRONG case study">
          <img src={TBW_LOGO.src} alt="" width={64} height={35} />
        </a>
        <ul className={styles.list} ref={listRef}>
          {SECTIONS.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className={styles.link} aria-current={active === section.id ? 'true' : undefined}>
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
