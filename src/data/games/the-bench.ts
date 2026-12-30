import type { Game, GameImage } from '../../types/game';

/**
 * THE BENCH: media and portfolio entry.
 * Source of truth: the THE BENCH portfolio pack (December 2026).
 * Every screenshot is a genuine 1440×900 capture of the running browser game
 * (offline Local Mode). Images are optimised by scripts/build-bench-assets.mjs.
 *
 * Logo note: the supplied logo artwork reads "THE JUDGE", which is not the
 * game's title (the in-game emblem also carries part of that lettering). The
 * site always names the game THE BENCH in text and shows the artwork only
 * inside the genuine title-screen capture, directly above the correct title.
 */

const BASE = '/games/the-bench';

export interface BenchShot extends GameImage {
  /** 1440px version for full-screen viewing. */
  full: string;
  /** Short caption for overlays and the lightbox. */
  caption: string;
  /** Screenshot number in the pack, e.g. "10". */
  number: string;
  /** Viewer advisory: spoilers, or separate playthroughs. */
  note?: string;
}

const shot = (file: string, caption: string, alt: string, note?: string): BenchShot => ({
  src: `${BASE}/shots/${file}-960.webp`,
  full: `${BASE}/shots/${file}-1440.webp`,
  width: 1440,
  height: 900,
  number: file.slice(0, 2),
  caption,
  alt,
  ...(note ? { note } : {}),
});

const SEPARATE_RUN = 'Captured in a separate playthrough: not part of one continuous case sequence.';

export const BENCH_SHOTS = {
  title: shot(
    '01-main-title',
    'Title screen.',
    'THE BENCH title screen: the official logo artwork above the title “THE BENCH — A Judicial Decision-Making Simulator”, the tagline “Every case has two sides” and the main menu with a career in progress.',
  ),
  chambers: shot(
    '02-judicial-chambers',
    'The judge’s chambers.',
    'The judge’s chambers, the illustrated hub of the game: case folders on the desk, the day’s docket, active cases, promotion targets and the option to close chambers and move time forward.',
  ),
  career: shot(
    '03-career-profile',
    'Career progression.',
    'The judge’s warrant and the six-rank career ladder, from District Judge to Senior Appellate Appointment, with the current promotion criteria. Popularity is not one of them.',
  ),
  library: shot(
    '04-case-library',
    'Case Library.',
    'The Case Library: sixteen handcrafted cases across criminal, civil, commercial, coroner’s and family courts, each playable as a standalone Quick Case, with Daily Docket and Custom Case modes one click away.',
  ),
  caseFile: shot(
    '05-case-file',
    'Inside a case file.',
    'The case file for The Midnight Witness: case summary, charge and standard of proof, counsel, a relationship map of everyone involved, and a chronology with disputed events flagged.',
  ),
  documentViewer: shot(
    '06-document-viewer',
    'Reading the evidence.',
    'The document viewer: a witness’s first statement as a paper document, with a player highlight, document details, related material and review status.',
  ),
  witnessProfile: shot(
    '07-witness-profile',
    'Comparing a witness’s accounts.',
    'A witness profile with an automatic statement comparison, showing how the witness’s account of time, clothing and visibility changed between his two statements and his answers to the court.',
  ),
  witnessInterview: shot(
    '08-witness-interview',
    'Examination in chambers.',
    'Examining a witness in chambers: choosing lines of questioning or typing your own question, with every answer recorded and placed on the case file.',
  ),
  contradictions: shot(
    '09-contradiction-register',
    'The contradiction register.',
    'The contradiction register: conflicts between sources set side by side with exact quotations, some confirmed, some noted on reading, each with the judge’s own observations.',
  ),
  objection: shot(
    '10-courtroom-objection',
    'Ruling on an objection.',
    'In court: defence counsel objects to identification evidence, the prosecution responds, and the judge must sustain or overrule. Every exchange appears in the live transcript.',
  ),
  crossExamination: shot(
    '11-courtroom-witness-examination',
    'Cross-examination.',
    'A witness on the stand under cross-examination, with the live transcript and the option for the judge to put questions directly to the witness.',
  ),
  judgmentWriting: shot(
    '12-judgment-writing',
    'Writing the judgment.',
    'Writing a reasoned judgment: a decision on each charge and reasons under six structured headings, alongside a summary of every evidence ruling, witness, inconsistency and concession on the record.',
  ),
  assessment: shot(
    '13-judgment-result',
    'Judicial performance assessment.',
    'Judgment delivered. The judge is assessed on seven criteria, including procedural fairness, evidence evaluation and legal reasoning, with specific observations. The verdict alone, and its popularity, earn nothing.',
    'Spoiler: shows the outcome of a case.',
  ),
  sentencing: shot(
    '14-sentencing',
    'Passing sentence.',
    'Sentencing: the pre-sentence summary with harm, culpability and aggravating and mitigating factors, a sentence built from lawful options within the statutory maximum, and written sentencing remarks.',
    SEPARATE_RUN,
  ),
  appeal: shot(
    '15-appeal-decision',
    'The Court of Appeal.',
    'The Court of Appeal overturns a conviction, giving written reasons. Decisions in THE BENCH have consequences, and appeal performance shapes the judge’s reputation.',
    `Spoiler: shows an appeal outcome. ${SEPARATE_RUN}`,
  ),
  record: shot(
    '16-judicial-record',
    'The judicial record.',
    'The judicial record: cases concluded, documents reviewed and inconsistencies identified, reputation tracked over time across ten measures, and a career timeline.',
  ),
  press: shot(
    '17-public-reaction',
    'The press reacts.',
    'Public opinion: a local newspaper reports the verdict, readers argue in the comments, and public confidence is tracked. The papers can be loud, partial or wrong, and they never decide cases.',
    'Spoiler: the newspaper reports a verdict.',
  ),
  correspondence: shot(
    '18-correspondence',
    'Letters and memoranda.',
    'Correspondence: an official allocation letter from the Listing Office, alongside the replies to the judge’s directions waiting in the correspondence tray.',
  ),
  comparison: shot(
    '19-document-comparison',
    'Side-by-side comparison.',
    'Comparing two documents side by side: a witness statement against the community social-media post the defence says contaminated his identification.',
  ),
  directions: shot(
    '20-judicial-directions',
    'Judicial directions.',
    'Judicial directions and their results: a CCTV production order, street-lighting records and a licensing agency check, each delivered as new evidence on the file.',
  ),
  boundJudgment: shot(
    '21-bound-judgment',
    'The delivered judgment.',
    'The delivered judgment rendered as a formal two-page court document, built from the judge’s own written reasons.',
  ),
  generator: shot(
    '22-custom-case-generator',
    'Custom Case generator.',
    'The Custom Case generator: choose a case type, complexity, number of witnesses, public interest and evidence quality, then generate a seeded, validated case with hidden underlying facts.',
  ),
} satisfies Record<string, BenchShot>;

export type BenchShotKey = keyof typeof BENCH_SHOTS;

/** The gallery, in the order a case is experienced. All 22 screenshots. */
export const BENCH_GALLERY_ACTS: { id: string; numeral: string; title: string; text: string; shots: BenchShotKey[] }[] = [
  {
    id: 'act-chambers',
    numeral: 'I',
    title: 'Chambers',
    text: 'The title screen, the judge’s chambers, the case library and the morning post.',
    shots: ['title', 'chambers', 'library', 'correspondence'],
  },
  {
    id: 'act-file',
    numeral: 'II',
    title: 'The file',
    text: 'Reading, comparing and questioning the evidence before anyone sets foot in court.',
    shots: ['caseFile', 'documentViewer', 'comparison', 'contradictions', 'directions', 'witnessProfile', 'witnessInterview'],
  },
  {
    id: 'act-court',
    numeral: 'III',
    title: 'In court',
    text: 'Objections, rulings and witnesses on the stand, all in a live transcript.',
    shots: ['objection', 'crossExamination'],
  },
  {
    id: 'act-judgment',
    numeral: 'IV',
    title: 'Judgment and after',
    text: 'Reasons, assessment, sentence, appeal and the papers. These screens contain outcomes, and come from separate playthroughs.',
    shots: ['judgmentWriting', 'boundJudgment', 'assessment', 'sentencing', 'appeal', 'press'],
  },
  {
    id: 'act-career',
    numeral: 'V',
    title: 'The career',
    text: 'The warrant, the record and the generator that keeps the docket full.',
    shots: ['career', 'record', 'generator'],
  },
];

export const BENCH_GALLERY: BenchShot[] = BENCH_GALLERY_ACTS.flatMap((act) => act.shots.map((key) => BENCH_SHOTS[key]));

export const theBench: Game = {
  slug: 'the-bench',
  title: 'THE BENCH',
  tagline: 'Every case has two sides.',
  seoTitle: 'THE BENCH: A Judicial Decision-Making Simulator | LIVETT GAME STUDIOS',
  seoDescription:
    'THE BENCH by LIVETT GAME STUDIOS: a browser judicial simulation. Read the file, question witnesses, rule in court and write reasoned judgments.',
  summary:
    'A browser-based judicial simulation in which you serve as a judge in a fictional British-inspired legal system. Examine evidence, question witnesses, expose contradictions, run hearings and deliver reasoned judgments. You are scored on fairness, procedure and reasoning, never on convictions or popularity.',
  description:
    'THE BENCH is an independently developed judicial simulation for the browser, created by LIVETT GAME STUDIOS. Players take the oath as a newly appointed judge in the Realm, a fictional British-inspired legal system, and build a career from the District Court towards the Court of Appeal.\n\nEach case arrives as a full court file: witness statements, police reports, expert evidence, transcripts and CCTV stills, presented as paper documents. Players highlight passages, compare documents side by side and record contradictions. They examine witnesses in chambers and order further inquiries. In court they hear both parties, rule on objections and the admissibility of evidence, and watch witnesses cross-examined in a live transcript.\n\nThen comes the hardest part: writing a reasoned judgment and, where needed, passing sentence. Decisions are assessed on procedural fairness, evidence evaluation, legal reasoning, case management and consistency. A conviction or a popular verdict earns nothing on its own.',
  studio: 'LIVETT GAME STUDIOS',
  genres: ['Simulation', 'Narrative', 'Decision-making', 'Legal drama'],
  platforms: ['Web'],
  platformNote: 'Desktop browsers',
  players: 'Single player',
  status: 'feature-complete',
  cover: { src: BENCH_SHOTS.objection.src, width: 1440, height: 900, alt: BENCH_SHOTS.objection.alt },
  hero: { src: BENCH_SHOTS.objection.full, width: 1440, height: 900, alt: BENCH_SHOTS.objection.alt },
  cardStack: [BENCH_SHOTS.chambers, BENCH_SHOTS.documentViewer],
  screenshots: BENCH_GALLERY,
  storeLinks: [],
  accent: 'brass',
  techTags: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'Supabase', 'Vitest'],
  socialImage: {
    src: `${BASE}/the-bench-og.jpg`,
    width: 1200,
    height: 630,
    alt: 'THE BENCH: a courtroom scene in which the judge must rule on an objection.',
  },
  featured: true,
  caseStudy: 'the-bench',
  cardCta: 'Explore the game',
  // playUrl: set this to the verified public address once the game is hosted.
  // The "Play the game" buttons on the case-study page appear only when it is set.
};
