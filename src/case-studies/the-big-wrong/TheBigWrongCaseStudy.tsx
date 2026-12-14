import { useCallback, useState, type CSSProperties, type ReactNode } from 'react';
import { MaskedLines, Reveal } from '../../components/animations/Reveal';
import { Button } from '../../components/buttons/Button';
import { Lightbox } from '../../components/gallery/Lightbox';
import { TBW_GALLERY, TBW_SHOTS, theBigWrong, type GalleryShot } from '../../data/games/the-big-wrong';
import { ContactCta } from '../../sections/shared/ContactCta';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import {
  BUGS_FIXED,
  BUILD_NUMBERS,
  CHALLENGES,
  ENGINE_STATES,
  GRAHAM_TRAITS,
  HARD_QUESTIONS,
  HEADLINE_FACTS,
  HOST_SETTINGS,
  MATCH_FLOW,
  MATCH_LENGTHS,
  NEXT_MILESTONES,
  NPCS,
  PILLARS,
  PROJECT_DETAILS,
  QUALITY_SUMMARY,
  SCORING_RULES,
  SPECIAL_ROUNDS,
  TECH_STACK,
  VERIFICATION,
} from './content';
import { CountUp } from './CountUp';
import { GalleryContext, ShotButton } from './GalleryContext';
import { GeoScoring } from './GeoScoring';
import { GrahamStage } from './GrahamStage';
import { Hero } from './Hero';
import { ModeShowcase } from './ModeShowcase';
import { SectionNav } from './SectionNav';
import styles from './CaseStudy.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

function SectionHead({ index, eyebrow, lines, intro, tone = 'dark', id }: { index: string; eyebrow: string; lines: ReactNode[]; intro?: ReactNode; tone?: 'dark' | 'light'; id: string }) {
  return (
    <header className={`${styles.head} ${tone === 'light' ? styles.headLight : ''}`}>
      <Reveal as="p" className={`eyebrow ${styles.headEyebrow}`}>
        <span className="mono-num">{index}</span> {eyebrow}
      </Reveal>
      <Reveal as="h2" id={id} lines className={styles.headTitle}>
        <MaskedLines lines={lines} />
      </Reveal>
      {intro && (
        <Reveal className={styles.headIntro} delay={120}>
          {intro}
        </Reveal>
      )}
    </header>
  );
}

/**
 * THE BIG WRONG: a featured case study for LIVETT GAME STUDIOS.
 * Every fact comes from the project's portfolio package (see content.ts).
 */
export default function TheBigWrongCaseStudy() {
  const [viewer, setViewer] = useState<number | null>(null);
  const openShot = useCallback((shot: GalleryShot) => {
    const index = TBW_GALLERY.findIndex((item) => item.full === shot.full);
    setViewer(index === -1 ? 0 : index);
  }, []);

  const screens = TBW_GALLERY.filter((shot) => shot.group === 'screens');
  const extras = TBW_GALLERY.filter((shot) => shot.group === 'extras');

  return (
    <GalleryContext.Provider value={openShot}>
      <article className={`tbw-root ${styles.page}`}>
        <Hero />
        <SectionNav />

        {/* ── Key facts ─────────────────────────────── */}
        <section className={styles.facts} aria-label="Key facts">
          <ul className={`container ${styles.factList}`}>
            {HEADLINE_FACTS.map((fact, index) => (
              <Reveal as="li" key={fact.label} className={styles.fact} delay={index * 70}>
                <span className={styles.factValue}>
                  <CountUp value={fact.value} />
                </span>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={styles.factDetail}>{fact.detail}</span>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* ── Overview ──────────────────────────────── */}
        <section id="overview" className={`section surface-mist on-light ${styles.anchor}`} aria-labelledby="overview-title">
          <div className="container">
            <SectionHead
              id="overview-title"
              index="01"
              eyebrow="Overview"
              tone="light"
              lines={['Not a quiz app', 'with a timer', <span key="b" className="gradient-text gradient-text--light">bolted on.</span>]}
            />
            <div className={styles.overviewGrid}>
              <Reveal className={`stack prose-light ${styles.overviewText}`}>
                <p className={styles.lead}>
                  THE BIG WRONG is an original multiplayer game show that runs in a web browser. Up to six contestants, human players and computer-controlled
                  rivals together, compete across a hosted match of geography challenges, music and clue rounds, a million-pound money ladder, fact-or-fiction
                  calls, estimation duels and rapid-fire general knowledge.
                </p>
                <p>
                  Each match is a produced show. Players vote on the category for the next round. Round types change from one round to the next, and special
                  rounds break the rules partway through. A sardonic host called Graham comments on every lucky guess and humiliating miss. It ends on a podium,
                  confetti and a set of awards nobody wants to win.
                </p>
                <p>
                  The aim was to capture what makes a good TV game show work: a host with something to say, rules that change halfway through, the moment of
                  dread before a reveal, and a scoreboard that can turn on one question. All of it had to run in a browser tab with nothing to install.
                </p>
              </Reveal>
              <Reveal as="aside" variant="scale" className={styles.details} aria-label="Project details" delay={120}>
                <p className={styles.detailsTitle}>Project file</p>
                <dl>
                  {PROJECT_DETAILS.map((item) => (
                    <div key={item.term}>
                      <dt>{item.term}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className={styles.tags} aria-label="Technology">
                  {theBigWrong.techTags?.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className={styles.questions}>
              <Reveal as="h3" className={styles.subTitle}>
                Most trivia games test whether you know the answer. THE BIG WRONG asks harder questions.
              </Reveal>
              <ol className={styles.questionList}>
                {HARD_QUESTIONS.map((q, index) => (
                  <Reveal as="li" key={q.kicker} className={styles.question} delay={index * 90}>
                    <span className={styles.questionNum} aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    <strong>{q.kicker}</strong>
                    <p>{q.text}</p>
                  </Reveal>
                ))}
              </ol>
              <Reveal as="p" className={styles.pullquote}>
                Being confidently, spectacularly wrong is part of the entertainment. A big miss is as memorable as a big win.
              </Reveal>
            </div>

            <ul className={styles.pillars} aria-label="What wins a match">
              {PILLARS.map((pillar, index) => (
                <Reveal as="li" key={pillar.title} className={styles.pillar} delay={index * 70}>
                  <span className={styles.pillarIndex} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Match flow ────────────────────────────── */}
        <section className={`section surface-light on-light ${styles.flowSection}`} aria-labelledby="flow-title">
          <div className="container">
            <SectionHead
              id="flow-title"
              index="02"
              eyebrow="The experience"
              tone="light"
              lines={['A whole show,', <span key="t" className="gradient-text gradient-text--light">every match.</span>]}
              intro={<p className="prose-light">A Standard match is ten rounds, and it always follows the shape of a television game show.</p>}
            />
            <ol className={styles.flow}>
              {MATCH_FLOW.map((step, index) => (
                <Reveal as="li" key={step.title} className={styles.flowStep} delay={index * 80}>
                  <span className={styles.flowNum} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </ol>
            <div className={styles.flowShots}>
              <Reveal>
                <ShotButton shot={TBW_SHOTS.showdown} sizes="(max-width: 900px) 92vw, 45vw" />
                <p className={styles.shotCaption}>{TBW_SHOTS.showdown.caption}</p>
              </Reveal>
              <Reveal delay={120}>
                <ShotButton shot={TBW_SHOTS.results} sizes="(max-width: 900px) 92vw, 45vw" />
                <p className={styles.shotCaption}>{TBW_SHOTS.results.caption}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Game modes ────────────────────────────── */}
        <section id="modes" className={`section ${styles.dark} ${styles.anchor} grain`} aria-labelledby="modes-title">
          <div className={styles.modesGlow} aria-hidden="true" />
          <div className="container">
            <SectionHead
              id="modes-title"
              index="03"
              eyebrow="Game modes"
              lines={['Six ways to be', <span key="w" className={styles.wrongWord}>wrong.</span>]}
              intro={<p>Main rounds rotate through six modes. Pick one to see it in play, then open any screenshot full screen.</p>}
            />
            <Reveal>
              <ModeShowcase />
            </Reveal>
          </div>
        </section>

        {/* ── Special rounds ────────────────────────── */}
        <section className={`section ${styles.darker} grain`} aria-labelledby="specials-title">
          <div className="container">
            <SectionHead
              id="specials-title"
              index="04"
              eyebrow="Special rounds"
              lines={['Then the rules', <span key="b" className="gradient-text gradient-text--warm">break.</span>]}
              intro={
                <p>
                  Eight special rounds are inserted at random positions, never first and never two in a row. The Comeback appears in Standard and Marathon
                  matches, and every match ends with the Final Showdown.
                </p>
              }
            />
            <ul className={styles.specials}>
              {SPECIAL_ROUNDS.map((round, index) => (
                <Reveal as="li" key={round.name} className={styles.special} delay={(index % 4) * 80}>
                  <span className={styles.specialTag} aria-hidden="true">
                    {round.tag}
                  </span>
                  <h3>{round.name}</h3>
                  <p>{round.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.finale}>
              <div>
                <p className={styles.finaleKicker}>Every match ends here</p>
                <h3 className={styles.finaleTitle}>The Final Showdown</h3>
                <p>Double points on every question, ending in one last wager.</p>
              </div>
              <span className={styles.finaleMult} aria-hidden="true">
                ×2
              </span>
            </Reveal>
            <div className={styles.trio}>
              {[TBW_SHOTS.special, TBW_SHOTS.hotSeatPrediction, TBW_SHOTS.wager].map((shot, index) => (
                <Reveal key={shot.full} delay={index * 100}>
                  <ShotButton shot={shot} sizes="(max-width: 900px) 92vw, 30vw" />
                  <p className={styles.shotCaption}>{shot.caption}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Multiplayer ───────────────────────────── */}
        <section id="multiplayer" className={`section ${styles.dark} ${styles.anchor} grain`} aria-labelledby="multiplayer-title">
          <div className="container">
            <SectionHead
              id="multiplayer-title"
              index="05"
              eyebrow="Multiplayer"
              lines={['Six players.', <span key="o" className="gradient-text">One shared moment.</span>]}
              intro={
                <p>
                  Multiplayer was the core engineering problem. Six players have to share one moment, with the same question, countdown and reveal, and nobody
                  can be allowed to inflate their score.
                </p>
              }
            />
            <div className={styles.splitMedia}>
              <Reveal>
                <ShotButton shot={TBW_SHOTS.lobby} sizes="(max-width: 900px) 92vw, 55vw" />
                <p className={styles.shotCaption}>{TBW_SHOTS.lobby.caption}</p>
              </Reveal>
              <Reveal className={`stack ${styles.splitText}`} delay={120}>
                <h3 className={styles.subTitleDark}>Rooms built for real groups</h3>
                <p>
                  Players join a room with a four-letter code or an invite link, ready up and fill any empty seats with NPCs. The host controls the match
                  settings and starts the show.
                </p>
                <h3 className={styles.subTitleDark}>Built to survive a disconnect</h3>
                <p>
                  Players who reload or drop out rejoin their seat with their score intact. If the host disappears for seven seconds, the earliest-joined
                  player still online takes over. The database arbitrates the claim, the new host loads the latest snapshot, shifts the deadlines onto its own
                  clock, and the show continues mid-question.
                </p>
              </Reveal>
            </div>
            <Reveal className={styles.diagramWrap}>
              <ArchitectureDiagram />
            </Reveal>
            <Reveal className={styles.honest} role="note">
              <span className={styles.honestIcon} aria-hidden="true">
                !
              </span>
              <p>
                <strong>Status, stated plainly.</strong> Single-player and same-device multiplayer are fully tested. Online cross-device multiplayer through
                Supabase is implemented, and its database layer is tested against real Postgres, but it hasn’t yet been verified against a live Supabase
                project. The multiplayer shown here runs between browser tabs on one machine.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Characters ────────────────────────────── */}
        <section id="characters" className={`section surface-mist on-light ${styles.anchor}`} aria-labelledby="characters-title">
          <div className="container">
            <SectionHead
              id="characters-title"
              index="06"
              eyebrow="NPC characters"
              tone="light"
              lines={['Rivals with', <span key="p" className="gradient-text gradient-text--light">real personalities.</span>]}
              intro={
                <p className="prose-light">
                  The NPCs are designed as characters first. Each has a tagline, a short biography, an illustrated avatar and lines for winning, losing and
                  taunting, and a behavioural profile that shapes how they play. Each can be set to Easy, Normal, Hard or Expert.
                </p>
              }
            />
            <ul className={styles.npcs}>
              {NPCS.map((npc, index) => (
                <Reveal as="li" key={npc.name} className={styles.npc} delay={(index % 3) * 90} style={{ '--hue': npc.hue } as CSSProperties}>
                  <span className={styles.npcBadge} aria-hidden="true">
                    {npc.name
                      .split(' ')
                      .map((word) => word[0])
                      .join('')}
                  </span>
                  <h3>{npc.name}</h3>
                  <p className={styles.npcQuote}>“{npc.quote}”</p>
                  <p className={styles.npcPlay}>{npc.play}</p>
                </Reveal>
              ))}
            </ul>
            <div className={styles.fairness}>
              <Reveal>
                <ShotButton shot={TBW_SHOTS.npcs} sizes="(max-width: 900px) 92vw, 50vw" />
                <p className={`${styles.shotCaption} ${styles.shotCaptionLight}`}>{TBW_SHOTS.npcs.caption}</p>
              </Reveal>
              <Reveal className={styles.fairCard} delay={120}>
                <p className={styles.fairKicker}>Fair play</p>
                <h3 className={styles.fairTitle}>NPCs never see the answer key.</h3>
                <p>
                  For each question they roll whether they <em>know</em> the answer, based on their profile, the category and the difficulty. If they don’t know
                  it, they genuinely guess, sometimes falling for trap answers like a human would.
                </p>
                <p className={styles.fairStat}>
                  <span className={styles.fairNum}>
                    <CountUp value={8000} />
                  </span>
                  simulated guesses in an automated test confirm an NPC that doesn’t know the answer picks the right option only at chance rate: about 25% of
                  four options.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Graham ────────────────────────────────── */}
        <section id="graham" className={`section ${styles.stageSection} ${styles.anchor} grain`} aria-labelledby="graham-title">
          <div className="container">
            <SectionHead
              id="graham-title"
              index="07"
              eyebrow="The host"
              lines={['Meet Graham.', <span key="h" className={styles.goldText}>He has opinions.</span>]}
              intro={<p>Graham is the show’s voice: a sardonic host, slightly too pleased with himself, who comments on every lucky guess and humiliating miss.</p>}
            />
            <Reveal>
              <GrahamStage />
            </Reveal>
            <p className={styles.grahamSource}>Every line above is quoted from a real screenshot of the game.</p>
            <ul className={styles.traits}>
              {GRAHAM_TRAITS.map((trait, index) => (
                <Reveal as="li" key={trait.title} className={styles.trait} delay={index * 90}>
                  <h3>{trait.title}</h3>
                  <p>{trait.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Mechanics ─────────────────────────────── */}
        <section id="mechanics" className={`section surface-light on-light ${styles.anchor}`} aria-labelledby="mechanics-title">
          <div className="container">
            <SectionHead
              id="mechanics-title"
              index="08"
              eyebrow="Gameplay mechanics"
              tone="light"
              lines={['Every point', <span key="e" className="gradient-text gradient-text--light">is earned.</span>]}
              intro={
                <p className="prose-light">
                  Each question builds the tension with a countdown, answer badges appearing as players lock in, then a reveal showing who chose what, how many
                  points each player earned and an explanation of the answer.
                </p>
              }
            />
            <div className={styles.mechGrid}>
              <div>
                <ul className={styles.rules}>
                  {SCORING_RULES.map((rule, index) => (
                    <Reveal as="li" key={rule.value} className={styles.rule} delay={(index % 2) * 80}>
                      <strong>{rule.value}</strong>
                      <span>{rule.label}</span>
                    </Reveal>
                  ))}
                </ul>
                <Reveal className={styles.lengths}>
                  <h3 className={styles.miniTitle}>Match lengths</h3>
                  <ul>
                    {MATCH_LENGTHS.map((length) => (
                      <li key={length.name} data-main={length.detail ? '' : undefined}>
                        <span className={styles.lengthName}>{length.name}</span>
                        <span className={styles.lengthRounds}>
                          {length.rounds} <small>rounds</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                  {MATCH_LENGTHS.filter((length) => length.detail).map((length) => (
                    <p key={length.name} className={styles.lengthDetail}>
                      <strong>{length.name}:</strong> {length.detail?.charAt(0).toLowerCase()}
                      {length.detail?.slice(1)}.
                    </p>
                  ))}
                </Reveal>
                <Reveal className={styles.settings}>
                  <h3 className={styles.miniTitle}>The host can tune</h3>
                  <ul>
                    {HOST_SETTINGS.map((setting) => (
                      <li key={setting}>{setting}</li>
                    ))}
                  </ul>
                </Reveal>
              </div>
              <Reveal variant="scale" delay={120}>
                <GeoScoring />
              </Reveal>
            </div>
            <div className={styles.mechShots}>
              {[TBW_SHOTS.leaderboard, TBW_SHOTS.geoRevealVenice].map((shot, index) => (
                <Reveal key={shot.full} delay={index * 100}>
                  <ShotButton shot={shot} sizes="(max-width: 900px) 92vw, 45vw" />
                  <p className={`${styles.shotCaption} ${styles.shotCaptionLight}`}>{shot.caption}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className={styles.variety}>
              <h3 className={styles.miniTitle}>Never the same show twice</h3>
              <p className="prose-light">
                Round order comes from a seeded plan, with main modes shuffled so none repeats back to back. Questions are drawn without repeats, down to the
                underlying fact, and difficulty rises gently as the match progresses. Before each main round, the Category Showdown puts two categories suited
                to the round type to a vote.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Technology ────────────────────────────── */}
        <section id="technology" className={`section ${styles.dark} ${styles.anchor} grain`} aria-labelledby="technology-title">
          <div className="container">
            <SectionHead
              id="technology-title"
              index="09"
              eyebrow="Technical development"
              lines={['Designed, built', <span key="t" className="gradient-text">and tested as a product.</span>]}
              intro={
                <p>
                  A deterministic game engine, a multiplayer layer with reconnection and host takeover, a 3,214-question content bank with its own validation
                  tooling, and a synthesised soundtrack.
                </p>
              }
            />

            <Reveal className={styles.engine}>
              <p className={styles.engineLabel}>The engine is a state machine</p>
              <ol className={styles.engineTrack} style={{ '--steps': ENGINE_STATES.length } as CSSProperties}>
                {ENGINE_STATES.map((state, index) => (
                  <li key={state} style={{ '--i': index } as CSSProperties} data-optional={state === 'Wager' || undefined}>
                    {state}
                  </li>
                ))}
              </ol>
              <p className={styles.engineNote}>
                No React and no networking: a pure state machine driven by a seeded random number generator whose state is saved with each snapshot, so a whole
                match can be saved and resumed exactly. The wager step appears only in rounds that use it.
              </p>
            </Reveal>

            <div className={styles.techGrid}>
              <Reveal as="dl" className={styles.stack}>
                {TECH_STACK.map((item) => (
                  <div key={item.layer}>
                    <dt>{item.layer}</dt>
                    <dd>{item.tech}</dd>
                  </div>
                ))}
              </Reveal>
              <ul className={styles.numbers}>
                {BUILD_NUMBERS.map((item, index) => (
                  <Reveal as="li" key={item.label} delay={(index % 3) * 70}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </Reveal>
                ))}
              </ul>
            </div>

            <div className={styles.challenges}>
              <Reveal as="h3" className={styles.subTitleDark}>
                Behind the build: nine engineering problems
              </Reveal>
              {CHALLENGES.map((challenge, index) => (
                <Reveal key={challenge.title} delay={(index % 3) * 50}>
                  <details className={styles.challenge}>
                    <summary>
                      <span className={styles.challengeNum} aria-hidden="true">
                        {pad(index + 1)}
                      </span>
                      <span className={styles.challengeTitle}>{challenge.title}</span>
                      <span className={styles.challengeIcon} aria-hidden="true" />
                    </summary>
                    <div className={styles.challengeBody}>
                      <p>
                        <strong>Problem.</strong> {challenge.problem}
                      </p>
                      <p>
                        <strong>Approach.</strong> {challenge.approach}
                      </p>
                      {challenge.code && (
                        <pre className={styles.code}>
                          <code>{challenge.code}</code>
                        </pre>
                      )}
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>

            <div className={styles.quality}>
              <Reveal as="h3" className={styles.subTitleDark}>
                Testing and quality
              </Reveal>
              <ul className={styles.qualityGrid}>
                {QUALITY_SUMMARY.map((item, index) => (
                  <Reveal as="li" key={item.label} className={styles.qualityCard} delay={index * 80}>
                    <strong>{item.value}</strong>
                    <span className={styles.qualityLabel}>{item.label}</span>
                    <span className={styles.qualityDetail}>{item.detail}</span>
                  </Reveal>
                ))}
              </ul>
              <p className={styles.qualityDate}>Final full pass: 14 December 2026.</p>

              <div className={styles.qualitySplit}>
                <Reveal className={styles.verification}>
                  <h4 className={styles.miniTitleDark}>What has been verified</h4>
                  <ul>
                    {VERIFICATION.map((row) => (
                      <li key={row.area} data-status={row.status}>
                        <span className={styles.verifyIcon} aria-hidden="true">
                          {row.status === 'tested' ? '✓' : '!'}
                        </span>
                        <span>
                          <strong>{row.area}</strong>
                          <span className={styles.verifyNote}>
                            <span className="visually-hidden">{row.status === 'tested' ? 'Verified: ' : 'Not yet verified: '}</span>
                            {row.note}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className={styles.bugs} delay={120}>
                  <h4 className={styles.miniTitleDark}>Bugs found by testing, and fixed</h4>
                  <ul>
                    {BUGS_FIXED.map((bug) => (
                      <li key={bug.title}>
                        <strong>{bug.title}</strong>
                        <span>{bug.text}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery ───────────────────────────────── */}
        <section id="gallery" className={`section ${styles.darker} ${styles.anchor} grain`} aria-labelledby="gallery-title">
          <div className="container">
            <SectionHead
              id="gallery-title"
              index="10"
              eyebrow="Gallery"
              lines={['Straight from', <span key="s" className={styles.goldText}>the show.</span>]}
              intro={<p>Every image is a real capture of the running production build at 1920×1080. Select any screenshot to view it full screen.</p>}
            />
            <ul className={styles.gallery}>
              {screens.map((shot, index) => (
                <Reveal as="li" key={shot.full} className={styles.galleryItem} delay={(index % 3) * 70} data-wide={index === 0 || index === 12 || undefined}>
                  <ShotButton shot={shot} sizes={index === 0 || index === 12 ? '(max-width: 700px) 92vw, 64vw' : '(max-width: 700px) 92vw, 32vw'} />
                  <p className={styles.galleryCaption}>
                    <span className="mono-num">{pad(index + 1)}</span> {shot.caption}
                  </p>
                </Reveal>
              ))}
            </ul>

            <Reveal as="h3" className={`${styles.subTitleDark} ${styles.extrasTitle}`}>
              Extended cut: reveals, wagers and the full results page
            </Reveal>
            <ul className={styles.extras}>
              {extras.map((shot, index) => (
                <Reveal as="li" key={shot.full} delay={(index % 4) * 60}>
                  <ShotButton shot={shot} large={false} />
                  <p className={styles.galleryCaption}>{shot.caption}</p>
                </Reveal>
              ))}
            </ul>
            <p className={styles.galleryNote}>
              Human players in these captures were driven by a capture script that answered at random, which is why Alex finishes near the bottom. This is real
              gameplay, not staged scores. Names are placeholders or in-game NPCs. Map imagery © Esri and contributors.
            </p>
          </div>
        </section>

        {/* ── Outcome & credits ─────────────────────── */}
        <section className={`section surface-light on-light ${styles.outcome}`} aria-labelledby="outcome-title">
          <div className={`container ${styles.outcomeGrid}`}>
            <div>
              <Reveal as="p" className={`eyebrow ${styles.headEyebrow}`}>
                <span className="mono-num">11</span> Outcome
              </Reveal>
              <Reveal as="h2" id="outcome-title" lines className={styles.headTitle}>
                <MaskedLines lines={['A complete game show', <span key="b" className="gradient-text gradient-text--light">for the browser.</span>]} />
              </Reveal>
              <Reveal className={`stack prose-light ${styles.outcomeText}`} delay={120}>
                <p>
                  THE BIG WRONG is feature-complete and playable in single-player against NPCs and in multi-tab local multiplayer, with an extensive automated
                  test suite. It is not yet publicly deployed, so there is no live link to play yet.
                </p>
              </Reveal>
              <Reveal className={styles.actions} delay={200}>
                <Button to="/portfolio" variant="secondary" tone="light" size="lg">
                  Back to portfolio
                </Button>
                <Button to="#top" variant="text" tone="light">
                  Back to the top
                </Button>
              </Reveal>
            </div>
            <Reveal className={styles.next} variant="scale" delay={120}>
              <p className={styles.miniTitle}>Next milestones</p>
              <ol>
                {NEXT_MILESTONES.map((milestone, index) => (
                  <li key={milestone}>
                    <span className="mono-num" aria-hidden="true">
                      {pad(index + 1)}
                    </span>
                    {milestone}
                  </li>
                ))}
              </ol>
              <p className={styles.credits}>
                THE BIG WRONG is an original game by LIVETT GAME STUDIOS. Map imagery and basemap tiles © Esri and contributors; offline map data from Natural
                Earth (public domain). All music and sound is synthesised in the browser; the tune round uses public-domain melodies only.
              </p>
            </Reveal>
          </div>
        </section>

        <ContactCta
          id="tbw-cta"
          eyebrow="Talk to the studio"
          titleLines={['Questions about', <span key="t" className="gradient-text">THE BIG WRONG?</span>]}
          text="Press, collaboration or anything else about the game or the studio: we’d be glad to hear from you."
          cta="Get in touch"
        />
      </article>

      <Lightbox images={TBW_GALLERY} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} label="THE BIG WRONG screenshots" />
    </GalleryContext.Provider>
  );
}
