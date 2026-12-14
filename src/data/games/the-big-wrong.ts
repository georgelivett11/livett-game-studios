import type { Game, GameImage } from '../../types/game';

/**
 * THE BIG WRONG: media and portfolio entry.
 * Source of truth: the THE BIG WRONG portfolio package (December 2026).
 * Every image is a real 1920×1080 capture of the running production build.
 */

const BASE = '/games/the-big-wrong';

export interface GalleryShot extends GameImage {
  /** 1920px version for full-screen viewing. */
  full: string;
  caption: string;
  group: 'screens' | 'extras';
}

const shot = (name: string, alt: string, caption: string, group: GalleryShot['group'] = 'screens', height = 1080): GalleryShot => ({
  src: `${BASE}/shots/${name}-960.webp`,
  full: `${BASE}/shots/${name}-1920.webp`,
  width: 1920,
  height,
  alt,
  caption,
  group,
});

export const TBW_SHOTS = {
  menu: shot(
    '01-main-menu',
    'THE BIG WRONG title screen: the game logo, the tagline, a profile card, Create Room, Join Room and Play Against NPCs buttons, and Graham greeting the player.',
    'Welcome to THE BIG WRONG.',
  ),
  lobby: shot(
    '02-multiplayer-lobby',
    'A full six-seat multiplayer lobby with two human players and four NPC contestants, match settings and a Start the Show button.',
    'Up to six contestants, humans and NPCs, in one room.',
  ),
  showdown: shot(
    '03-category-showdown',
    'Round 1 Category Showdown: two categories, Food & Drink and Music & Entertainment, with a vote timer and live standings.',
    'Every round starts with a vote.',
  ),
  geography: shot(
    '04-geography-mode',
    'Where The Hell Is That? An aerial photograph of Copacabana beside a world map with the player’s pin placed.',
    'Drop a pin anywhere on Earth. Points fall off with distance.',
  ),
  nameThatThing: shot(
    '05-name-that-thing',
    'Name That Thing, clue variant: two clues revealed for a TV show, a draining points bar and four answer options.',
    'The fewer clues you need, the more you score.',
  ),
  millionPound: shot(
    '06-million-pound-question',
    'The Million Pound Question: hot-seat banner, the money ladder, a question about the 2010 FIFA World Cup and four lifelines.',
    'One player in the chair. Everyone else plays along.',
  ),
  realOrRubbish: shot(
    '07-real-or-rubbish',
    'Real or Absolute Rubbish? reveal: “Bananas are slightly radioactive” is REAL, with each player’s points for the question.',
    'Fact or fabrication?',
  ),
  howMuch: shot(
    '08-how-much-is-that',
    'How Much Is That?! A player types an estimate for the number of steps to the top of the Eiffel Tower.',
    'No options. Just a number and your best guess.',
  ),
  knowItAll: shot(
    '09-know-it-all',
    'The Know-It-All: a rapid multiple-choice question, “Who was the last Tsar of Russia?”',
    'Classic quiz, scored for speed.',
  ),
  special: shot(
    '10-special-round',
    'The Hot Seat special round: Confident Carl in the hot seat, with the reveal showing the other players’ predictions paying off.',
    'Special rounds bend the rules.',
  ),
  graham: shot(
    '11-graham-host',
    'Close-up of Graham the host with his speech bubble: “Ladies, gentlemen and Gary — welcome to THE BIG WRONG!”',
    'Meet Graham. He has opinions.',
  ),
  npcs: shot(
    '12-npc-characters',
    'The Add an NPC picker showing six rivals with personality bios and Easy, Normal, Hard and Expert difficulty settings.',
    'Six NPC rivals, each with strengths and blind spots.',
  ),
  leaderboard: shot(
    '13-live-leaderboard',
    'Round complete screen: Brainbox Barry wins the round, with points gained this round and running totals for all six players.',
    'Standings after every round.',
  ),
  results: shot(
    '14-final-results',
    'Final results: “Confident Carl WINS!”, a three-place podium, the final standings and six end-of-match awards.',
    'Glory for one. Awards for everyone else.',
  ),
  geoRevealCopacabana: shot(
    'geo-reveal-copacabana',
    'Geography reveal for Copacabana Beach, Brazil: every player’s pin on the map, the true location and each player’s distance and points.',
    'The reveal: every pin, the true spot and the distances.',
    'extras',
  ),
  geoRevealVenice: shot(
    'geo-reveal-venice',
    'Geography reveal for St Mark’s Square, Venice: the aerial clue, all player pins across Europe and the points awarded.',
    'Venice, and a map full of near misses.',
    'extras',
  ),
  nameThatThingReveal: shot(
    'name-that-thing-reveal',
    'Name That Thing reveal: all four clues shown and the answer, Stranger Things, with points per player.',
    'All four clues, one answer: Stranger Things.',
    'extras',
  ),
  hotSeatPrediction: shot(
    'hot-seat-prediction',
    'The Hot Seat prediction step: players choose whether Confident Carl will nail it or crumble.',
    'Will Carl crack it? Everyone else predicts.',
    'extras',
  ),
  wager: shot(
    'wager',
    'The Wager step: a player sets a stake of 600 points before seeing the question.',
    'Stake your points before you see the question.',
    'extras',
  ),
  millionPoundReveal: shot(
    'million-pound-reveal',
    'The Million Pound Question reveal: Google Gemma answers correctly and climbs the ladder while the others play along.',
    'Correct, and up the ladder.',
    'extras',
  ),
  knowItAllReveal: shot(
    'know-it-all-reveal',
    'The Know-It-All reveal: the correct answer, Nicholas II, with points for each player.',
    'Speed pays. Hesitation doesn’t.',
    'extras',
  ),
  resultsFull: shot(
    'final-results-full-page',
    'The full results page, including the podium, standings, awards and the Rematch, Return to Lobby and Main Menu buttons.',
    'The whole results page, through to the rematch.',
    'extras',
    1568,
  ),
} satisfies Record<string, GalleryShot>;

/** Gallery order recommended by the package (Graham is shown beside the host section, and last in the gallery). */
export const TBW_GALLERY: GalleryShot[] = [
  TBW_SHOTS.menu,
  TBW_SHOTS.lobby,
  TBW_SHOTS.npcs,
  TBW_SHOTS.showdown,
  TBW_SHOTS.geography,
  TBW_SHOTS.nameThatThing,
  TBW_SHOTS.millionPound,
  TBW_SHOTS.realOrRubbish,
  TBW_SHOTS.howMuch,
  TBW_SHOTS.knowItAll,
  TBW_SHOTS.special,
  TBW_SHOTS.leaderboard,
  TBW_SHOTS.results,
  TBW_SHOTS.graham,
  TBW_SHOTS.geoRevealCopacabana,
  TBW_SHOTS.geoRevealVenice,
  TBW_SHOTS.nameThatThingReveal,
  TBW_SHOTS.hotSeatPrediction,
  TBW_SHOTS.wager,
  TBW_SHOTS.millionPoundReveal,
  TBW_SHOTS.knowItAllReveal,
  TBW_SHOTS.resultsFull,
];

export const TBW_LOGO = {
  src: `${BASE}/logo-640.webp`,
  srcLarge: `${BASE}/logo-1186.webp`,
  width: 1186,
  height: 648,
  alt: 'THE BIG WRONG',
};

export const theBigWrong: Game = {
  slug: 'the-big-wrong',
  title: 'THE BIG WRONG',
  tagline: 'THINK YOU KNOW EVERYTHING? PROVE IT.',
  seoDescription:
    'Case study: THE BIG WRONG, an original multiplayer browser game show by LIVETT GAME STUDIOS. Six game modes, NPC rivals and Graham, a host with opinions.',
  summary:
    'An original multiplayer game show for the browser. Up to six players, or rival NPCs with real personalities, battle through geo-guessing, tune identification, a million-pound money ladder and rule-breaking special rounds, all hosted by the gloriously unimpressed Graham. 3,214 questions. One podium.',
  description:
    'THE BIG WRONG is a multiplayer trivia and party game built around the format of a television game show. Up to six contestants, friends in a room or computer-controlled rivals, play a hosted match of around ten rounds.\n\nIt’s not a quiz app with a timer bolted on. Each match is a produced show.',
  studio: 'LIVETT GAME STUDIOS',
  genres: ['Multiplayer', 'Trivia', 'Party', 'Game show'],
  platforms: ['Web'],
  platformNote: 'Desktop and mobile browsers',
  players: '1–6 per room',
  playerRange: [1, 6],
  status: 'feature-complete',
  techTags: ['React', 'TypeScript', 'Supabase', 'Web Audio', 'Leaflet'],
  cover: {
    src: `${BASE}/title-screen-1280.webp`,
    alt: 'THE BIG WRONG title screen with the game logo, menu and Graham the host.',
    width: 1280,
    height: 720,
  },
  hero: {
    src: TBW_SHOTS.geography.full,
    alt: TBW_SHOTS.geography.alt,
    width: 1920,
    height: 1080,
  },
  logo: { src: TBW_LOGO.src, alt: TBW_LOGO.alt, width: TBW_LOGO.width, height: TBW_LOGO.height },
  socialImage: {
    src: `${BASE}/the-big-wrong-og.jpg`,
    alt: 'THE BIG WRONG title screen: “Think you know everything? Wonderful. Let’s ruin that.”',
    width: 1200,
    height: 630,
  },
  screenshots: TBW_GALLERY.filter((s) => s.group === 'screens'),
  storeLinks: [],
  accent: 'sunset',
  featured: true,
  cardStack: [TBW_SHOTS.geography, TBW_SHOTS.millionPound],
  caseStudy: 'the-big-wrong',
};
