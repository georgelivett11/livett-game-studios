import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { ArrowIcon } from '../../components/buttons/Button';
import { Lightbox, type LightboxImage } from '../../components/gallery/Lightbox';
import {
  HOUSE_EDGE_LOGO,
  HOUSE_EDGE_NOTICE,
  HOUSE_EDGE_PLAY_URL,
  HOUSE_GALLERY,
  HOUSE_GALLERY_GROUPS,
  houseEdge,
  shotNo,
  type HouseGalleryGroup,
  type HouseShot as Shot,
} from '../../data/games/house-edge';
import { ContactCta } from '../../sections/shared/ContactCta';
import { BUILD_NOTES, GALLERY_PREVIEW, KEY_FIGURES, PROJECT_FILE, SECTIONS, type FloorSection } from './content';
import styles from './HouseEdgeCaseStudy.module.css';

/** Opens the page's full-screen viewer at the given screenshot. */
const GalleryContext = createContext<(shot: Shot) => void>(() => undefined);

/** The game's own site, in a new tab. The game is linked, never framed. */
function PlayLink() {
  return (
    <a className={`${styles.btn} ${styles.btnPrimary}`} href={HOUSE_EDGE_PLAY_URL} target="_blank" rel="noopener noreferrer" data-play-link>
      Play HOUSE EDGE
      <span className="visually-hidden"> (opens in a new tab)</span>
      <ArrowIcon />
    </a>
  );
}

/** The required age and currency notice, word for word. */
function Notice({ className }: { className?: string }) {
  return (
    <p className={`${styles.notice} ${className ?? ''}`} role="note">
      <span className={styles.noticeBadge} aria-hidden="true">
        18+
      </span>
      <span>{HOUSE_EDGE_NOTICE}</span>
    </p>
  );
}

function ChapterHead({ id, kicker, lines, intro, tone = 'dark' }: { id: string; kicker: string; lines: ReactNode[]; intro?: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <header className={`${styles.chapterHead} ${tone === 'light' ? styles.onLight : ''}`}>
      <Reveal as="p" className={styles.kicker}>
        {kicker}
      </Reveal>
      <Reveal as="h2" id={id} lines className={styles.chapterTitle}>
        <MaskedLines lines={lines} />
      </Reveal>
      {intro && (
        <Reveal className={styles.chapterIntro} delay={120}>
          {intro}
        </Reveal>
      )}
    </header>
  );
}

const ZoomIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A framed screenshot that opens the full-screen viewer. */
function HouseShot({ shot, sizes, priority = false, className }: { shot: Shot; sizes: string; priority?: boolean; className?: string }) {
  const open = useContext(GalleryContext);
  return (
    <figure className={`${styles.figure} ${className ?? ''}`}>
      <div className={styles.frame}>
        <button type="button" className={styles.shot} onClick={() => open(shot)}>
          <img
            src={shot.src}
            srcSet={`${shot.src} 960w, ${shot.full} 1440w`}
            sizes={sizes}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
          />
          <span className={styles.zoom} aria-hidden="true">
            <ZoomIcon />
          </span>
          <span className="visually-hidden"> (view full screen)</span>
        </button>
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.number}>{shot.number}</span>
        <span>{shot.caption}</span>
      </figcaption>
    </figure>
  );
}

/** One of the nine numbered sections: text on one side, its screenshots on the other. */
function FloorSectionBlock({ section, index }: { section: FloorSection; index: number }) {
  const shots = section.shots.map(shotNo);
  const [lead, ...rest] = shots;
  return (
    <section
      id={section.id}
      className={`${styles.section} ${index % 2 === 0 ? styles.ink : styles.velvet}`}
      aria-labelledby={`${section.id}-title`}
      data-flip={index % 2 === 1 || undefined}
    >
      <div className={`container ${styles.floorGrid}`}>
        <div className={styles.floorText}>
          <Reveal as="p" className={styles.sectionTag}>
            <span className={styles.numeral}>{section.numeral}</span>
            <span>of 09</span>
          </Reveal>
          <Reveal as="h2" id={`${section.id}-title`} lines className={styles.sectionTitle}>
            <MaskedLines lines={[section.title]} />
          </Reveal>
          <Reveal as="p" className={styles.sectionText} delay={100}>
            {section.text}
          </Reveal>
        </div>
        <div className={styles.floorShots} data-count={shots.length}>
          {lead && <HouseShot shot={lead} sizes="(max-width: 1000px) 92vw, 56vw" className={styles.leadShot} />}
          {rest.length > 0 && (
            <div className={styles.restShots} data-count={rest.length}>
              {rest.map((item) => (
                <HouseShot key={item.number} shot={item} sizes={`(max-width: 700px) 92vw, (max-width: 1000px) 46vw, ${rest.length === 3 ? 14 : 28}vw`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function GalleryGroup({ group, numeral, onOpen }: { group: HouseGalleryGroup; numeral: string; onOpen: (shot: Shot) => void }) {
  const [expanded, setExpanded] = useState(false);
  const collapsible = group.shots.length > GALLERY_PREVIEW;
  const listId = `${group.id}-list`;
  return (
    <section className={styles.act} aria-labelledby={`${group.id}-title`}>
      <header className={styles.actHead}>
        <span className={styles.actNum} aria-hidden="true">
          {numeral}
        </span>
        <h3 id={`${group.id}-title`}>{group.title}</h3>
        <p>
          {group.shots.length} screenshots · {group.shots[0]!.number}–{group.shots[group.shots.length - 1]!.number}
        </p>
      </header>
      <ul id={listId} className={styles.mosaic} data-collapsed={collapsible && !expanded ? '' : undefined} data-preview={GALLERY_PREVIEW}>
        {group.shots.map((shot) => (
          <li key={shot.number}>
            <button type="button" className={styles.tile} onClick={() => onOpen(shot)}>
              <img
                src={shot.src}
                srcSet={`${shot.src} 960w, ${shot.full} 1440w`}
                sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 31vw"
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
              />
              <span className={styles.tileCaption}>
                <span className={styles.tileNum}>{shot.number}</span>
                {shot.caption}
              </span>
              <span className="visually-hidden"> (view full screen)</span>
            </button>
          </li>
        ))}
      </ul>
      {collapsible && (
        <button type="button" className={`${styles.btn} ${styles.btnGhost} ${styles.showAll}`} aria-expanded={expanded} aria-controls={listId} onClick={() => setExpanded((value) => !value)}>
          {expanded ? `Show fewer` : `Show all ${group.shots.length}`}
          <span className="visually-hidden"> {group.title} screenshots</span>
        </button>
      )}
    </section>
  );
}

const toLightbox = (shot: Shot): LightboxImage => ({
  src: shot.src,
  full: shot.full,
  alt: shot.alt,
  width: shot.width,
  height: shot.height,
  caption: `${shot.number}. ${shot.caption}`,
});

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/**
 * HOUSE EDGE: case study for LIVETT GAME STUDIOS' first-person casino sandbox.
 * Built on the same structure as THE BENCH page: hero, introduction with a
 * project file and key figures, an index, numbered sections, how it was built,
 * the gallery and a closing section. Copy comes from content.ts.
 */
export default function HouseEdgeCaseStudy() {
  const [viewer, setViewer] = useState<number | null>(null);
  const images = useMemo(() => HOUSE_GALLERY.map(toLightbox), []);
  const openShot = useCallback((shot: Shot) => {
    const index = HOUSE_GALLERY.findIndex((item) => item.full === shot.full);
    setViewer(index === -1 ? 0 : index);
  }, []);
  const floor = shotNo('06');

  return (
    <GalleryContext.Provider value={openShot}>
      <article className={styles.page}>
        {/* ── Hero ─────────────────────────────────── */}
        <header className={styles.hero} data-hero>
          <div className={styles.heroBackdrop} aria-hidden="true">
            <img src={floor.src} alt="" width={960} height={540} decoding="async" fetchPriority="low" />
          </div>
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <ol>
                  <li>
                    <Link to="/portfolio">Portfolio</Link>
                  </li>
                  <li aria-current="page">HOUSE EDGE</li>
                </ol>
              </nav>
              <p className={styles.presents}>A LIVETT GAME STUDIOS production</p>
              <h1 className={styles.heroTitle}>
                <img src={HOUSE_EDGE_LOGO.src} alt="HOUSE EDGE" width={HOUSE_EDGE_LOGO.width} height={HOUSE_EDGE_LOGO.height} decoding="async" fetchPriority="high" />
                <span className={styles.heroSubtitle}>A First-Person Casino Sandbox</span>
              </h1>
              <p className={styles.heroTagline}>{houseEdge.tagline}</p>
              <p className={styles.heroLead}>
                You arrive with £300 in cash and nobody knows your name. What happens next is up to you. Play it straight at the tables, work your way up to
                the members’ lounge, get to know the regulars, or learn a few tricks and hope security is looking the other way.
              </p>
              <div className={styles.heroActions}>
                <PlayLink />
                <a className={`${styles.btn} ${styles.btnGhost}`} href="#development">
                  How it was built
                  <ArrowIcon className={styles.down} />
                </a>
              </div>
              <Notice />
            </div>
            <div className={styles.heroShot}>
              <HouseShot shot={floor} priority sizes="(max-width: 1000px) 92vw, 54vw" />
            </div>
          </div>
        </header>

        {/* ── Introduction ─────────────────────────── */}
        <section id="overview" className={`${styles.section} ${styles.cream}`} aria-labelledby="overview-title">
          <div className="container">
            <ChapterHead
              id="overview-title"
              tone="light"
              kicker="Introduction"
              lines={['A whole casino,', <em key="e">and everyone in it.</em>]}
            />
            <div className={styles.introGrid}>
              <Reveal className={styles.editorial}>
                <p className={styles.lead}>{houseEdge.summary}</p>
                <p>
                  The building runs from the street entrance to a basement that is not on any map. Some doors are open to everyone. Others need status,
                  money or the right friend.
                </p>
              </Reveal>
              <Reveal as="aside" variant="fade" className={styles.fileCard} aria-labelledby="project-file" delay={120}>
                <p id="project-file" className={styles.fileTitle}>
                  Project file
                </p>
                <dl>
                  {PROJECT_FILE.map((item) => (
                    <div key={item.term}>
                      <dt>{item.term}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <h3 className={styles.minorTitle}>Key figures</h3>
            <ul className={styles.chips} aria-label="Key figures">
              {KEY_FIGURES.map((item, index) => (
                <Reveal as="li" key={item.label} delay={index * 60}>
                  <span className={styles.chipValue}>{item.value}</span>
                  <span className={styles.chipLabel}>{item.label}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Index ────────────────────────────────── */}
        <section id="floor-plan" className={`${styles.section} ${styles.velvet}`} aria-labelledby="floor-plan-title">
          <div className="container">
            <ChapterHead
              id="floor-plan-title"
              kicker="The floor plan"
              lines={['Nine things to know', <em key="e">before you walk in.</em>]}
              intro={<p>Select any of them to go straight there.</p>}
            />
            <ol className={styles.docket}>
              {SECTIONS.map((section, index) => (
                <Reveal as="li" key={section.id} delay={(index % 3) * 50}>
                  <a href={`#${section.id}`}>
                    <span className={styles.docketNum}>{section.numeral}</span>
                    <span className={styles.docketTitle}>{section.title}</span>
                    <span className={styles.docketText}>{section.short}</span>
                    <span className={styles.docketArrow} aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </a>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── The nine sections ────────────────────── */}
        {SECTIONS.map((section, index) => (
          <FloorSectionBlock key={section.id} section={section} index={index} />
        ))}

        {/* ── How it was built ─────────────────────── */}
        <section id="development" className={`${styles.section} ${styles.cream}`} aria-labelledby="development-title">
          <div className="container">
            <ChapterHead
              id="development-title"
              tone="light"
              kicker="Development"
              lines={['How it', <em key="e">was built.</em>]}
              intro={
                <p>
                  Built with Three.js, React and TypeScript. The rooms, characters, cards, machines, music and sound effects are all generated in code, with
                  no downloaded 3D models. The game autosaves and has five save slots, stored on the player’s own device.
                </p>
              }
            />
            <ul className={styles.buildCards}>
              {BUILD_NOTES.map((note, index) => (
                <Reveal as="li" key={note.title} delay={index * 60}>
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────── */}
        <section id="gallery" className={`${styles.section} ${styles.ink}`} aria-labelledby="gallery-title">
          <div className="container">
            <ChapterHead
              id="gallery-title"
              kicker="Gallery"
              lines={['All seventy-three', <em key="e">screenshots.</em>]}
              intro={<p>Captures of the game at 1440 × 810, in six groups. Select any screenshot to view it full screen, and use the arrow keys to move through all of them.</p>}
            />
            {HOUSE_GALLERY_GROUPS.map((group, index) => (
              <GalleryGroup key={group.id} group={group} numeral={ROMAN[index]!} onOpen={openShot} />
            ))}
          </div>
        </section>

        {/* ── Closing ──────────────────────────────── */}
        <section className={`${styles.section} ${styles.closing}`} aria-labelledby="closing-title">
          <div className={`container ${styles.closingGrid}`}>
            <HouseShot shot={shotNo('01')} sizes="(max-width: 1000px) 92vw, 50vw" />
            <div className={styles.closingInner}>
              <img className={styles.closingLogo} src={HOUSE_EDGE_LOGO.src} alt="" width={HOUSE_EDGE_LOGO.width} height={HOUSE_EDGE_LOGO.height} loading="lazy" decoding="async" />
              <h2 id="closing-title" className={styles.closingTitle}>
                The door is open.
              </h2>
              <p className={styles.closingTagline}>{houseEdge.tagline}</p>
              <p className={styles.credits}>Built by Livett Web Designs with Three.js, React and TypeScript.</p>
              <div className={styles.closingActions}>
                <PlayLink />
                <Link className={`${styles.btn} ${styles.btnGhost}`} to="/portfolio">
                  Back to the portfolio
                </Link>
              </div>
              <Notice />
            </div>
          </div>
        </section>

        <ContactCta
          id="house-edge-cta-title"
          eyebrow="Questions about HOUSE EDGE?"
          titleLines={['Talk to', 'the studio.']}
          text="Questions about the game or how it was built? Send a message and the studio will reply."
          cta="Get in touch"
        />
      </article>

      <Lightbox images={images} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} label="HOUSE EDGE screenshots" />
    </GalleryContext.Provider>
  );
}
