import type { ReactNode } from 'react';
import { PageHero } from '../../sections/shared/PageHero';
import styles from './LegalLayout.module.css';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalLayoutProps {
  eyebrow: string;
  title: ReactNode[];
  intro: ReactNode;
  updated: string;
  sections: LegalSection[];
}

/** Editorial layout for policy pages: sticky contents list + readable prose column. */
export function LegalLayout({ eyebrow, title, intro, updated, sections }: LegalLayoutProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} titleLines={title} compact palette="violet">
        {intro}
        <p className={styles.updated}>Last updated: {updated}</p>
      </PageHero>
      <div className={`section surface-light on-light ${styles.wrap}`}>
        <div className={`container ${styles.grid}`}>
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocTitle}>On this page</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span className="mono-num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className={styles.prose}>
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className={styles.section} aria-labelledby={`${section.id}-h`}>
                <h2 id={`${section.id}-h`}>
                  <span className={`mono-num ${styles.num}`} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.title}
                </h2>
                {section.content}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/** Highlights details that the studio must confirm before launch. */
export function ToConfirm({ children }: { children: ReactNode }) {
  return (
    <span className={styles.confirm}>
      <span className={styles.confirmTag}>To be confirmed</span> {children}
    </span>
  );
}
