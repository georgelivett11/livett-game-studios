import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { WorldWindow } from './WorldWindow';
import styles from './IntroSection.module.css';

export function IntroSection() {
  return (
    <section id="introducing" className={`section surface-light on-light ${styles.section}`} aria-labelledby="intro-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal as="p" className={`eyebrow ${styles.eyebrow}`}>
            <span className="mono-num">01</span> Introducing LIVETT
          </Reveal>
          <Reveal as="h2" id="intro-title" lines className={styles.title}>
            <MaskedLines
              lines={[
                'More than games.',
                <span key="accent" className="gradient-text gradient-text--light">
                  Entire worlds.
                </span>,
              ]}
            />
          </Reveal>
          <Reveal className={styles.body} delay={120}>
            <p className={styles.leadLine}>Great games begin with great ideas.</p>
            <div className={`stack prose-light ${styles.paragraphs}`}>
              <p>
                At LIVETT GAME STUDIOS, we believe interactive entertainment should inspire curiosity, spark imagination and
                create experiences worth remembering.
              </p>
              <p>
                We are building an independent studio dedicated to developing original gaming concepts and bringing new
                worlds to life.
              </p>
              <p className={styles.closing}>
                Every project begins with an idea. <strong>What matters is what that idea becomes.</strong>
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal variant="scale" className={styles.visual}>
          <WorldWindow />
        </Reveal>
      </div>
    </section>
  );
}
