/**
 * THE BENCH case study copy. Every fact here comes from the THE BENCH
 * portfolio pack (GAME-OVERVIEW.md, FEATURES-AND-STATISTICS.md,
 * TECHNICAL-OVERVIEW.md, PORTFOLIO-COPY.md and project-details.json).
 *
 * Status rule from the pack: the browser game is complete and tested. The
 * Supabase backend (accounts, cloud saves, server-side marking and AI witness
 * interviews) is implemented but has not been tested against a live
 * production project, so it is always described as deployment pending.
 */

export const STATUS_LINE =
  'Browser game complete: 16 cases, 127 automated tests passing, production build verified, playable offline. Online features (accounts, cloud saves, server-side marking and AI interviews) are implemented and awaiting deployment.';

export const LEDGER = [
  { value: '16', label: 'Handcrafted cases' },
  { value: '5', label: 'Court divisions' },
  { value: '11', label: 'Full-hearing cases' },
  { value: '6', label: 'Game modes' },
  { value: '127', label: 'Automated tests' },
] as const;

export const PROJECT_FILE = [
  { term: 'Title', value: 'THE BENCH: A Judicial Decision-Making Simulator' },
  { term: 'Studio', value: 'LIVETT GAME STUDIOS' },
  { term: 'Genre', value: 'Simulation, narrative, decision-making, legal drama' },
  { term: 'Platform', value: 'Web browser (desktop)' },
  { term: 'Setting', value: 'The Realm, a fictional British-inspired legal system' },
  { term: 'Status', value: 'Browser game complete; online features pending deployment' },
] as const;

/** The seven stages a case moves through. */
export const PROCEEDINGS = [
  { title: 'Allocation', text: 'A case arrives in chambers with a formal allocation letter.' },
  { title: 'Reading the file', text: 'Statements, reports, transcripts and CCTV stills, as paper documents.' },
  { title: 'Investigation', text: 'Examining witnesses, flagging contradictions, ordering inquiries.' },
  { title: 'The hearing', text: 'Hearing both parties, ruling on evidence and objections, calling witnesses.' },
  { title: 'Judgment', text: 'A decision on each charge or claim, with written reasons.' },
  { title: 'Sentencing', text: 'A lawful sentence, within statutory limits, with remarks.' },
  { title: 'Aftermath', text: 'Assessment, the press, letters, possible appeals and the career.' },
] as const;

/** The ten gameplay systems, in the order a case is played. */
export const SYSTEMS = [
  { id: 'chambers', numeral: 'I', title: 'Chambers and career', text: 'The hub of a judicial life: the docket, the post and the next promotion.' },
  { id: 'case-files', numeral: 'II', title: 'Case files and documents', text: 'Every case arrives as a court file of paper documents.' },
  { id: 'evidence', numeral: 'III', title: 'Evidence and contradictions', text: 'Conflicts between sources, recorded with exact quotations.' },
  { id: 'directions', numeral: 'IV', title: 'Investigation orders and case generation', text: 'Orders that change the file, and a generator that writes new cases.' },
  { id: 'witnesses', numeral: 'V', title: 'Witnesses and interviews', text: 'Profiles, statement comparisons and examination in chambers.' },
  { id: 'courtroom', numeral: 'VI', title: 'Courtroom and objections', text: 'A live hearing in which the judge rules on what the court may hear.' },
  { id: 'judgment', numeral: 'VII', title: 'Judgment and verdicts', text: 'A reasoned decision, assessed on seven criteria.' },
  { id: 'sentencing', numeral: 'VIII', title: 'Sentencing', text: 'Lawful options, statutory maximums and written remarks.' },
  { id: 'appeals', numeral: 'IX', title: 'Appeals', text: 'Unsafe decisions can be upheld, varied or overturned.' },
  { id: 'press', numeral: 'X', title: 'Newspaper and public opinion', text: 'Loud, partial, sometimes wrong, and never part of the score.' },
] as const;

export type SystemId = (typeof SYSTEMS)[number]['id'];

export const systemById = (id: SystemId) => SYSTEMS.find((system) => system.id === id)!;

/**
 * Genuine text from screenshot 07: the automatic statement comparison for
 * Martin Gage in The Midnight Witness. Nothing here reveals an outcome.
 */
export const STATEMENT_ACCOUNTS = [
  { id: 'first', label: 'First statement', detail: '17 Oct, to PC Hollins' },
  { id: 'second', label: 'Second statement', detail: '21 Oct, to DC Varma' },
  { id: 'court', label: 'Answers to the court', detail: 'In examination' },
] as const;

export type AccountId = (typeof STATEMENT_ACCOUNTS)[number]['id'];

export const STATEMENT_ROWS: { topic: string; differs: boolean; answers: Record<AccountId, string | null> }[] = [
  {
    topic: 'Time',
    differs: true,
    answers: {
      first: 'At around 23:30, maybe a bit later.',
      second: 'It was about twenty to one.',
      court: 'Twenty to one. I am sure of that now.',
    },
  },
  {
    topic: 'Clothing',
    differs: true,
    answers: {
      first: 'A dark hooded top with the hood up.',
      second: 'A grey jacket, I think with a hood.',
      court: 'Grey jacket. With a hood. It might have looked darker at first because of the light.',
    },
  },
  {
    topic: 'Face',
    differs: true,
    answers: {
      first: 'I didn’t see his face properly — the street is dark there.',
      second: 'I saw his face under the streetlight outside number 12. It was Daniel Rourke.',
      court: 'Yes. When he passed under the light outside number 12 he looked up, just for a second. It was him. Rourke.',
    },
  },
  {
    topic: 'Direction',
    differs: false,
    answers: {
      first: 'He walked off towards Mill Lane.',
      second: 'He went towards Mill Lane.',
      court: null,
    },
  },
];

export const STATEMENT_NOTE =
  'Shaded rows show where accounts differ in wording or substance. A difference may reflect error, memory, the question asked, or untruthfulness — the comparison does not decide which.';

/** Genuine exchange from screenshot 10. */
export const OBJECTION = {
  objection:
    'Objection, Your Honour. The Crown seeks to rely on an identification made after the witness saw my client’s arrest photograph on social media, with no identification procedure. Its admission would be unfair under section 22.',
  response: 'The Crown says this is a recognition case and any weaknesses go to weight, not admissibility.',
};

/** What the judge does in court. */
export const COURT_POWERS = [
  { verb: 'Examine arguments', text: 'Invite each party to address the court, and ask counsel to clarify. Counsel’s arguments react to what the judge has already done.' },
  { verb: 'Question witnesses', text: 'Witnesses are examined by one side and cross-examined by the other, and the judge can put questions directly.' },
  { verb: 'Evaluate evidence', text: 'Each exhibit is proposed for admission, with its provenance, chain of custody and reliability on the record.' },
  { verb: 'Rule on objections', text: 'A party objects and gives its grounds, the other side responds, and the judge must sustain or overrule.' },
  { verb: 'Manage proceedings', text: 'Warn the public gallery, call a recess, issue directions from the bench, adjourn or close submissions.' },
  { verb: 'Deliver judgment', text: 'Everything said, admitted and conceded is carried from the live transcript into the judgment.' },
] as const;

export const JUDGMENT_HEADINGS = [
  'Background',
  'The evidence',
  'Reliability and credibility',
  'The law and standard of proof',
  'Findings of fact',
  'Decision',
] as const;

export const CRITERIA = [
  'Procedural fairness',
  'Evidence evaluation',
  'Legal reasoning',
  'Case management',
  'Use of court powers',
  'Consistency',
  'Ethical conduct',
] as const;

export const SENTENCE_TYPES = ['Discharges', 'Fines', 'Community orders with requirements', 'Curfews', 'Suspended custody', 'Immediate custody'] as const;

export const APPEAL_OUTCOMES = [
  { label: 'Upheld', text: 'The decision stands.' },
  { label: 'Varied', text: 'For example, a sentence reduced.' },
  { label: 'Overturned', text: 'Sometimes with a rehearing ordered.' },
] as const;

export const RANKS = [
  'District Judge',
  'Senior District Judge',
  'Circuit Judge',
  'High Court Judge',
  'Court of Appeal Judge',
  'Senior Appellate Appointment',
] as const;

export const REPUTATION = [
  'Judicial integrity',
  'Legal reasoning',
  'Evidence evaluation',
  'Procedural fairness',
  'Case management',
  'Public confidence',
  'Legal community respect',
  'Professional reputation',
  'Media attention',
  'Appeal performance',
] as const;

export const ACHIEVEMENT_EXAMPLES = ['First Judgment', 'Tested on Appeal', 'Eye for Inconsistency', 'Without Fear or Favour'] as const;

export const MODES = [
  { name: 'Career', text: 'From District Judge towards the Court of Appeal.' },
  { name: 'Quick Case', text: 'Any handcrafted case as a standalone hearing.' },
  { name: 'Case Library', text: 'All sixteen cases, by division.' },
  { name: 'Archive', text: 'Concluded cases and delivered judgments.' },
  { name: 'Custom Case', text: 'A generated case built to your parameters.' },
  { name: 'Daily Docket', text: 'The same seeded case for every player, each day.' },
] as const;

export const GENERATOR = {
  archetypes: ['Theft from an employer', 'Assault in a public place', 'Invoice fraud', 'Unpaid building work'],
  truths: ['Guilty', 'Innocent', 'Insufficient evidence', 'Lesser offence', 'Procedural flaw'],
  quality: ['Three evidence-quality levels'],
} as const;

export const DIVISIONS = [
  { name: 'Criminal', count: 9 },
  { name: 'Civil', count: 4 },
  { name: 'Commercial', count: 1 },
  { name: 'Coroner', count: 1 },
  { name: 'Family', count: 1 },
] as const;

/** Engineering decisions, condensed from TECHNICAL-OVERVIEW.md. */
export const ENGINEERING = [
  {
    id: 'architecture',
    title: 'A browser game built on a pure engine',
    text: 'Hearings run on a pure, deterministic state machine: an action and a state go in, a new state and transcript lines come out. Evaluation, appeals, press coverage and career progression are pure functions too, so they are testable in isolation, and every major screen is a lazy-loaded chunk.',
  },
  {
    id: 'cases',
    title: 'Case and evidence systems as typed data',
    text: 'Each case is a typed TypeScript structure of documents, people, exhibits, contradictions, investigations, interview topics, objections and arguments. Counsel’s arguments carry triggers, such as “after exhibit X is admitted”, so hearings react to the judge. A validator checks every cross-reference in all 170 documents, 63 characters, 83 exhibits and 61 contradictions.',
  },
  {
    id: 'generation',
    title: 'Deterministic case generation',
    text: 'The generator builds cases from archetypes, truth patterns and parameters with a seeded random number generator, so a seed always reproduces the same case. That is how the Daily Docket gives every player the same case. Generated cases pass the same validator as handcrafted ones.',
  },
  {
    id: 'persistence',
    title: 'Local persistence',
    text: 'The game is fully playable offline with no account. Careers autosave after every action into local save slots, with manual saves and JSON export and import.',
  },
  {
    id: 'secrets',
    title: 'Keeping each case’s answers secret',
    text: 'A browser game normally ships everything to the player. THE BENCH keeps each case’s hidden answers in a separate module, never written to state, saves or the interface. A server-truth build compiles the answers out of the bundle entirely and moves marking to a server function that reads them from a table no browser role can access. A post-build scan fails the build if any answer, or anything resembling a credential, appears in the published files.',
  },
  {
    id: 'scoring',
    title: 'Scoring judgment, not outcomes',
    text: 'Each finding has an ideal outcome, a set of acceptable outcomes and a set of unsafe outcomes, and debatable rulings are deliberately not penalised. The assessment covers seven criteria with written observations. Popularity is visible in the game but never scored.',
  },
] as const;

export const BROWSER_STACK = [
  'React 19',
  'TypeScript (strict)',
  'Vite 8',
  'Tailwind CSS 3',
  'Framer Motion',
  'Zustand',
  'Web Audio API',
  'localStorage saves',
] as const;

export const SERVER_STACK = ['Supabase', 'PostgreSQL', 'Row Level Security', 'Supabase Auth', 'Edge Functions (Deno, TypeScript)'] as const;

export const QUALITY = [
  { value: '127', label: 'Automated tests passing, in 3 suites' },
  { value: '16 / 16', label: 'Cases played start to finish by the test suite' },
  { value: '60', label: 'Generator combinations covered, across multiple seeds' },
  { value: '≈10,200', label: 'Lines of TypeScript, including ≈2,300 of authored case data' },
] as const;

export const QUALITY_NOTES = [
  'Vitest suites: catalogue validation of all 16 cases, full scripted playthroughs, and generator coverage.',
  'Each playthrough confirms that the ideal judgment scores as sound, and that an unsafe one scores lower with a higher appeal risk.',
  'Clean TypeScript build-mode type checking, Oxlint static analysis, and a verified production build, including a server-truth build checked to contain no hidden answers.',
  'Edge Functions type-checked with Deno, and the shared engine bundle smoke-tested under Deno.',
] as const;
