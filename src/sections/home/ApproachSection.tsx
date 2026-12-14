import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { DesignIcon, DevelopmentIcon, ExperienceIcon, IdeaIcon } from './ApproachIcons';
import styles from './ApproachSection.module.css';

interface Pillar {
  title: string;
  text: string;
  icon: ReactNode;
  accent: string;
  tint: string;
}

const PILLARS: Pillar[] = [
  {
    title: 'Ideas',
    text: 'Every memorable experience starts somewhere. We explore original concepts and creative possibilities.',
    icon: <IdeaIcon />,
    accent: 'linear-gradient(135deg, #FFD84A, #FF852E)',
    tint: '255, 160, 60',
  },
  {
    title: 'Design',
    text: 'Careful thought goes into the experiences, interactions and systems that make a game engaging.',
    icon: <DesignIcon />,
    accent: 'linear-gradient(135deg, #00D9FF, #286BFF)',
    tint: '0, 180, 255',
  },
  {
    title: 'Development',
    text: 'Ideas become interactive experiences through thoughtful design, engineering and experimentation.',
    icon: <DevelopmentIcon />,
    accent: 'linear-gradient(135deg, #792BFF, #F000C8)',
    tint: '150, 60, 255',
  },
  {
    title: 'Experience',
    text: 'The objective is to create games that people enjoy, remember and want to return to.',
    icon: <ExperienceIcon />,
    accent: 'linear-gradient(135deg, #FF4D86, #F000C8)',
    tint: '255, 77, 134',
  },
];

function trackPointer(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export function ApproachSection() {
  return (
    <section className={`section surface-dark grain ${styles.section}`} aria-labelledby="approach-title">
      <div className={styles.bg} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <Reveal as="p" className={`eyebrow ${styles.eyebrow}`}>
            <span className="mono-num">02</span> Our creative approach
          </Reveal>
          <Reveal as="h2" id="approach-title" lines className={styles.title}>
            <MaskedLines lines={['Built', 'around', <span key="c" className="gradient-text gradient-text--warm">creativity.</span>]} />
          </Reveal>
          <Reveal as="p" className={`prose-dark ${styles.introText}`} delay={150}>
            Four principles shape how every LIVETT project moves from a spark of an idea to a world worth exploring.
          </Reveal>
        </div>

        <ol className={styles.cards}>
          {PILLARS.map((pillar, index) => (
            <Reveal
              as="li"
              key={pillar.title}
              delay={index * 110}
              className={styles.card}
              style={{ '--accent': pillar.accent, '--tint': pillar.tint } as CSSProperties}
              onPointerMove={trackPointer}
            >
              <div className={styles.cardTop}>
                <span className={styles.num} aria-hidden="true">
                  0{index + 1}
                </span>
                <span className={styles.iconWrap}>{pillar.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{pillar.title}</h3>
              <p className={styles.cardText}>{pillar.text}</p>
              <span className={styles.bar} aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
