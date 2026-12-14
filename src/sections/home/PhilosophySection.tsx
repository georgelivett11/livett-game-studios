import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { Marquee } from '../../components/animations/Marquee';
import { Spark } from '../../components/brand/Spark';
import styles from './PhilosophySection.module.css';

export function PhilosophySection() {
  return (
    <section className={`grain ${styles.section}`} aria-labelledby="philosophy-title">
      <div className={styles.bg} aria-hidden="true">
        <span className={styles.orbA} />
        <span className={styles.orbB} />
      </div>

      <div className={`container ${styles.inner}`}>
        <Reveal as="p" className={`eyebrow eyebrow--plain ${styles.eyebrow}`}>
          <span className="mono-num">04</span> — Studio philosophy
        </Reveal>

        <Reveal as="h2" id="philosophy-title" lines className={styles.title}>
          <MaskedLines lines={['Make ideas', 'playable.']} />
        </Reveal>

        <div className={styles.row}>
          <Reveal variant="fade" className={styles.sparkWrap} aria-hidden="true">
            <Spark size="100%" palette="white" className={styles.bigSpark} />
          </Reveal>
          <Reveal className={styles.panel} delay={150}>
            <div className="stack">
              <p className={styles.panelLead}>We believe the best gaming experiences start with imagination.</p>
              <p>
                Our ambition is to explore new ideas, create memorable interactive experiences and build a studio identity
                that reflects the creativity behind every project.
              </p>
              <p className={styles.panelEnd}>We are only getting started.</p>
            </div>
          </Reveal>
        </div>
      </div>

      <Marquee className={styles.marquee} items={['Imagine', 'Explore', 'Create', 'Experiment', 'Play', 'Remember']} />
    </section>
  );
}
