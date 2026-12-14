import { useState, type CSSProperties } from 'react';
import { Reveal } from '../../components/animations/Reveal';
import { OrbitVisual } from '../../components/brand/OrbitVisual';
import { ContactForm } from '../../components/forms/ContactForm';
import { siteConfig } from '../../config/site';
import type { EnquiryType } from '../../lib/contact';
import { PageHero } from '../../sections/shared/PageHero';
import styles from './ContactPage.module.css';

const ROUTES: { type: EnquiryType; title: string; text: string; accent: string }[] = [
  {
    type: 'General Enquiry',
    title: 'General enquiries',
    text: 'Questions about the studio, our ambitions or anything else on your mind.',
    accent: 'var(--g-1)',
  },
  {
    type: 'Collaboration',
    title: 'Collaboration',
    text: 'Creative partnerships, artists, composers and fellow makers with an idea to share.',
    accent: 'var(--g-2)',
  },
  {
    type: 'Business Enquiry',
    title: 'Business',
    text: 'Commercial opportunities, publishing conversations and studio partnerships.',
    accent: 'var(--g-3)',
  },
  {
    type: 'Press and Media',
    title: 'Press & media',
    text: 'Interviews, features and media requests about LIVETT GAME STUDIOS.',
    accent: 'var(--g-4)',
  },
];

export default function ContactPage() {
  const [preset, setPreset] = useState<{ type: EnquiryType; nonce: number } | null>(null);

  return (
    <>
      <PageHero
        palette="sunset"
        compact
        eyebrow="Contact"
        visual={<OrbitVisual palette="warm" />}
        titleLines={[
          'Let’s start a',
          <span key="c" className="gradient-text gradient-text--warm">
            conversation.
          </span>,
        ]}
      >
        <p>Questions, ideas, opportunities or general enquiries. Get in touch with LIVETT GAME STUDIOS.</p>
      </PageHero>

      <section className={`surface-dark grain ${styles.section}`} aria-label="Contact options and form">
        <div className={`container ${styles.grid}`}>
          <div className={styles.aside}>
            <Reveal as="h2" className={styles.asideTitle}>
              How can we help?
            </Reveal>
            <Reveal as="p" className={styles.asideText} delay={80}>
              Choose a topic to pre-fill the form, or pick it from the list yourself.
            </Reveal>
            <ul className={styles.routes}>
              {ROUTES.map((route, index) => (
                <Reveal as="li" key={route.type} delay={index * 80}>
                  <button
                    type="button"
                    className={styles.route}
                    style={{ '--accent': route.accent } as CSSProperties}
                    aria-pressed={preset?.type === route.type}
                    onClick={() => setPreset({ type: route.type, nonce: Date.now() })}
                  >
                    <span className={styles.routeIndex} aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className={styles.routeBody}>
                      <span className={styles.routeTitle}>{route.title}</span>
                      <span className={styles.routeText}>{route.text}</span>
                    </span>
                    <span className={styles.routeCheck} aria-hidden="true" />
                  </button>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.destination} delay={200}>
              <p className={styles.destinationLabel}>Where your message goes</p>
              {siteConfig.publicEmail ? (
                <p>
                  Prefer email? Write to <a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a>.
                </p>
              ) : (
                <p>Every enquiry is delivered securely and directly to the studio team through this form.</p>
              )}
            </Reveal>
          </div>

          <Reveal className={styles.formPanel} variant="scale" delay={100}>
            <div className={styles.formHead}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <span className={styles.formTag}>EST. {siteConfig.established}</span>
            </div>
            <ContactForm preset={preset} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
