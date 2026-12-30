import { createContext, useCallback, useContext, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { ArrowIcon } from '../../components/buttons/Button';
import { Lightbox, type LightboxImage } from '../../components/gallery/Lightbox';
import { ORDER_GALLERY, ORDER_GALLERY_GROUPS, ORDER_SHOTS, ORDER_UP_LOGO_2X, ORDER_UP_PLAY_URL, orderUp, type OrderShot } from '../../data/games/order-up';
import { ContactCta } from '../../sections/shared/ContactCta';
import { BUILD_POINTS, DIFFICULTIES, EMERGENCIES, MIDNIGHT, MODES, NUMBERS, RESTAURANTS, SHIFT_STEPS, TESTING, TICKET } from './content';
import styles from './OrderUpCaseStudy.module.css';

const S = ORDER_SHOTS;

const OpenShotContext = createContext<(shot: OrderShot) => void>(() => {});

/** The game's own site, in a new tab. The game is linked, never framed. */
function PlayButton({ tone = 'primary' }: { tone?: 'primary' | 'onLight' }) {
  return (
    <a
      className={`${styles.btn} ${tone === 'primary' ? styles.btnPlay : styles.btnPlayLight}`}
      href={ORDER_UP_PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-play-link
    >
      Play ORDER UP!
      <span className="visually-hidden"> (opens in a new tab)</span>
      <ArrowIcon />
    </a>
  );
}

function SectionHead({ id, kicker, lines, intro, tone = 'light' }: { id: string; kicker: string; lines: ReactNode[]; intro?: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <header className={`${styles.sectionHead} ${tone === 'dark' ? styles.onDark : ''}`}>
      <Reveal as="p" className={styles.kicker}>
        {kicker}
      </Reveal>
      <Reveal as="h2" id={id} lines className={styles.sectionTitle}>
        <MaskedLines lines={lines} />
      </Reveal>
      {intro && (
        <Reveal className={styles.sectionIntro} delay={120}>
          {intro}
        </Reveal>
      )}
    </header>
  );
}

/** A captioned screenshot that opens the full-screen viewer. */
function Shot({ shot, sizes, className, label }: { shot: OrderShot; sizes: string; className?: string; label?: ReactNode }) {
  const open = useContext(OpenShotContext);
  const wide = shot.orientation === 'landscape';
  return (
    <figure className={`${styles.shot} ${wide ? '' : styles.shotPhone} ${className ?? ''}`}>
      {label}
      <button type="button" className={styles.shotButton} onClick={() => open(shot)}>
        <img
          src={shot.src}
          srcSet={`${shot.src} ${wide ? 960 : 585}w, ${shot.full} ${wide ? 1920 : 1170}w`}
          sizes={sizes}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
        />
        <span className={styles.zoom} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="visually-hidden"> (view full screen)</span>
      </button>
      <figcaption className={styles.caption}>
        <span className={styles.captionNum}>{shot.number}</span>
        {shot.caption}
      </figcaption>
    </figure>
  );
}

const toLightbox = (shot: OrderShot): LightboxImage => ({
  src: shot.src,
  full: shot.full,
  alt: shot.alt,
  width: shot.width,
  height: shot.height,
  caption: `${shot.number}. ${shot.caption}`,
});

/**
 * ORDER UP!: case study for LIVETT GAME STUDIOS' two-player co-op kitchen game.
 * Copy and figures come from the game's portfolio pack (see content.ts); every
 * image is a capture of the live game.
 */
export default function OrderUpCaseStudy() {
  const [viewer, setViewer] = useState<number | null>(null);
  const images = useMemo(() => ORDER_GALLERY.map(toLightbox), []);
  const openShot = useCallback((shot: OrderShot) => {
    const index = ORDER_GALLERY.findIndex((item) => item.full === shot.full);
    setViewer(index === -1 ? 0 : index);
  }, []);
  const paragraphs = orderUp.description.split(/\n\s*\n/);

  return (
    <OpenShotContext.Provider value={openShot}>
      <article className={styles.page}>
        {/* ── Hero ─────────────────────────────────── */}
        <header className={styles.hero} data-hero>
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <ol>
                  <li>
                    <Link to="/portfolio">Portfolio</Link>
                  </li>
                  <li aria-current="page">ORDER UP!</li>
                </ol>
              </nav>
              <h1 className={styles.heroTitle}>
                <img
                  src={orderUp.logo!.src}
                  srcSet={`${orderUp.logo!.src} 640w, ${ORDER_UP_LOGO_2X} 1186w`}
                  sizes="(max-width: 700px) 80vw, 460px"
                  alt="ORDER UP!"
                  width={640}
                  height={329}
                  fetchPriority="high"
                  decoding="async"
                />
              </h1>
              <p className={styles.heroTagline}>{orderUp.tagline}</p>
              <p className={styles.heroLead}>{orderUp.summary}</p>
              <div className={styles.heroActions}>
                <PlayButton />
                <a className={`${styles.btn} ${styles.btnGhost}`} href="#two-halves">
                  How it works
                  <ArrowIcon className={styles.down} />
                </a>
              </div>
              <dl className={styles.heroMeta}>
                <div>
                  <dt>Players</dt>
                  <dd>2, online co-op</dd>
                </div>
                <div>
                  <dt>Platform</dt>
                  <dd>Desktop and mobile browsers</dd>
                </div>
                <div>
                  <dt>Released</dt>
                  <dd>28 December 2026</dd>
                </div>
              </dl>
            </div>
            <div className={styles.heroMedia}>
              <Shot shot={S.operator} sizes="(max-width: 1000px) 92vw, 54vw" className={styles.heroShot} />
              <Shot shot={S.phoneRecipes} sizes="(max-width: 1000px) 30vw, 14vw" className={styles.heroPhone} />
            </div>
          </div>
          <div className={styles.awning} aria-hidden="true" />
        </header>

        {/* ── Overview ─────────────────────────────── */}
        <section id="overview" className={`${styles.section} ${styles.cream}`} aria-labelledby="overview-title">
          <div className="container">
            <SectionHead
              id="overview-title"
              kicker="The game"
              lines={['A kitchen game where', 'the recipe is on', <em key="e">someone else’s screen.</em>]}
            />
            <div className={styles.overviewGrid}>
              <Reveal className={styles.prose}>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </Reveal>
              <Reveal as="aside" variant="fade" className={styles.ticket} aria-labelledby="ticket-title" delay={120}>
                <p id="ticket-title" className={styles.ticketTitle}>
                  <span>Order no. 001</span>
                  <span>ORDER UP!</span>
                </p>
                <dl>
                  {TICKET.map((row) => (
                    <div key={row.term}>
                      <dt>{row.term}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
            <ul className={styles.numbers} aria-label="The game in numbers">
              {NUMBERS.map((item, index) => (
                <Reveal as="li" key={item.label} delay={index * 50}>
                  <span className={styles.numberValue}>{item.value}</span>
                  <span className={styles.numberLabel}>{item.label}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Two players, two halves ──────────────── */}
        <section id="two-halves" className={`${styles.section} ${styles.navy}`} aria-labelledby="two-halves-title">
          <div className="container">
            <SectionHead
              id="two-halves-title"
              tone="dark"
              kicker="The big idea"
              lines={['Two players,', <em key="e">two halves.</em>]}
              intro={
                <p>
                  These two screenshots were taken at the same moment in the same shift. The operator is building a Sunrise Shift burger and cannot see the
                  recipe. The specialist can see the recipe and cannot see the burger. Everything in ORDER UP! comes from that gap.
                </p>
              }
            />
            <div className={styles.halves}>
              <Shot
                shot={S.burger}
                sizes="(max-width: 900px) 92vw, 46vw"
                className={styles.half}
                label={
                  <p className={`${styles.role} ${styles.roleOperator}`}>
                    <strong>The operator</strong>
                    <span>Sees the kitchen. Has no recipes.</span>
                  </p>
                }
              />
              <span className={styles.sameMoment} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path
                    d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
                    fill="currentColor"
                  />
                </svg>
                Same moment
              </span>
              <Shot
                shot={S.handbook}
                sizes="(max-width: 900px) 92vw, 46vw"
                className={styles.half}
                label={
                  <p className={`${styles.role} ${styles.roleSpecialist}`}>
                    <strong>The specialist</strong>
                    <span>Has the handbook. Cannot see the kitchen.</span>
                  </p>
                }
              />
            </div>

            <div className={styles.callGrid}>
              <Reveal as="figure" className={styles.call}>
                <figcaption className={styles.callTitle}>What the call might sound like</figcaption>
                <ol>
                  <li data-speaker="operator">
                    <span className={styles.speaker}>Operator</span>
                    <q>Ticket says one Sunrise Shift.</q>
                  </li>
                  <li data-speaker="specialist">
                    <span className={styles.speaker}>Specialist</span>
                    <q>Bottom up: potato bun, hash brown, beef patty, fried egg, American slice, ketchup, potato bun on top. Paper wrap.</q>
                  </li>
                  <li data-speaker="operator">
                    <span className={styles.speaker}>Operator</span>
                    <q>Seven layers. Wrapping it. Sending it to the pass.</q>
                  </li>
                </ol>
                <p className={styles.callNote}>An illustration, using the recipe shown in screenshot 04.</p>
              </Reveal>
              <Reveal className={styles.setup} delay={120}>
                <h3 className={styles.minorTitle}>The best set-up</h3>
                <ul className={styles.devices}>
                  <li>
                    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                      <path d="M4 5h16v10H4zM2 19h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      <strong>Operator:</strong> best on a computer, where the 3D kitchen has room to breathe.
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                      <rect x="7" y="2.5" width="10" height="19" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M11 18.5h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span>
                      <strong>Specialist:</strong> can use a phone. The handbook is built to fit one.
                    </span>
                  </li>
                </ul>
                <div className={styles.phones}>
                  <Shot shot={S.phoneRecipes} sizes="(max-width: 700px) 44vw, 200px" />
                  <Shot shot={S.phoneEmergencies} sizes="(max-width: 700px) 44vw, 200px" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── How a shift works ────────────────────── */}
        <section id="shift" className={`${styles.section} ${styles.cream}`} aria-labelledby="shift-title">
          <div className="container">
            <SectionHead id="shift-title" kicker="Service" lines={['How a shift', <em key="e">works.</em>]} />
            <ol className={styles.steps}>
              {SHIFT_STEPS.map((step, index) => (
                <Reveal as="li" key={step.title} delay={(index % 3) * 60}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </Reveal>
              ))}
            </ol>
            <div className={styles.pair}>
              <Shot
                shot={S.roomCode}
                sizes="(max-width: 900px) 92vw, 44vw"
                label={<p className={styles.shotLabel}>Before the shift</p>}
              />
              <Shot
                shot={S.results}
                sizes="(max-width: 900px) 92vw, 44vw"
                label={<p className={styles.shotLabel}>After the shift</p>}
              />
            </div>
          </div>
        </section>

        {/* ── Thirteen restaurants ─────────────────── */}
        <section id="restaurants" className={`${styles.section} ${styles.teal}`} aria-labelledby="restaurants-title">
          <div className="container">
            <SectionHead
              id="restaurants-title"
              tone="dark"
              kicker="The seafront"
              lines={['Thirteen', <em key="e">restaurants.</em>]}
              intro={
                <p>
                  Career mode starts with one small takeaway and a seagull called Gus, and builds to Gullible Tower. Each restaurant has its own menu, from
                  burgers and pizza to whatever Test Kitchen 9 is making. Then there is the one that only opens at midnight.
                </p>
              }
            />
            <div className={styles.streetGrid}>
              <Shot shot={S.career} sizes="(max-width: 1000px) 92vw, 50vw" className={styles.streetShot} />
              <ol className={styles.shopfronts}>
                {RESTAURANTS.map((restaurant, index) => (
                  <Reveal as="li" key={restaurant.name} delay={(index % 4) * 40}>
                    <span className={styles.shopNum} aria-hidden="true">
                      {index + 1}
                    </span>
                    <strong>{restaurant.name}</strong>
                    {restaurant.kind && <span>{restaurant.kind}</span>}
                  </Reveal>
                ))}
              </ol>
            </div>
            <div className={styles.midnight}>
              <div className={styles.midnightText}>
                <p className={styles.midnightKicker}>
                  Restaurant 13 · {MIDNIGHT.kind}
                </p>
                <h3>{MIDNIGHT.name}</h3>
                <p>Open late. Nobody remembers why. The tiles are purple, a night bus driver is at the hatch, and the ticket is for something on the secret menu.</p>
              </div>
              <Shot shot={S.graveyard} sizes="(max-width: 900px) 92vw, 50vw" />
            </div>
            <h3 className={`${styles.minorTitle} ${styles.kitchenTitle}`}>Inside a few of the kitchens</h3>
            <div className={styles.kitchens}>
              <Shot shot={S.pizzaBench} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 23vw" />
              <Shot shot={S.pizzaOven} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 23vw" />
              <Shot shot={S.dessert} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 23vw" />
              <Shot shot={S.reactor} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 23vw" />
            </div>
          </div>
        </section>

        {/* ── When it goes wrong ───────────────────── */}
        <section id="emergencies" className={`${styles.section} ${styles.navy}`} aria-labelledby="emergencies-title">
          <div className="container">
            <SectionHead
              id="emergencies-title"
              tone="dark"
              kicker="Emergencies"
              lines={['When it', <em key="e">goes wrong.</em>]}
              intro={
                <p>
                  Nine kinds of emergency can interrupt a shift. The operator describes what is in front of them; the specialist looks it up and diagnoses.
                  Neither can fix it alone.
                </p>
              }
            />
            <div className={styles.wrongGrid}>
              <ol className={styles.alarms}>
                {EMERGENCIES.map((emergency, index) => (
                  <Reveal as="li" key={emergency.name} delay={(index % 3) * 40}>
                    <span className={styles.alarmNum} aria-hidden="true">
                      {index + 1}
                    </span>
                    <strong>{emergency.name}</strong>
                    {emergency.text && <span>{emergency.text}</span>}
                  </Reveal>
                ))}
              </ol>
              <div className={styles.wrongShots}>
                <Shot shot={S.raccoon} sizes="(max-width: 1000px) 92vw, 44vw" />
                <div className={styles.wrongPair}>
                  <Shot shot={S.customer} sizes="(max-width: 1000px) 46vw, 22vw" />
                  <Shot shot={S.emergencies} sizes="(max-width: 1000px) 46vw, 22vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Ways to play ─────────────────────────── */}
        <section id="modes" className={`${styles.section} ${styles.cream}`} aria-labelledby="modes-title">
          <div className="container">
            <SectionHead id="modes-title" kicker="On the menu" lines={['Ways to', <em key="e">play.</em>]} />
            <div className={styles.modesGrid}>
              <div>
                <h3 className={styles.minorTitle}>Seven modes</h3>
                <ul className={styles.menu}>
                  {MODES.map((mode) => (
                    <li key={mode.name}>
                      <strong>{mode.name}</strong>
                      {mode.text && <span>{mode.text}</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.minorTitle}>Five difficulties</h3>
                <ol className={styles.heat}>
                  {DIFFICULTIES.map((level, index) => (
                    <li key={level} style={{ '--level': index + 1 } as CSSProperties}>
                      <span className={styles.heatBar} aria-hidden="true" />
                      <span className={styles.heatName}>{level}</span>
                    </li>
                  ))}
                </ol>
                <p className={styles.smallNote}>From gentlest to hardest.</p>
              </div>
            </div>
            <div className={styles.pair}>
              <Shot shot={S.challenge} sizes="(max-width: 900px) 92vw, 44vw" />
              <Shot shot={S.collection} sizes="(max-width: 900px) 92vw, 44vw" />
            </div>
          </div>
        </section>

        {/* ── How it was built ─────────────────────── */}
        <section id="development" className={`${styles.section} ${styles.navy}`} aria-labelledby="development-title">
          <div className="container">
            <SectionHead
              id="development-title"
              tone="dark"
              kicker="Development"
              lines={['How it', <em key="e">was built.</em>]}
              intro={<p>A real-time game for two people on two different screens, in the browser, with no installs and no accounts.</p>}
            />
            <figure className={styles.flow}>
              <ol>
                <li>
                  <strong>Operator’s browser</strong>
                  <span>The 3D kitchen</span>
                </li>
                <li className={styles.flowServer}>
                  <strong>The server</strong>
                  <span>Runs the kitchen: one true version of the shift</span>
                </li>
                <li>
                  <strong>Specialist’s browser</strong>
                  <span>This shift’s handbook</span>
                </li>
              </ol>
              <figcaption>Both players connect to the same kitchen on the server, and talk to each other on their own call.</figcaption>
            </figure>
            <ul className={styles.buildCards}>
              {BUILD_POINTS.map((point, index) => (
                <Reveal as="li" key={point.title} delay={index * 60}>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </Reveal>
              ))}
            </ul>
            <div className={styles.stackRow}>
              <div>
                <h3 className={styles.listTitle}>Built with</h3>
                <ul className={styles.tags}>
                  {orderUp.techTags!.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.listTitle}>Quality</h3>
                <ul className={styles.checks}>
                  {TESTING.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────── */}
        <section id="gallery" className={`${styles.section} ${styles.cream}`} aria-labelledby="gallery-title">
          <div className="container">
            <SectionHead
              id="gallery-title"
              kicker="Gallery"
              lines={['All nineteen', <em key="e">screenshots.</em>]}
              intro={<p>Captures of the live game: seventeen from a computer at 1920 × 1080 and two from a phone. Select any screenshot to view it full screen.</p>}
            />
            {ORDER_GALLERY_GROUPS.map((group) => (
              <section key={group.id} className={styles.group} aria-labelledby={`${group.id}-title`}>
                <h3 id={`${group.id}-title`} className={styles.groupTitle}>
                  {group.title}
                </h3>
                <ul className={styles.mosaic} data-count={group.shots.length}>
                  {group.shots.map((key) => {
                    const shot = S[key];
                    const wide = shot.orientation === 'landscape';
                    return (
                      <li key={key} data-orientation={shot.orientation}>
                        <button type="button" className={styles.tile} onClick={() => openShot(shot)}>
                          <img
                            src={shot.src}
                            srcSet={`${shot.src} ${wide ? 960 : 585}w, ${shot.full} ${wide ? 1920 : 1170}w`}
                            sizes={wide ? '(max-width: 700px) 92vw, 46vw' : '(max-width: 700px) 46vw, 23vw'}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className={styles.tileCaption}>
                            <span className={styles.captionNum}>{shot.number}</span>
                            {shot.caption}
                          </span>
                          <span className="visually-hidden"> (view full screen)</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>

        {/* ── Closing ──────────────────────────────── */}
        <section className={`${styles.section} ${styles.closing}`} aria-labelledby="closing-title">
          <div className={`container ${styles.closingGrid}`}>
            <Shot shot={S.title} sizes="(max-width: 1000px) 92vw, 50vw" />
            <div className={styles.closingInner}>
              <h2 id="closing-title" className={styles.closingTitle}>
                <img src={orderUp.logo!.src} srcSet={`${orderUp.logo!.src} 640w, ${ORDER_UP_LOGO_2X} 1186w`} sizes="320px" alt="ORDER UP!" width={640} height={329} loading="lazy" decoding="async" />
              </h2>
              <p className={styles.closingTagline}>{orderUp.tagline}</p>
              <p className={styles.credits}>
                Design and development: LIVETT GAME STUDIOS. Built with React 19, TypeScript, Three.js and Vite, with Netlify Functions and Netlify Blobs.
              </p>
              <div className={styles.closingActions}>
                <PlayButton tone="onLight" />
                <Link className={`${styles.btn} ${styles.btnDark}`} to="/portfolio">
                  Back to the portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        <ContactCta
          id="order-up-cta-title"
          eyebrow="Questions about ORDER UP!?"
          titleLines={['Talk to', 'the studio.']}
          text="Questions about the game or how it was built? Send a message and the studio will reply."
          cta="Get in touch"
        />
      </article>

      <Lightbox images={images} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} label="ORDER UP! screenshots" />
    </OpenShotContext.Provider>
  );
}
