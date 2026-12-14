import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { LEGAL_NAV, PRIMARY_NAV } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { featuredGames } from '../../data/games';
import { Logo } from '../brand/Logo';
import { Spark } from '../brand/Spark';
import { MotionToggle } from '../navigation/MotionToggle';
import styles from './Footer.module.css';

const BUILD_YEAR = new Date().getFullYear();

export function Footer() {
  // Rendered with the build year, then corrected to the visitor's current year.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className={`${styles.footer} grain`} data-menu-inert>
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.statement}>
          <p className={styles.statementKicker}>
            <Spark size={18} /> {siteConfig.name}
          </p>
          <p className={styles.statementText}>
            <span>{siteConfig.footerStatement[0]}</span>{' '}
            <span className="gradient-text">{siteConfig.footerStatement[1]}</span>
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link to="/" aria-label="LIVETT GAME STUDIOS — home" className={styles.logoLink}>
              <Logo size="md" alt="" />
            </Link>
            <p className={styles.intro}>
              An independent game development studio creating original, immersive and engaging gaming experiences.
            </p>
            <p className={styles.est}>
              <span className={styles.estDot} aria-hidden="true" /> EST. {siteConfig.established}
            </p>
          </div>

          <nav className={styles.col} aria-label="Footer">
            <h2 className={styles.colTitle}>Explore</h2>
            <ul>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.link}>
                    {item.label}
                  </Link>
                  {item.to === '/portfolio' && featuredGames.length > 0 && (
                    <ul className={styles.subList}>
                      {featuredGames.map((game) => (
                        <li key={game.slug}>
                          <Link to={`/portfolio/${game.slug}`} className={`${styles.link} ${styles.subLink}`}>
                            {game.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Legal">
            <h2 className={styles.colTitle}>Information</h2>
            <ul>
              {LEGAL_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className={styles.link}>
                  Contact the studio
                </Link>
              </li>
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Say hello</h2>
            <p className={styles.small}>Questions, ideas or opportunities — we&rsquo;d love to hear from you.</p>
            <Link to="/contact" className={styles.contactLink}>
              Start a conversation <span aria-hidden="true">→</span>
            </Link>
            {siteConfig.social.length > 0 && (
              <ul className={styles.social} aria-label="Social media">
                {siteConfig.social.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={styles.link} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © <span suppressHydrationWarning>{year}</span> {siteConfig.name}. All rights reserved.
          </p>
          <div className={styles.bottomActions}>
            <MotionToggle withLabel />
            <a href="#top" className={styles.top}>
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
