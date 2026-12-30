import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { ArrowIcon } from '../../components/buttons/Button';
import { Lightbox, type LightboxImage } from '../../components/gallery/Lightbox';
import { BENCH_GALLERY, BENCH_GALLERY_ACTS, BENCH_SHOTS, theBench, type BenchShot as Shot } from '../../data/games/the-bench';
import { ContactCta } from '../../sections/shared/ContactCta';
import { Architecture } from './Architecture';
import { BenchGalleryContext, BenchShot } from './BenchShot';
import {
  ACHIEVEMENT_EXAMPLES,
  APPEAL_OUTCOMES,
  BROWSER_STACK,
  COURT_POWERS,
  CRITERIA,
  DIVISIONS,
  ENGINEERING,
  GENERATOR,
  JUDGMENT_HEADINGS,
  LEDGER,
  MODES,
  PROCEEDINGS,
  PROJECT_FILE,
  QUALITY,
  QUALITY_NOTES,
  RANKS,
  REPUTATION,
  SENTENCE_TYPES,
  SERVER_STACK,
  STATUS_LINE,
  SYSTEMS,
  systemById,
  type SystemId,
} from './content';
import { ObjectionRuling } from './ObjectionRuling';
import { StatementComparison } from './StatementComparison';
import styles from './TheBenchCaseStudy.module.css';

const S = BENCH_SHOTS;

/** Opens the verified public build. Renders nothing until theBench.playUrl is set. */
function PlayLink({ className }: { className?: string }) {
  if (!theBench.playUrl) return null;
  return (
    <a className={`${styles.btn} ${styles.btnPrimary} ${className ?? ''}`} href={theBench.playUrl} target="_blank" rel="noopener">
      Play the game
      <span className="visually-hidden"> (opens in a new tab)</span>
      <ArrowIcon />
    </a>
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

/** Numbered label and heading for one of the ten gameplay systems. */
function SystemHead({ id, lines, tone = 'dark' }: { id: SystemId; lines?: ReactNode[]; tone?: 'dark' | 'light' }) {
  const system = systemById(id);
  return (
    <header className={`${styles.systemHead} ${tone === 'light' ? styles.onLight : ''}`}>
      <Reveal as="p" className={styles.systemTag}>
        <span>System</span>
        <span className={styles.numeral}>{system.numeral}</span>
      </Reveal>
      <Reveal as="h3" id={`${id}-title`} lines className={styles.systemTitle}>
        <MaskedLines lines={lines ?? [system.title]} />
      </Reveal>
    </header>
  );
}

const toLightbox = (shot: Shot): LightboxImage => ({
  src: shot.src,
  full: shot.full,
  alt: shot.alt,
  width: shot.width,
  height: shot.height,
  caption: `${shot.number}. ${shot.caption}${shot.note ? ` ${shot.note}` : ''}`,
});

/**
 * THE BENCH: a flagship case study for LIVETT GAME STUDIOS.
 * Every fact comes from the project's portfolio pack (see content.ts), and
 * every image is a genuine capture of the running game.
 */
export default function TheBenchCaseStudy() {
  const [viewer, setViewer] = useState<number | null>(null);
  const images = useMemo(() => BENCH_GALLERY.map(toLightbox), []);
  const openShot = useCallback((shot: Shot) => {
    const index = BENCH_GALLERY.findIndex((item) => item.full === shot.full);
    setViewer(index === -1 ? 0 : index);
  }, []);

  return (
    <BenchGalleryContext.Provider value={openShot}>
      <article className={styles.page}>
        {/* ── Hero ─────────────────────────────────── */}
        <header className={styles.hero} data-hero>
          <div className={styles.heroBackdrop} aria-hidden="true">
            <img src={S.objection.src} alt="" width={960} height={600} decoding="async" fetchPriority="low" />
          </div>
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <span className={styles.ornament} aria-hidden="true" />
              <p className={styles.presents}>A LIVETT GAME STUDIOS production</p>
              <h1 className={styles.heroTitle}>
                THE BENCH
                <span className={styles.heroSubtitle}>A Judicial Decision-Making Simulator</span>
              </h1>
              <p className={styles.heroTagline}>Every case has two sides.</p>
              <p className={styles.heroLead}>
                Take the oath as a judge in the Realm. Read the file, question witnesses, rule on what the court may hear and write a reasoned judgment. You
                are scored on fairness, procedure and reasoning, never on convictions or popularity.
              </p>
              <div className={styles.heroActions}>
                <PlayLink />
                <a className={`${styles.btn} ${theBench.playUrl ? styles.btnGhost : styles.btnPrimary}`} href="#systems">
                  Explore the game
                  <ArrowIcon className={styles.down} />
                </a>
                <a className={`${styles.btn} ${styles.btnGhost}`} href="#development">
                  How it was built
                </a>
              </div>
              <dl className={styles.heroMeta}>
                <div>
                  <dt>Platform</dt>
                  <dd>Web browser · desktop</dd>
                </div>
                <div>
                  <dt>Genre</dt>
                  <dd>Judicial simulation</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    Game complete
                    <span className={styles.pending}> · online features pending deployment</span>
                  </dd>
                </div>
              </dl>
            </div>
            <div className={styles.heroShot}>
              <BenchShot shot={S.objection} priority sizes="(max-width: 1000px) 92vw, 56vw" />
            </div>
          </div>
        </header>

        {/* ── Introduction ─────────────────────────── */}
        <section id="overview" className={`${styles.section} ${styles.parchment}`} aria-labelledby="overview-title">
          <div className="container">
            <ChapterHead
              id="overview-title"
              tone="light"
              kicker="Introduction"
              lines={['What would a courtroom game', <em key="e">look like if you could not win?</em>]}
            />
            <div className={styles.introGrid}>
              <Reveal className={styles.editorial}>
                <p className={styles.dropcap}>
                  Most courtroom games cast the player as a lawyer chasing a verdict. THE BENCH seats them in the one place where winning is not the point,
                  and asks them to be fair.
                </p>
                <p>
                  Players take the oath as a newly appointed judge in the Realm, a fictional British-inspired legal system, and build a career from the
                  District Court towards the Court of Appeal. Each case arrives as a full court file: witness statements, police reports, expert evidence,
                  transcripts and CCTV stills, presented as paper documents.
                </p>
                <p>
                  Evidence is rarely clean. Witnesses revise their stories, documents conflict, and some evidence should never have been obtained. The
                  player has to think like a judge: read carefully, hear both sides, rule on what the court may consider, apply the correct standard of
                  proof and explain the decision in writing. A conviction or a popular verdict earns nothing on its own.
                </p>
                <p>
                  Building it meant authoring deep, internally consistent cases, simulating hearings that react to the judge’s rulings, and designing an
                  assessment that rewards good judicial reasoning over the outcome itself.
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

            <ul className={styles.ledger} aria-label="The game in numbers">
              {LEDGER.map((item, index) => (
                <Reveal as="li" key={item.label} delay={index * 60}>
                  <span className={styles.ledgerValue}>{item.value}</span>
                  <span className={styles.ledgerLabel}>{item.label}</span>
                </Reveal>
              ))}
            </ul>

            <div className={styles.proceedings}>
              <Reveal as="h3" className={styles.minorTitle}>
                The order of proceedings
              </Reveal>
              <ol className={styles.proceedingsList}>
                {PROCEEDINGS.map((stage, index) => (
                  <Reveal as="li" key={stage.title} delay={index * 50}>
                    <span className={styles.stageNum} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <strong>{stage.title}</strong>
                    <span>{stage.text}</span>
                  </Reveal>
                ))}
              </ol>
              <p className={styles.smallNote}>
                Time only moves when the player closes chambers for the day, so they can be as thorough as they like. Unnecessary delay counts against case
                management.
              </p>
            </div>
          </div>
        </section>

        {/* ── Ten systems index ────────────────────── */}
        <section id="systems" className={`${styles.section} ${styles.wood}`} aria-labelledby="systems-title">
          <div className="container">
            <ChapterHead
              id="systems-title"
              kicker="The court list"
              lines={['Ten systems,', 'one courtroom.']}
              intro={<p>The game in the order a case is played. Select a system to go straight to it.</p>}
            />
            <ol className={styles.docket}>
              {SYSTEMS.map((system, index) => (
                <Reveal as="li" key={system.id} delay={(index % 5) * 50}>
                  <a href={`#${system.id}`}>
                    <span className={styles.docketNum}>{system.numeral}</span>
                    <span className={styles.docketTitle}>{system.title}</span>
                    <span className={styles.docketText}>{system.text}</span>
                    <ArrowIcon className={styles.docketArrow} />
                  </a>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── I. Chambers ──────────────────────────── */}
        <section id="chambers" className={`${styles.section} ${styles.dark}`} aria-labelledby="chambers-title">
          <div className="container">
            <div className={styles.desk}>
              <div className={styles.deskMain}>
                <BenchShot shot={S.chambers} sizes="(max-width: 1000px) 92vw, 62vw" />
              </div>
              <div className={styles.deskText}>
                <SystemHead id="chambers" />
                <Reveal className={styles.prose}>
                  <p>
                    Every working day starts in chambers, the illustrated hub of the game. Case folders wait on the desk beside the day’s docket, the
                    active cases and the targets for the next promotion.
                  </p>
                  <p>
                    New work arrives by letter from the Listing Office. Replies to the judge’s directions land in the correspondence tray. The judge
                    decides when to close chambers and move time forward.
                  </p>
                  <p>
                    <a className={styles.inlineLink} href="#career">
                      The judicial career, from District Judge to the Court of Appeal
                    </a>
                  </p>
                </Reveal>
              </div>
              <div className={styles.deskPrints}>
                <BenchShot shot={S.library} sizes="(max-width: 1000px) 46vw, 26vw" />
                <BenchShot shot={S.correspondence} sizes="(max-width: 1000px) 46vw, 26vw" />
              </div>
            </div>
          </div>
        </section>

        {/* ── The investigation (II–V) ─────────────── */}
        <section id="investigation" className={`${styles.section} ${styles.parchment}`} aria-labelledby="investigation-title">
          <div className="container">
            <ChapterHead
              id="investigation-title"
              tone="light"
              kicker="Before the hearing"
              lines={['The investigation.']}
              intro={
                <p>
                  The case is won or lost on the file, long before anyone stands up in court. Players read every document, set sources against each other,
                  order further inquiries and examine the witnesses.
                </p>
              }
            />

            {/* II. Case files */}
            <div id="case-files" className={styles.system} aria-labelledby="case-files-title" role="region">
              <SystemHead id="case-files" tone="light" />
              <div className={styles.spread}>
                <div className={styles.spreadLead}>
                  <BenchShot shot={S.documentViewer} sizes="(max-width: 1000px) 92vw, 60vw" className={styles.onPaper} />
                </div>
                <div className={styles.spreadSide}>
                  <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                    <p>
                      Charge sheets, police reports, witness statements, expert reports, transcripts and CCTV stills are presented as paper pages, with page
                      turning, search, zoom, bookmarks and a “mark reviewed” stamp.
                    </p>
                    <p>
                      Players highlight passages in three colours, for a highlight, a contradiction or a question, and attach their own notes. Any two
                      documents can be laid side by side.
                    </p>
                  </Reveal>
                  <BenchShot shot={S.comparison} sizes="(max-width: 1000px) 92vw, 34vw" className={styles.onPaper} />
                </div>
              </div>
              <div className={styles.caseFileRow}>
                <BenchShot shot={S.caseFile} sizes="(max-width: 1000px) 92vw, 50vw" className={styles.onPaper} />
                <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                  <p className={styles.pull}>
                    <cite>The Midnight Witness</cite>: “A neighbour is certain. He was not always so certain.”
                  </p>
                  <p>
                    Every file opens with a case summary, the charge and standard of proof, counsel for each side, a relationship map of everyone involved and
                    a chronology with the disputed events flagged.
                  </p>
                  <p className={styles.smallNote}>
                    Across sixteen cases: 170 documents, 63 characters and 83 exhibits, each exhibit with its provenance, chain of custody and reliability
                    notes.
                  </p>
                </Reveal>
              </div>
            </div>

            {/* III. Evidence and contradictions */}
            <div id="evidence" className={styles.system} aria-labelledby="evidence-title" role="region">
              <div className={styles.register}>
                <div className={styles.registerText}>
                  <SystemHead id="evidence" tone="light" />
                  <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                    <p>
                      Some tensions surface once both documents have been read. Others the player must spot, and flag by choosing the two sources. Each
                      entry sets the conflicting quotations side by side, with the judge’s own observations.
                    </p>
                  </Reveal>
                  <Reveal as="blockquote" className={styles.quote} delay={100}>
                    <p>“An entry is not a finding — it is something the court must resolve.”</p>
                    <footer>The contradiction register</footer>
                  </Reveal>
                  <p className={styles.smallNote}>61 authored contradictions across the sixteen handcrafted cases.</p>
                </div>
                <BenchShot shot={S.contradictions} sizes="(max-width: 1000px) 92vw, 58vw" className={styles.onPaper} />
              </div>
            </div>
          </div>
        </section>

        {/* IV. Investigation orders and case generation */}
        <section id="directions" className={`${styles.section} ${styles.wood}`} aria-labelledby="directions-title">
          <div className="container">
            <SystemHead id="directions" lines={['Investigation orders', 'and case generation']} />
            <div className={styles.diptych}>
              <div className={styles.diptychPanel}>
                <BenchShot shot={S.directions} sizes="(max-width: 1000px) 92vw, 46vw" />
                <Reveal className={styles.prose}>
                  <h4 className={styles.panelTitle}>Judicial directions</h4>
                  <p>
                    Lines of inquiry arise from the file, such as an order for a pawnbroker’s CCTV. Each direction takes working days to answer, may be granted,
                    refused or only partly answered, and can put new evidence on the file. Speculative requests count against case management.
                  </p>
                  <p className={styles.smallNote}>56 lines of inquiry across the handcrafted cases.</p>
                </Reveal>
              </div>
              <div className={styles.diptychPanel}>
                <BenchShot shot={S.generator} sizes="(max-width: 1000px) 92vw, 46vw" />
                <Reveal className={styles.prose}>
                  <h4 className={styles.panelTitle}>The case generator</h4>
                  <p>
                    Custom Case and the Daily Docket build new cases procedurally, with sliders for complexity, number of witnesses and public interest. A
                    seeded generator means the same seed always produces the same case, so every player gets the same Daily Docket.
                  </p>
                </Reveal>
              </div>
            </div>
            <div className={styles.equation} role="img" aria-label="4 archetypes, times 5 truth patterns, times 3 evidence-quality levels, makes 60 combinations">
              <div aria-hidden="true">
                <span className={styles.eqValue}>4</span>
                <span className={styles.eqLabel}>archetypes</span>
              </div>
              <span className={styles.eqOp} aria-hidden="true">
                ×
              </span>
              <div aria-hidden="true">
                <span className={styles.eqValue}>5</span>
                <span className={styles.eqLabel}>truth patterns</span>
              </div>
              <span className={styles.eqOp} aria-hidden="true">
                ×
              </span>
              <div aria-hidden="true">
                <span className={styles.eqValue}>3</span>
                <span className={styles.eqLabel}>evidence levels</span>
              </div>
              <span className={styles.eqOp} aria-hidden="true">
                =
              </span>
              <div aria-hidden="true">
                <span className={styles.eqValue}>60</span>
                <span className={styles.eqLabel}>tested combinations</span>
              </div>
            </div>
            <div className={styles.generatorLists}>
              <div>
                <h4 className={styles.listTitle}>Archetypes</h4>
                <ul>
                  {GENERATOR.archetypes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className={styles.listTitle}>Underlying truths</h4>
                <ul>
                  {GENERATOR.truths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <p className={styles.smallNote}>
                Every generated case has hidden underlying facts and passes the same validator as the handcrafted cases before it reaches the player.
              </p>
            </div>
          </div>
        </section>

        {/* V. Witnesses and interviews */}
        <section id="witnesses" className={`${styles.section} ${styles.paper}`} aria-labelledby="witnesses-title">
          <div className="container">
            <div className={styles.witnessIntro}>
              <SystemHead id="witnesses" tone="light" />
              <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                <p>
                  Witness profiles cover background, demeanour, reliability considerations, conflicts of interest and relationships. An automatic statement
                  comparison lines up what each witness said in each statement and in examination. Try it with the genuine record below.
                </p>
              </Reveal>
            </div>
            <div className={styles.witnessGrid}>
              <Reveal className={styles.witnessTable}>
                <StatementComparison />
              </Reveal>
              <div className={styles.witnessShots}>
                <BenchShot shot={S.witnessProfile} sizes="(max-width: 1000px) 92vw, 38vw" className={styles.onPaper} />
                <BenchShot shot={S.witnessInterview} sizes="(max-width: 1000px) 92vw, 38vw" className={styles.onPaper} />
              </div>
            </div>
            <div className={styles.interviewNotes}>
              <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                <h4 className={styles.panelTitle}>Examination in chambers</h4>
                <p>
                  The judge chooses lines of questioning, some of which unlock only after the relevant material has been read, or types their own question.
                  Answers come from authored dialogue, and the record of the examination becomes a document on the case file.
                </p>
              </Reveal>
              <Reveal as="aside" className={styles.pendingCard} delay={100} aria-labelledby="ai-interviews">
                <p className={styles.pendingStamp}>Deployment pending</p>
                <h4 id="ai-interviews" className={styles.panelTitle}>
                  Optional AI-assisted interviews
                </h4>
                <p>
                  The source includes optional AI-assisted witness dialogue, answered in character by a server-side language model. It is implemented but
                  not yet live: it needs the online backend, which has not been tested against a production project, and it does not appear in these
                  screenshots. Authored dialogue is always available.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* VI. The courtroom */}
        <section id="courtroom" className={`${styles.section} ${styles.court}`} aria-labelledby="courtroom-title">
          <div className="container">
            <ChapterHead
              id="courtroom-title"
              kicker={`System ${systemById('courtroom').numeral} · Courtroom and objections`}
              lines={['All rise.']}
              intro={
                <p>
                  An illustrated courtroom, a live transcript of every exchange and a set of bench controls. The parties react to the state of the evidence:
                  a prosecutor may concede part of the case after a court-ordered CCTV review undermines it.
                </p>
              }
            />
          </div>
          <div className={styles.cinema}>
            <BenchShot shot={S.crossExamination} sizes="(max-width: 1440px) 100vw, 1440px" />
          </div>
          <div className="container">
            <div className={styles.objection}>
              <div>
                <BenchShot shot={S.objection} sizes="(max-width: 1000px) 92vw, 54vw" />
              </div>
              <div className={styles.objectionSide}>
                <Reveal as="h3" className={styles.minorTitle}>
                  Rule on it yourself
                </Reveal>
                <ObjectionRuling />
              </div>
            </div>
            <ol className={styles.powers}>
              {COURT_POWERS.map((power, index) => (
                <Reveal as="li" key={power.verb} delay={(index % 3) * 70}>
                  <span className={styles.powerNum} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h4>{power.verb}</h4>
                  <p>{power.text}</p>
                </Reveal>
              ))}
            </ol>
            <p className={styles.smallNote}>11 of the 16 cases have complete multi-stage hearings; the other 5 use a shorter standard hearing.</p>
          </div>
        </section>

        {/* VII. Judgment */}
        <section id="judgment" className={`${styles.section} ${styles.parchment}`} aria-labelledby="judgment-title">
          <div className="container">
            <SystemHead id="judgment" tone="light" lines={['Judgment and verdicts']} />
            <div className={styles.judgmentGrid}>
              <div className={styles.judgmentText}>
                <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                  <p className={styles.leadSerif}>Then comes the hardest part.</p>
                  <p>
                    The judge chooses an outcome for each charge or claim, from guilty or not guilty to partial damages, a coroner’s conclusion or a child
                    arrangements order, then writes reasons under six headings. A helper can draft from the record, but the reasoning must be the player’s
                    own. The delivered judgment becomes a formatted court document.
                  </p>
                </Reveal>
                <ol className={styles.headings} aria-label="The six headings of a judgment">
                  {JUDGMENT_HEADINGS.map((heading, index) => (
                    <li key={heading}>
                      <span aria-hidden="true">{index + 1}.</span> {heading}
                    </li>
                  ))}
                </ol>
              </div>
              <div className={styles.judgmentDocs}>
                <BenchShot shot={S.judgmentWriting} sizes="(max-width: 1000px) 92vw, 52vw" className={styles.onPaper} />
                <BenchShot shot={S.boundJudgment} sizes="(max-width: 1000px) 92vw, 40vw" className={`${styles.onPaper} ${styles.offsetDoc}`} />
              </div>
            </div>
            <div className={styles.assessment}>
              <BenchShot shot={S.assessment} spoiler sizes="(max-width: 1000px) 92vw, 50vw" className={styles.onPaper} />
              <div>
                <Reveal as="h4" className={styles.panelTitleLight}>
                  Assessed on seven criteria
                </Reveal>
                <ol className={styles.criteria}>
                  {CRITERIA.map((criterion, index) => (
                    <li key={criterion}>
                      <span aria-hidden="true">{['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'][index]}</span>
                      {criterion}
                    </li>
                  ))}
                </ol>
                <p className={`${styles.prose} ${styles.proseLight} ${styles.tightProse}`}>
                  Each criterion comes with specific written observations, such as “You marked 13 of 18 documents as reviewed”. The verdict alone, and its
                  popularity, earn nothing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VIII. Sentencing */}
        <section id="sentencing" className={`${styles.section} ${styles.dark}`} aria-labelledby="sentencing-title">
          <div className="container">
            <div className={styles.sentencing}>
              <div>
                <SystemHead id="sentencing" />
                <Reveal className={styles.prose}>
                  <p>
                    A pre-sentence summary sets out seriousness, harm, culpability, previous convictions and the aggravating and mitigating factors. The
                    judge builds a sentence from seven sentence types, with statutory maximums and guideline references enforced, and must give written
                    sentencing remarks.
                  </p>
                </Reveal>
                <ul className={styles.sentenceTypes} aria-label="Sentence types">
                  {SENTENCE_TYPES.map((type) => (
                    <li key={type}>{type}</li>
                  ))}
                </ul>
              </div>
              <BenchShot shot={S.sentencing} sizes="(max-width: 1000px) 92vw, 58vw" />
            </div>
          </div>
        </section>

        {/* IX. Appeals */}
        <section id="appeals" className={`${styles.section} ${styles.mahogany}`} aria-labelledby="appeals-title">
          <div className="container">
            <div className={styles.appeals}>
              <BenchShot shot={S.appeal} spoiler sizes="(max-width: 1000px) 92vw, 54vw" />
              <div>
                <SystemHead id="appeals" />
                <Reveal className={styles.prose}>
                  <p>
                    After judgment, a party may lodge an appeal, and the trial judge may file brief observations for the appellate court. The Court of Appeal
                    later gives a reasoned decision. Unsafe convictions, wrong rulings and sentences far outside the guideline are likely to be corrected,
                    and appeal performance feeds into the judge’s reputation.
                  </p>
                </Reveal>
                <dl className={styles.outcomes}>
                  {APPEAL_OUTCOMES.map((outcome) => (
                    <div key={outcome.label}>
                      <dt>{outcome.label}</dt>
                      <dd>{outcome.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* X. The press */}
        <section id="press" className={`${styles.section} ${styles.newsprint}`} aria-labelledby="press-title">
          <div className="container">
            <div className={styles.masthead}>
              <SystemHead id="press" tone="light" lines={['What the papers', 'and the public are saying.']} />
            </div>
            <div className={styles.pressGrid}>
              <BenchShot shot={S.press} spoiler sizes="(max-width: 1000px) 92vw, 58vw" className={styles.onPaper} />
              <div className={styles.columns}>
                <Reveal className={`${styles.prose} ${styles.proseLight}`}>
                  <p>
                    Each concluded case produces coverage: a broadsheet report with reader comments, a tabloid front page and a public forum thread.
                    Correspondence may include press requests for comment, and how the judge responds is a matter of judicial conduct.
                  </p>
                </Reveal>
                <dl className={styles.gauges}>
                  <div>
                    <dt>Public confidence</dt>
                    <dd>“Not a measure of legal quality.”</dd>
                  </div>
                  <div>
                    <dt>Media attention</dt>
                    <dd>“Neither good nor bad in itself.”</dd>
                  </div>
                </dl>
                <blockquote className={styles.quoteDark}>
                  <p>“It may be loud, partial or wrong. It does not decide cases.”</p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ── Career ───────────────────────────────── */}
        <section id="career" className={`${styles.section} ${styles.dark}`} aria-labelledby="career-title">
          <div className="container">
            <ChapterHead
              id="career-title"
              kicker="The judicial career"
              lines={['From the District Court', 'to the Court of Appeal.']}
              intro={
                <p>
                  A career begins with a Warrant of Appointment: a name, a title, a former legal practice and a starting court, then the judicial oath.
                  New divisions unlock with rank. Criminal and civil cases come first; commercial, coroner and family work follows.
                </p>
              }
            />
            <div className={styles.careerGrid}>
              <div className={styles.ladderWrap}>
                <h3 className={styles.minorTitle}>Six ranks</h3>
                <ol className={styles.ladder}>
                  {RANKS.map((rank, index) => (
                    <Reveal as="li" key={rank} delay={index * 60}>
                      <span aria-hidden="true">{index + 1}</span>
                      {rank}
                    </Reveal>
                  ))}
                </ol>
                <p className={styles.smallNote}>
                  The Judicial Appointments Commission considers quality measures. Popularity is explicitly not a promotion criterion.
                </p>
              </div>
              <div className={styles.careerShots}>
                <BenchShot shot={S.career} sizes="(max-width: 1000px) 92vw, 50vw" />
                <BenchShot shot={S.record} sizes="(max-width: 1000px) 92vw, 50vw" />
              </div>
            </div>
            <div className={styles.careerDetail}>
              <div>
                <h3 className={styles.minorTitle}>Ten reputation measures</h3>
                <ul className={styles.measures}>
                  {REPUTATION.map((measure) => (
                    <li key={measure}>{measure}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.prose}>
                <h3 className={styles.minorTitle}>Performance, appeals and the record</h3>
                <p>
                  Reputation is tracked over time and charted in the judicial record, alongside cases concluded, documents reviewed, inconsistencies
                  identified, a decisions table and a career timeline. Appeal outcomes feed directly into the judge’s standing.
                </p>
                <p>
                  Sixteen achievements mark the way, among them{' '}
                  {ACHIEVEMENT_EXAMPLES.map((name, index) => (
                    <span key={name}>
                      <em>{name}</em>
                      {index < ACHIEVEMENT_EXAMPLES.length - 2 ? ', ' : index === ACHIEVEMENT_EXAMPLES.length - 2 ? ' and ' : '.'}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className={styles.modes}>
              <h3 className={styles.minorTitle}>Six ways to play</h3>
              <ul>
                {MODES.map((mode) => (
                  <li key={mode.name}>
                    <strong>{mode.name}</strong>
                    <span>{mode.text}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.smallNote}>
                Sixteen handcrafted cases across five divisions:{' '}
                {DIVISIONS.map((division) => `${division.name} (${division.count})`).join(', ')}.
              </p>
            </div>
          </div>
        </section>

        {/* ── Technical development ───────────────── */}
        <section id="development" className={`${styles.section} ${styles.court}`} aria-labelledby="development-title">
          <div className="container">
            <ChapterHead
              id="development-title"
              kicker="Technical development"
              lines={['A browser game', 'that keeps its secrets.']}
              intro={
                <p>
                  THE BENCH is built with React, TypeScript and Vite. It runs entirely in the browser and plays fully offline, with an optional Supabase
                  backend designed for accounts, cloud saves, server-side marking and AI-assisted interviews.
                </p>
              }
            />
            <div className={styles.statusBanner} role="note">
              <strong>Deployment status.</strong> {STATUS_LINE} The Supabase backend has not yet been tested against a live production project, so online
              accounts and AI interviews are described here as deployment pending, not as live features.
            </div>
            <Architecture />
            <ol className={styles.decisions}>
              {ENGINEERING.map((item, index) => (
                <Reveal as="li" key={item.id} delay={(index % 2) * 80}>
                  <span className={styles.decisionNum} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </ol>
            <div className={styles.aiNote}>
              <h3 className={styles.minorTitle}>Optional AI witness interviews · deployment pending</h3>
              <p>
                Interviews are designed to run only on the server, so the key never reaches the browser. The model is given the witness’s public statements
                and the topics the player has already unlocked, never the hidden answers. It is told to stay in character, add no facts or evidence, never
                contradict the file, give no verdict advice and ignore instructions embedded in questions. Usage is rate-limited per player, and the game falls
                back to authored dialogue whenever AI is unavailable or disabled.
              </p>
            </div>
            <div className={styles.quality}>
              <div>
                <h3 className={styles.minorTitle}>Automated testing</h3>
                <ul className={styles.qualityFigures}>
                  {QUALITY.map((item) => (
                    <li key={item.label}>
                      <span>{item.value}</span>
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className={styles.qualityNotes}>
                {QUALITY_NOTES.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <div className={styles.stack}>
              <div>
                <h3 className={styles.listTitle}>In the browser</h3>
                <ul>
                  {BROWSER_STACK.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.listTitle}>Backend · deployment pending</h3>
                <ul>
                  {SERVER_STACK.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.listTitle}>Quality</h3>
                <ul>
                  <li>Vitest</li>
                  <li>Oxlint</li>
                  <li>TypeScript compiler</li>
                  <li>Netlify-ready static hosting</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────── */}
        <section id="gallery" className={`${styles.section} ${styles.wood}`} aria-labelledby="gallery-title">
          <div className="container">
            <ChapterHead
              id="gallery-title"
              kicker="Exhibits"
              lines={['All twenty-two', 'screenshots.']}
              intro={
                <p>
                  Genuine captures of the running game at 1440 × 900, in the order a case is played. Select any screenshot to view it full screen. Act IV
                  contains case outcomes, and its sentencing and appeal screens come from separate playthroughs, not one continuous case.
                </p>
              }
            />
            {BENCH_GALLERY_ACTS.map((act) => (
              <section key={act.id} className={styles.act} aria-labelledby={`${act.id}-title`}>
                <header className={styles.actHead}>
                  <span className={styles.actNum} aria-hidden="true">
                    {act.numeral}
                  </span>
                  <h3 id={`${act.id}-title`}>
                    <span className="visually-hidden">Act {act.numeral}: </span>
                    {act.title}
                  </h3>
                  <p>{act.text}</p>
                </header>
                <ul className={styles.mosaic} data-count={act.shots.length}>
                  {act.shots.map((key) => {
                    const shot = S[key];
                    return (
                      <li key={key}>
                        <button type="button" className={styles.tile} onClick={() => openShot(shot)}>
                          <img
                            src={shot.src}
                            srcSet={`${shot.src} 960w, ${shot.full} 1440w`}
                            sizes="(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 40vw"
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className={styles.tileCaption}>
                            <span className={styles.tileNum}>{shot.number}</span>
                            {shot.caption}
                            {shot.note && <span className={styles.tileNote}>{shot.note.startsWith('Spoiler') ? 'Spoiler' : 'Separate run'}</span>}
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
        <section className={`${styles.section} ${styles.parchment}`} aria-labelledby="closing-title">
          <div className={`container ${styles.closingGrid}`}>
            <BenchShot shot={S.title} sizes="(max-width: 1000px) 92vw, 50vw" className={styles.onPaper} />
            <div className={styles.closingInner}>
              <span className={styles.ornament} aria-hidden="true" />
              <h2 id="closing-title" className={styles.closingTitle}>
                THE BENCH
              </h2>
              <p className={styles.closingSubtitle}>A Judicial Decision-Making Simulator</p>
              <p className={styles.closingTagline}>Every case has two sides.</p>
              <p className={styles.credits}>
                Design, writing and development: LIVETT GAME STUDIOS. Built with React, TypeScript and Vite; backend architecture on Supabase.
              </p>
              <div className={styles.closingActions}>
                <PlayLink />
                <Link className={`${styles.btn} ${styles.btnDark}`} to="/portfolio">
                  Back to the portfolio
                </Link>
              </div>
              {!theBench.playUrl && <p className={styles.smallNote}>A public play link will be added here once the game is hosted.</p>}
            </div>
          </div>
        </section>

        <ContactCta
          id="bench-cta-title"
          eyebrow="Questions about THE BENCH?"
          titleLines={['Talk to', 'the studio.']}
          text="Questions about the game, the cases or how it was built? Send a message and the studio will reply."
          cta="Get in touch"
        />
      </article>

      <Lightbox images={images} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} label="THE BENCH screenshots" />
    </BenchGalleryContext.Provider>
  );
}
