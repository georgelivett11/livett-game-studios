import type { ReactNode } from 'react';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { Magnetic } from '../../components/animations/Magnetic';
import { Spark } from '../../components/brand/Spark';
import { Button } from '../../components/buttons/Button';
import styles from './ContactCta.module.css';

interface ContactCtaProps {
  eyebrow?: ReactNode;
  titleLines: ReactNode[];
  text: string;
  cta: string;
  to?: string;
  id?: string;
}

/** Closing call-to-action band with orbiting rings — reused across pages. */
export function ContactCta({ eyebrow, titleLines, text, cta, to = '/contact', id = 'cta-title' }: ContactCtaProps) {
  return (
    <section className={`section surface-dark grain ${styles.section}`} aria-labelledby={id}>
      <div className={styles.rings} aria-hidden="true">
        <span />
        <span />
        <span />
        <Spark size={26} className={styles.ringSpark} />
      </div>
      <div className={`container ${styles.inner}`}>
        {eyebrow && (
          <Reveal as="p" className={`eyebrow ${styles.eyebrow}`}>
            {eyebrow}
          </Reveal>
        )}
        <Reveal as="h2" id={id} lines className={styles.title}>
          <MaskedLines lines={titleLines} />
        </Reveal>
        <Reveal as="p" className={styles.text} delay={120}>
          {text}
        </Reveal>
        <Reveal delay={220}>
          <Magnetic>
            <Button to={to} size="lg">
              {cta}
            </Button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
