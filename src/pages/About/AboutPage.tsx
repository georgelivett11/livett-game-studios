import type { CSSProperties } from 'react';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { Logo } from '../../components/brand/Logo';
import { Planet } from '../../components/brand/Planet';
import { Spark } from '../../components/brand/Spark';
import { siteConfig } from '../../config/site';
import { ContactCta } from '../../sections/shared/ContactCta';
import { PageHero } from '../../sections/shared/PageHero';
import { ValueGlyph, type ValueKey } from './ValueGlyph';
import styles from './AboutPage.module.css';

const VALUES: { key: ValueKey; title: string; text: string; accent: string; span: 'wide' | 'normal' | 'full' }[] = [
  {
    key: 'creativity',
    title: 'Creativity',
    text: 'Imagination is where every LIVETT project begins. We give ideas the space to grow into something unexpected.',
    accent: 'linear-gradient(120deg, #4a1fc4 0%, #a8009a 55%, #d42d63 100%)',
    span: 'wide',
  },
  {
    key: 'originality',
    title: 'Originality',
    text: 'We are committed to building original worlds and intellectual property — not echoes of what already exists.',
    accent: 'var(--g-1)',
    span: 'normal',
  },
  {
    key: 'experimentation',
    title: 'Experimentation',
    text: 'We prototype, test and iterate, trying bold ideas early to discover what makes play feel special.',
    accent: 'linear-gradient(135deg, #286BFF, #792BFF)',
    span: 'normal',
  },
  {
    key: 'player',
    title: 'Player Experience',
    text: 'Every decision is measured against one question: how will this feel for the person playing?',
    accent: 'linear-gradient(135deg, #F000C8, #FF4D86)',
    span: 'normal',
  },
  {
    key: 'ambition',
    title: 'Ambition',
    text: 'We set our sights high and build with intent, growing a studio capable of increasingly memorable games.',
    accent: 'linear-gradient(135deg, #FF852E, #FFD84A)',
    span: 'normal',
  },
  {
    key: 'improvement',
    title: 'Continuous Improvement',
    text: 'Every project, prototype and playtest teaches us something. We carry those lessons forward — always learning, always refining.',
    accent: 'linear-gradient(120deg, #0a6fa8 0%, #2a4fd8 38%, #792bff 72%, #b8007f 100%)',
    span: 'full',
  },
];

function AboutVisual() {
  return (
    <div className={styles.heroVisual} aria-hidden="true">
      <span className={styles.orbitA} />
      <span className={styles.orbitB} />
      <Planet palette="violet" className={styles.heroPlanet} />
      <div className={styles.heroLogo}>
        <Logo size="lg" priority alt="" />
      </div>
      <Spark size={30} className={styles.heroSpark} />
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={<>About the studio · EST. {siteConfig.established}</>}
        titleLines={[
          'We are',
          <span key="l" className="gradient-text">
            LIVETT
          </span>,
          'Game Studios.',
        ]}
        visual={<AboutVisual />}
      >
        <p>
          An independent game development studio built around imagination, creativity and the ambition to bring original
          gaming experiences to life.
        </p>
        <p className={styles.estLine}>
          <span className={styles.estPill}>EST. {siteConfig.established}</span>
          <span>Independent · Original IP · Player-first</span>
        </p>
      </PageHero>

      {/* Our story */}
      <section className={`section surface-light on-light ${styles.story}`} aria-labelledby="story-title">
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyHead}>
            <Reveal as="p" className={`eyebrow ${styles.eyebrowDark}`}>
              <span className="mono-num">01</span> Our story
            </Reveal>
            <Reveal as="h2" id="story-title" lines className={styles.h2}>
              <MaskedLines lines={['A studio', 'built on', <span key="i" className="gradient-text gradient-text--light">ideas.</span>]} />
            </Reveal>
          </div>
          <div className={styles.storyBody}>
            <Reveal as="p" className={styles.storyLead}>
              LIVETT GAME STUDIOS was established in 2027 with a simple ambition: to create original games and build
              interactive experiences that people genuinely enjoy.
            </Reveal>
            <Reveal className={`stack prose-light ${styles.storyText}`} delay={100}>
              <p>
                The studio represents a commitment to creativity, experimentation and the possibilities of modern game
                development.
              </p>
              <p>
                From initial concepts to the development of complete interactive experiences, our focus is on exploring
                ideas and turning them into something people can play.
              </p>
            </Reveal>
            <Reveal as="blockquote" className={styles.quote} delay={160}>
              <Spark size={28} />
              <p>This is the beginning of the LIVETT journey.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className={`${styles.mv}`} aria-label="Mission and vision">
        <div className={`container ${styles.mvGrid}`}>
          <Reveal as="article" className={`${styles.mvCard} ${styles.mission}`} aria-labelledby="mission-title">
            <p className={styles.mvLabel}>
              <span className="mono-num">02</span> Our mission
            </p>
            <h2 id="mission-title" className={styles.mvTitle}>
              Make ideas playable.
            </h2>
            <div className={`stack ${styles.mvText}`}>
              <p>Our mission is to create original gaming experiences that entertain, engage and inspire.</p>
              <p>
                We want to explore new possibilities in game development, experiment with ideas and create experiences that
                leave a lasting impression on the people who play them.
              </p>
            </div>
            <span className={styles.mvSpark} aria-hidden="true">
              <Spark size="100%" palette="white" />
            </span>
          </Reveal>

          <Reveal as="article" className={`${styles.mvCard} ${styles.vision}`} delay={140} aria-labelledby="vision-title">
            <p className={styles.mvLabel}>
              <span className="mono-num">03</span> Our vision
            </p>
            <h2 id="vision-title" className={styles.mvTitle}>
              Built for <span className="gradient-text">what&rsquo;s next.</span>
            </h2>
            <div className={`stack ${styles.mvText}`}>
              <p>
                We see LIVETT GAME STUDIOS as a growing creative identity, driven by original intellectual property, new
                ideas and the ambition to create increasingly memorable gaming experiences.
              </p>
              <p className={styles.visionEnd}>EST. 2027 is the beginning, not the destination.</p>
            </div>
            <Planet palette="cool" className={styles.visionPlanet} />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className={`section surface-mist on-light ${styles.values}`} aria-labelledby="values-title">
        <div className="container">
          <div className={styles.valuesHead}>
            <Reveal as="p" className={`eyebrow ${styles.eyebrowDark}`}>
              <span className="mono-num">04</span> Our values
            </Reveal>
            <Reveal as="h2" id="values-title" lines className={styles.h2}>
              <MaskedLines lines={['What we', 'stand for.']} />
            </Reveal>
          </div>
          <ul className={styles.bento}>
            {VALUES.map((value, index) => (
              <Reveal
                as="li"
                key={value.key}
                delay={(index % 3) * 90}
                className={`${styles.value} ${styles[value.span]}`}
                style={{ '--accent': value.accent } as CSSProperties}
              >
                <span className={styles.valueGlyph}>
                  <ValueGlyph value={value.key} />
                </span>
                <div>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueText}>{value.text}</p>
                </div>
                <span className={styles.valueIndex} aria-hidden="true">
                  0{index + 1}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta
        id="about-cta"
        eyebrow="Chapter one"
        titleLines={[
          'The story',
          <span key="s" className="gradient-text">
            starts here.
          </span>,
        ]}
        text="Follow the studio as our first original worlds take shape."
        cta="Explore our portfolio"
        to="/portfolio"
      />
    </>
  );
}
