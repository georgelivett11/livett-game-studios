/**
 * THE BIG WRONG case study: copy and data.
 *
 * Every statement here comes from the THE BIG WRONG portfolio package
 * (project overview, full case study, technical summary, development
 * challenges and testing results, December 2026). Graham's lines are quoted
 * verbatim from the supplied screenshots. Don't add claims that aren't in the
 * package.
 */
import { TBW_SHOTS, type GalleryShot } from '../../data/games/the-big-wrong';

export const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'modes', label: 'Game modes' },
  { id: 'multiplayer', label: 'Multiplayer' },
  { id: 'characters', label: 'Characters' },
  { id: 'graham', label: 'Graham' },
  { id: 'mechanics', label: 'Mechanics' },
  { id: 'technology', label: 'Technology' },
  { id: 'gallery', label: 'Gallery' },
] as const;

export const HEADLINE_FACTS = [
  { value: 3214, label: 'Original questions', detail: 'across 12 categories' },
  { value: 6, label: 'Main game modes', detail: 'plus special rounds' },
  { value: 8, label: 'Special rounds', detail: 'that bend the rules' },
  { value: 6, label: 'Contestants per room', detail: 'humans and NPCs' },
  { value: 6, label: 'NPC personalities', detail: 'Easy to Expert' },
  { value: 320, label: 'Host lines', detail: 'for Graham' },
];

export const PROJECT_DETAILS = [
  { term: 'Studio', value: 'LIVETT GAME STUDIOS' },
  { term: 'Type', value: 'Original multiplayer trivia and party game show' },
  { term: 'Players', value: '1–6 per room: human players plus up to 5 NPC opponents' },
  { term: 'Platform', value: 'Web: desktop and mobile browsers. No install, no account.' },
  { term: 'Match lengths', value: 'Short (6 rounds), Standard (10), Marathon (15)' },
  { term: 'Status', value: 'Feature-complete and playable. Not yet publicly deployed.' },
];

export const HARD_QUESTIONS = [
  {
    kicker: 'How sure are you?',
    text: 'Answering fast earns a speed bonus, and the first correct answer in the room earns a bonus.',
  },
  {
    kicker: 'How brave are you?',
    text: 'In The Wager you bet your own points. In The Million Pound Question you can walk away with what you’ve banked, or risk a fall back to your safety net.',
  },
  {
    kicker: 'How ruthless are you?',
    text: 'Steal The Points lets you take 300 points from a rival of your choice, if you get the question right.',
  },
  {
    kicker: 'Can you resist the obvious?',
    text: 'Everyone’s Wrong is built from questions whose instinctive answer is a trap, and picking it costs points.',
  },
];

export const PILLARS = [
  { title: 'Knowledge', text: '3,214 questions across twelve categories, from Music & Entertainment to Random & Ridiculous.' },
  { title: 'Strategy', text: 'When to use a lifeline, when to walk away from the ladder, how much to wager, whose points to steal.' },
  { title: 'Confidence', text: 'Speed bonuses and first-correct bonuses reward conviction, and wrong calls in some rounds cost points.' },
  { title: 'Competition', text: 'A live leaderboard that changes every question, streaks, round wins and a comeback round for whoever is losing.' },
  { title: 'Humour', text: 'The host, the opponents, the awards and the questions themselves all have a sense of humour.' },
];

export const MATCH_FLOW = [
  { title: 'The lobby', text: 'Create or join a room with a four-letter code, pick an avatar and fill any empty seats with NPCs.' },
  { title: 'Category Showdown', text: 'Everyone votes between two categories while the countdown runs. Ties go to Graham’s lucky coin.' },
  { title: 'Main rounds', text: 'Six modes rotate through the match, shuffled so no mode repeats back to back.' },
  { title: 'Special rounds', text: 'Inserted at random positions, never first and never two in a row.' },
  { title: 'The Comeback', text: 'The player in last place earns triple points.' },
  { title: 'The Final Showdown', text: 'Every point doubled, ending with one last wager.' },
  { title: 'Results', text: 'Podium, trophy, confetti, statistics and awards nobody wants to win.' },
];

export type ModeIcon = 'pin' | 'clue' | 'ladder' | 'verdict' | 'estimate' | 'brain';

export interface GameMode {
  id: string;
  name: string;
  short: string;
  description: string;
  points: string[];
  note?: string;
  icon: ModeIcon;
  accent: string;
  shot: GalleryShot;
  reveal?: GalleryShot;
}

export const MODES: GameMode[] = [
  {
    id: 'geography',
    name: 'Where The Hell Is That?',
    short: 'Study an aerial photograph. Drop a pin on a world map.',
    description:
      'Players study a real aerial photograph of a landmark and drop a pin on a world map. The aerial view can be zoomed but not panned, so you can’t scroll to the nearest label.',
    points: [
      'Scored on the true great-circle distance',
      '1,000 points within a kilometre, falling smoothly to 50 for the other side of the planet',
      'The reveal plots every player’s pin with a line to the answer',
    ],
    icon: 'pin',
    accent: '#00d9ff',
    shot: TBW_SHOTS.geography,
    reveal: TBW_SHOTS.geoRevealCopacabana,
  },
  {
    id: 'name-that-thing',
    name: 'Name That Thing',
    short: 'Name it from clues that appear one by one.',
    description:
      'Clues appear one at a time, and the question is worth less with each new clue, so you have to decide when you’re sure enough.',
    points: [
      'The fewer clues you need, the more you score',
      'Some questions are tunes: a public-domain melody played by the game’s own synthesiser',
      'Tune questions show a live waveform and allow limited replays',
    ],
    note: 'Screenshots show the clue variant of this mode.',
    icon: 'clue',
    accent: '#ff4d86',
    shot: TBW_SHOTS.nameThatThing,
    reveal: TBW_SHOTS.nameThatThingReveal,
  },
  {
    id: 'million-pound',
    name: 'The Million Pound Question',
    short: 'Take the hot seat and climb the money ladder.',
    description:
      'Contestants take turns in the hot seat, climbing a fifteen-rung money ladder. A wrong answer drops you to your safety net; walking away banks what you have.',
    points: [
      'Four lifelines: 50:50, Ask the Host, Double Chance and Ask the Crowd',
      'Everyone else plays along for bonus points',
      'Walk away with your winnings, or risk the fall',
    ],
    icon: 'ladder',
    accent: '#ffd84a',
    shot: TBW_SHOTS.millionPound,
    reveal: TBW_SHOTS.millionPoundReveal,
  },
  {
    id: 'real-or-rubbish',
    name: 'Real or Absolute Rubbish?',
    short: 'A bizarre statement. Is it real?',
    description: 'A strange statement appears. Is it real? Fast correct calls score more.',
    points: ['One statement, one call: real or rubbish', 'Speed rewards conviction', 'Every reveal shows who chose what and explains the answer'],
    icon: 'verdict',
    accent: '#3ee0a1',
    shot: TBW_SHOTS.realOrRubbish,
  },
  {
    id: 'how-much',
    name: 'How Much Is That?!',
    short: 'No options. Closest numerical guess wins.',
    description: 'Prices, populations, years, distances. Type a number.',
    points: ['Points for accuracy', 'A large bonus for the closest guess in the room', 'Another bonus for a bullseye'],
    icon: 'estimate',
    accent: '#ff852e',
    shot: TBW_SHOTS.howMuch,
  },
  {
    id: 'know-it-all',
    name: 'The Know-It-All',
    short: 'Rapid general knowledge, scored for speed.',
    description:
      'Fast general knowledge across multiple choice, true or false, flags, odd one out, missing word, sequences, who said it, put in order and match the pairs.',
    points: ['Speed bonuses reward quick fingers', 'Formats range from flags and sequences to put-in-order and match the pairs', 'Classic quiz, scored for speed'],
    icon: 'brain',
    accent: '#a974ff',
    shot: TBW_SHOTS.knowItAll,
    reveal: TBW_SHOTS.knowItAllReveal,
  },
];

export const SPECIAL_ROUNDS = [
  { name: 'Double Trouble', text: 'Every point doubled.', tag: '×2' },
  { name: 'The Hot Seat', text: 'One player faces a brutal question alone while everyone else predicts whether they’ll crack it.', tag: '1 v 5' },
  { name: 'Everyone’s Wrong', text: 'The obvious answer is a trap, and picking it costs points.', tag: 'Trap' },
  { name: 'Speed Demon', text: 'Five questions, eight seconds each.', tag: '8s' },
  { name: 'Blind Guess', text: 'Answer options appear one by one, and committing early pays more.', tag: '?' },
  { name: 'Steal The Points', text: 'Pick a victim, answer correctly and take 300 of their points.', tag: '−300' },
  { name: 'The Wager', text: 'Bet your points on a question you haven’t seen yet.', tag: 'Bet' },
  { name: 'The Comeback', text: 'Triple points for whoever is in last place.', tag: '×3' },
];

export const NPCS = [
  {
    name: 'Brainbox Barry',
    quote: 'Has read every encyclopaedia. Twice.',
    play: 'Strong on history, science and general knowledge, hopeless with money. Uses Ask the Crowd when unsure and walks away from risky ladders.',
    hue: '#286bff',
  },
  {
    name: 'Guessing Gary',
    quote: 'Never studied. Somehow still here.',
    play: 'Fast, instinctive picks. At his best on Random & Ridiculous and, oddly, on hard questions.',
    hue: '#ff852e',
  },
  {
    name: 'Confident Carl',
    quote: 'Often wrong. Never in doubt.',
    play: 'Answers almost instantly, likes sport and money questions, never walks away and bets big on wagers.',
    hue: '#ff4d86',
  },
  {
    name: 'Google Gemma',
    quote: 'Basically has the internet in her head.',
    play: 'Excellent geography pins and strong music knowledge.',
    hue: '#00d9ff',
  },
  {
    name: 'Chaos Kevin',
    quote: 'Gets the hard ones. Fails the easy ones.',
    play: 'Better on hard questions than easy ones, strong on gaming and the ridiculous, and wildly unpredictable.',
    hue: '#a974ff',
  },
  {
    name: 'Uncle Steve',
    quote: 'Knows a man who knows a fact.',
    play: 'Strong on history and nature, out of his depth on gaming and modern music.',
    hue: '#3ee0a1',
  },
];

/** Verbatim lines from the supplied screenshots, with the moment each was captured. */
export const GRAHAM_LINES = [
  { moment: 'Welcome', line: 'Ladies, gentlemen and Gary — welcome to THE BIG WRONG!' },
  { moment: 'Title screen', line: 'The only show where being wrong is the main event.' },
  { moment: 'Geography reveal', line: 'Guessing Gary, that’s 3,862 km out. Even the satellite’s embarrassed.' },
  { moment: 'Name That Thing', line: 'The sooner you guess, the more you score. The more wrong you are, the more I enjoy it.' },
  { moment: 'The Million Pound Question', line: 'Alex, take the chair. Lifelines ready. Nerves… optional.' },
  { moment: 'Real or Absolute Rubbish?', line: 'Not bad. Not good. Very “Tuesday afternoon pub quiz”.' },
  { moment: 'How Much Is That?!', line: 'Eyes on the screen. Fingers on the buttons. Brain… wherever you left it.' },
  { moment: 'The Hot Seat', line: 'Confident Carl survives the Hot Seat! Fifteen hundred points!' },
  { moment: 'Round standings', line: 'Humans, you are being out-quizzed by Brainbox Barry. Rally!' },
];

export const GRAHAM_TRAITS = [
  { title: '320 lines', text: 'Written for specific moments: round introductions, perfect rounds, near misses on the map, NPC victories, comebacks and final results.' },
  { title: 'Animated', text: 'Moods, blinking, a speaking animation and a typewriter speech bubble.' },
  { title: 'Optional voice', text: 'Players can switch on spoken lines through the browser’s speech synthesis.' },
];

export const SCORING_RULES = [
  { value: '500 / 750 / 1,000', label: 'Points by question difficulty' },
  { value: 'Up to 250', label: 'Speed bonus' },
  { value: 'Streaks', label: 'Rewarded for consecutive correct answers' },
  { value: 'First correct', label: 'Bonus for the first right answer in the room' },
  { value: 'Distance', label: 'Great-circle geo scoring' },
  { value: 'Closest guess', label: 'Bonuses on estimates, plus a bullseye bonus' },
];

/** Geography scoring anchors from the game's design: [distance km, points]. */
export const GEO_ANCHORS: [number, number][] = [
  [1, 1000],
  [10, 800],
  [50, 600],
  [200, 400],
  [1000, 200],
  [5000, 50],
];

export const MATCH_LENGTHS = [
  { name: 'Short', rounds: 6 },
  { name: 'Standard', rounds: 10, detail: 'Six main rounds, two special rounds, the Comeback and the Final Showdown' },
  { name: 'Marathon', rounds: 15 },
];

export const HOST_SETTINGS = ['Timer', 'Question difficulty', 'NPC difficulty', 'Special-round frequency', 'Category variety'];

export const ENGINE_STATES = ['Lobby', 'Category vote', 'Round intro', 'Wager', 'Question', 'Locked', 'Reveal', 'Round complete', 'Results'];

export const TECH_STACK = [
  { layer: 'Frontend', tech: 'React 18 · TypeScript (strict) · Vite' },
  { layer: 'Styling', tech: 'Tailwind CSS' },
  { layer: 'Animation', tech: 'Framer Motion' },
  { layer: 'State', tech: 'Zustand' },
  { layer: 'Backend', tech: 'Supabase: Postgres with row-level security, anonymous Auth, Realtime, server functions' },
  { layer: 'Maps', tech: 'Leaflet · Esri World Imagery and World Physical Map · Natural Earth offline fallback' },
  { layer: 'Audio', tech: 'Web Audio API · Speech Synthesis API' },
  { layer: 'Testing', tech: 'Vitest · PGlite (Postgres in WebAssembly) · Playwright' },
  { layer: 'Deployment', tech: 'Netlify' },
];

export const BUILD_NUMBERS = [
  { value: '~11,200', label: 'lines of TypeScript/TSX application code' },
  { value: '~800', label: 'lines of tests and tooling' },
  { value: '~540', label: 'lines of SQL migrations' },
  { value: '7', label: 'procedural music tracks' },
  { value: '25', label: 'synthesised sound effects' },
  { value: '0', label: 'audio files' },
  { value: '25', label: 'public-domain melodies' },
  { value: '137', label: 'geography locations' },
  { value: '16', label: 'end-of-match award types' },
];

export const CHALLENGES = [
  {
    title: 'One source of truth for six players',
    problem: 'Every player has to see the same question, countdown and reveal, and nobody can award themselves points or read the answer from network traffic.',
    approach:
      'A pure, deterministic engine with no React and no networking runs on the host’s browser. Other players send actions, never scores. Before each broadcast the engine redacts the answer key, option layouts, NPC plans and secret wagers. All randomness comes from a seeded generator whose state is saved with the game, so a restored match continues identically, and a unit test checks exactly that.',
    code: 'lobby → category_vote → category_reveal → round_intro → [wager] → question → locked → reveal → round_complete → … → results',
  },
  {
    title: 'Not trusting the client, even the host',
    problem: 'If the host’s browser runs the engine, what stops anyone submitting late answers, or the host inventing results?',
    approach:
      'With the Supabase backend, the database referees what it can check. Answers are stamped with server time and can’t be changed once sent. Late answers are judged by the server’s clock. Match results are accepted only from room members, recorded once and capped against what the server received. Row-level security stops anyone reading another room’s saved state. The trust model is still host-authoritative, and the project says so plainly.',
  },
  {
    title: 'Surviving a disconnect, including the host’s',
    problem: 'People reload pages, lose Wi-Fi and close laptops. If the host goes, the whole room would normally go with them.',
    approach:
      'The host snapshots the engine every few seconds and on every phase change. After seven seconds of silence, the earliest-joined human still online claims the host role through a database function that only allows takeover once the old host’s heartbeat is stale. The new host rebases every deadline onto its own clock, so a question keeps exactly the time it had left. Testing caught a race between two takeover paths; the fix shares one in-flight takeover between all callers.',
  },
  {
    title: 'Computer opponents that feel human but never cheat',
    problem: 'NPCs that read the answer key and then miss on purpose feel fake.',
    approach:
      'Each NPC has a personality profile: skill, category affinity, how hard questions affect them, chaos, answer speed, estimation spread, geography accuracy and risk appetite. For each question it rolls whether it knows the answer. Only knowing leads to the right option; otherwise it genuinely guesses, sometimes falling for a planted trap.',
  },
  {
    title: 'Never the same show twice',
    problem: 'A trivia game dies when questions repeat or a match feels predictable.',
    approach:
      'Round order comes from a seeded plan. Questions are drawn without repeats, and each carries a fact key, so the same fact never comes up twice in a match in different wording. Questions seen recently on the device are deprioritised, and difficulty rises gently as the match progresses.',
  },
  {
    title: 'A geography round that’s fair and always playable',
    problem: '“Where in the world is this?” needs real imagery, honest distance maths and a fallback when the map can’t load.',
    approach:
      'The clue is a locked aerial map: zoom only, no panning. Guesses go on a separate label-free map, and labels appear only at the reveal. Distance is great-circle (haversine), with points interpolated on a logarithmic scale between the design’s anchors. If tile servers are unreachable, the guess map draws country outlines from Natural Earth’s public-domain data, so the round never breaks.',
    code: 'const ANCHORS = [[1, 1000], [10, 800], [50, 600], [200, 400], [1000, 200], [5000, 50]];',
  },
  {
    title: 'A full soundtrack with zero audio files',
    problem: 'A game show needs music and stings, and commercial song clips weren’t an option for the tune round.',
    approach:
      'Everything is synthesised live with the Web Audio API: seven pattern-based music tracks played through a look-ahead scheduler that crossfades between game phases, 25 sound effects built from oscillators, noise and envelopes, and 25 public-domain melodies stored as notes, with a live waveform drawn from an analyser node.',
  },
  {
    title: 'Complex round progression without spaghetti',
    problem: 'Special rounds change the rules in very different ways, from doubled points to secret wagers and stolen points.',
    approach:
      'Rounds compile into a flat list of steps, each carrying modifiers such as multiplier, hot seat, trap, wager and final. Scoring and timing read the modifiers instead of branching on round names, so new rules compose.',
  },
  {
    title: 'Content you can trust',
    problem: '3,214 questions written partly by hand and partly from fact tables will contain mistakes.',
    approach:
      'A validator checks every question for duplicate ids and prompts, answers appearing among the wrong options, clues that leak the answer, numeric ranges, coordinates, structure and per-category minimums. It found real errors, all fixed. Questions can be imported and exported as JSON, CSV or SQL, with validation on import.',
  },
];

export const QUALITY_SUMMARY = [
  { value: '44/44', label: 'Unit, integration and database tests passing', detail: 'Vitest, including 10 tests running the real SQL migrations in PGlite' },
  { value: '7/7', label: 'Playwright browser tests passing', detail: 'Full solo match, two-tab multiplayer match, reconnection and mobile layout' },
  { value: '0', label: 'Content errors across 3,214 questions', detail: '0 errors and 0 warnings from content validation' },
  { value: 'Clean', label: 'Strict TypeScript type check', detail: 'And a successful, code-split production build' },
];

export const BUGS_FIXED = [
  { title: 'Reload sent players back to the menu', text: 'Two host-takeover attempts raced each other. They now share one in-flight takeover, and a reloading host reclaims the room instantly.' },
  { title: 'Blank geography map on restricted networks', text: 'Fixed with an offline map built from public-domain Natural Earth data.' },
  { title: '“API KEY REQUIRED” on the guess map', text: 'The original basemap returned placeholder images with a normal status. The game moved to Esri’s keyless World Physical Map.' },
  { title: 'Graham’s lines froze mid-word', text: 'Re-broadcast state restarted the typewriter effect. It’s now keyed to the line’s id.' },
  { title: 'Buttons lost their styling in production', text: 'Dynamically named classes were stripped by Tailwind. Fixed with a safelist, and a browser test now checks it.' },
  { title: 'Content errors caught by the validator', text: 'Duplicate ids, a clue that gave away its own answer and grammar slips such as “capital of United Kingdom”.' },
];

export const VERIFICATION = [
  { area: 'Single-player matches against NPCs', status: 'tested', note: 'Fully tested, automated and manual' },
  { area: 'Multiplayer between browser tabs on one device', status: 'tested', note: 'Fully tested (local transport)' },
  { area: 'Reconnection and host takeover', status: 'tested', note: 'Tested (local transport)' },
  { area: 'Database schema, security rules and server functions', status: 'tested', note: 'Tested against real Postgres (PGlite), not a hosted Supabase project' },
  { area: 'Online multiplayer across devices (Supabase Realtime)', status: 'pending', note: 'Implemented, not yet verified against a live Supabase project' },
  { area: 'Geography imagery and map tiles', status: 'tested', note: 'Verified loading from live Esri services; offline fallback verified' },
] as const;

export const NEXT_MILESTONES = ['Live online play-testing across devices', 'Public deployment', 'Growing the question bank and the host’s repertoire from player feedback'];
