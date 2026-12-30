import type { Game, GameImage } from '../../types/game';

/**
 * HOUSE EDGE: media and portfolio entry.
 * Source of truth: the HOUSE EDGE portfolio pack (December 2026). Every
 * screenshot is a 1440×810 capture of the game, with a 960px version for
 * smaller screens. HOUSE EDGE is fiction for players aged 18 and over and uses
 * in-game currency only.
 */

const BASE = '/games/house-edge';

export const HOUSE_EDGE_PLAY_URL = 'https://house-edge-game.netlify.app';

/** Shown clearly on the game page, word for word. */
export const HOUSE_EDGE_NOTICE =
  'HOUSE EDGE is a work of fiction for players aged 18 and over. It uses in-game currency only. No real money can be spent, won or withdrawn.';

export interface HouseShot extends GameImage {
  /** 1440px version for the full-screen viewer. */
  full: string;
  caption: string;
  /** Two-digit number from the pack, e.g. "06". */
  number: string;
}

const shot = (file: string, caption: string, alt: string): HouseShot => ({
  src: `${BASE}/shots/${file}-960.webp`,
  full: `${BASE}/shots/${file}-1440.webp`,
  width: 1440,
  height: 810,
  alt,
  caption,
  number: file.slice(0, 2),
});

export interface HouseGalleryGroup {
  id: string;
  title: string;
  shots: HouseShot[];
}

export const HOUSE_GALLERY_GROUPS: HouseGalleryGroup[] = [
  {
    id: 'gallery-arriving',
    title: 'Arriving',
    shots: [
      shot('01-main-menu', 'The main menu, with the casino alive behind it', 'HOUSE EDGE main menu: the neon logo and menu options over a busy casino floor with a green car on a turntable'),
      shot('02-front-entrance', 'The front entrance after dark', 'Purple casino building at night with pink neon strips, a glowing HOUSE EDGE sign and a red carpet'),
      shot('03-character-creator', 'Choose who you are before you walk in', 'Character creator showing a full-body character beside sliders for build, figure and height'),
      shot('04-follow-the-arrows', 'A goal card and gold arrows show new players where to go', 'First-person view of the red carpet with gold arrows leading to the doors and a card reading Go inside'),
      shot('05-grand-lobby', 'The Grand Lobby and its crown fountain', 'Marble lobby with a crown-topped fountain, chandelier and a board showing jackpot totals'),
    ],
  },
  {
    id: 'gallery-building',
    title: 'The building',
    shots: [
      shot('06-main-floor', 'The Main Floor', 'Casino floor with a green vintage car on a lit turntable, a chandelier and a red staircase'),
      shot('07-roulette-pit', 'A busy night at the roulette tables', 'Guests seated around two roulette tables while dealers call the numbers'),
      shot('08-grand-staircase', 'The whole floor from the top of the grand staircase', 'Looking down a red-carpeted staircase over the symmetrical casino floor'),
      shot('09-prize-wheel', 'Trying their luck at the Big Six wheel', 'Two guests standing at a large illuminated prize wheel'),
      shot('10-slot-alley', 'Slot Alley', 'Rows of glowing slot machines in a blue and purple neon room'),
      shot('11-spade-bar', 'The Spade Bar', 'Teal and wood bar with a backlit wall of coloured bottles and a row of stools'),
      shot('12-gilt-restaurant', 'The Gilt Restaurant', 'Bright restaurant with white tablecloths, chandeliers and city lights through the windows'),
      shot('13-banking-hall', 'The Banking Hall, where cash becomes chips', 'Cashier windows with brass bars and rope barriers in a pale green hall'),
      shot('14-bingo-parlour', 'The Bingo and Keno Parlour', 'Colourful bingo hall in pink and teal with guests and staff'),
      shot('15-poker-room', 'The Poker Room', 'Green poker room with players around several tables'),
      shot('16-high-roller-salon', 'The High-Roller Room', 'Deep blue room with a white-haired guest seated at a private table'),
      shot('17-velvet-lounge', 'The Velvet, for members only', 'Plum-coloured lounge with teal sofas and a large glowing aquarium'),
      shot('18-hotel-reception', 'The hotel reception', 'Hotel desk with a receptionist and a wall of room keys'),
      shot('19-room-101', 'Room 101, yours for the night', 'Hotel room with a red velvet bed, purple wallpaper and parquet floor'),
      shot('20-private-game', 'A private poker game upstairs', 'Small private room with a blue poker table, a dealer and one guest'),
      shot('21-surveillance-room', 'The room that is always watching', 'Blue-lit surveillance room with a wall of camera screens and an operator'),
      shot('22-slot-workshop', 'The slot machine workshop', 'Workshop with a red machine on a stand, spare parts and a tool wall'),
      shot('23-staff-room', 'The staff room', 'Bright yellow staff room with a table football game and checkerboard floor'),
      shot('24-basement-game', 'The basement. Cash only', 'Red brick basement with a single card table under a green neon sign reading CASH ONLY'),
    ],
  },
  {
    id: 'gallery-tables',
    title: 'The tables',
    shots: [
      shot('25-blackjack', 'Three blackjack hands at once against a dealer showing 3', 'Red blackjack table with three player hands, side-bet circles and a dealer'),
      shot('26-roulette-bets', 'Bets down on the high-stakes roulette table', 'Roulette layout with purple chips placed next to a wooden wheel'),
      shot('27-roulette-wheel', 'The ball in motion on the American wheel', 'Close-up of a spinning roulette wheel with a white ball on the rim'),
      shot('28-baccarat', 'Punto Banco: Player wins, 7 to 6', 'Green baccarat table with player and banker hands face up'),
      shot('29-craps', 'Craps. The point is 6', 'Blue craps table with chips on the pass line and dice on the felt'),
      shot('30-sic-bo', 'Sic Bo: three dice under the dome', 'Close-up of three red dice under a glass dome on a red table'),
      shot('31-big-six-wheel', 'The Big Six wheel, mid-spin', 'Large multicoloured prize wheel edged with light bulbs beside a dealer'),
      shot('32-casino-war', 'A tie at Casino War', 'Orange Casino War table with two tied cards and the choice to go to war'),
      shot('33-three-card-poker', 'A flush at Three Card Poker', 'Purple Three Card Poker table with the player holding a flush'),
      shot('34-caribbean-stud', 'Caribbean Stud', 'Teal Caribbean Stud table with five cards dealt to the player'),
      shot('35-pai-gow-poker', 'Pai Gow Poker: split seven cards into two hands', 'Gold Pai Gow table with seven large cards ready to be split'),
      shot('36-texas-holdem', 'Texas Hold’em, all five cards down', 'Green poker table with five community cards and opponents hiding their hands'),
      shot('37-omaha', 'Pot-limit Omaha', 'Purple poker table with four hole cards and a full board'),
      shot('38-five-card-draw', 'Five-Card Draw, the old way', 'Orange poker table with five cards in hand and an opponent raising'),
      shot('39-poker-tournament', 'On stage for the nightly poker tournament', 'Red tournament table with six players left and stacks shown'),
    ],
  },
  {
    id: 'gallery-machines',
    title: 'Machines and draws',
    shots: [
      shot('40-slot-lucky-orchard', 'Lucky Orchard', 'Classic fruit slot machine with two cherries lined up'),
      shot('41-slot-sevens-ablaze', 'Sevens Ablaze', 'Red three-reel slot machine with three bars on a diagonal'),
      shot('42-slot-cosmic-cashier', 'Cosmic Cashier', 'Space-themed slot machine with stars, rockets and comets'),
      shot('43-slot-house-crown', 'House Crown and its growing jackpot', 'Purple slot machine with crown symbols and a jackpot counter'),
      shot('44-slot-diner-59', 'Diner 59', 'Diner-themed slot machine with burgers, fries and a jukebox'),
      shot('45-slot-discotheque-zero', 'Discotheque Zero', 'Disco slot machine with vinyl records and a mirror ball'),
      shot('46-slot-dragon-ledger', 'Dragon Ledger', 'Red slot machine with dragon, tiger and abacus symbols'),
      shot('47-slot-gold-rush-gary', 'Gold Rush Gary', 'Mining slot machine with gems, pickaxes and a bearded prospector'),
      shot('48-slot-neon-koi', 'Neon Koi', 'Pink and blue slot machine with turtles, fans and lanterns'),
      shot('49-slot-moon-mob', 'Moon Mob', 'Night-themed slot machine with foxes, owls and bats'),
      shot('50-slot-pharaohs-overtime', 'Pharaoh’s Overtime', 'Gold Egyptian slot machine with scarabs, eyes and ankhs'),
      shot('51-slot-deep-sixer', 'Deep Sixer', 'Teal underwater slot machine with a submarine and squid'),
      shot('52-slot-penny-arcade', 'Penny Arcade', 'Retro arcade slot machine with pixel aliens and ghosts'),
      shot('53-slot-vault-88', 'Vault 88', 'Green heist slot machine with diamonds, watches and a jackpot counter'),
      shot('54-video-poker', 'Video poker: Jacks or Better', 'Video poker screen with a pair of sevens held'),
      shot('55-video-poker-deuces', 'Video poker: Deuces Wild', 'Video poker screen with a pair of jacks held'),
      shot('56-keno', 'Five of six numbers hit at keno', 'Keno board with drawn numbers lit in teal and yellow'),
      shot('57-bingo', 'Eyes down for bingo', 'Bingo screen with two cards, called numbers marked and a caller ball'),
    ],
  },
  {
    id: 'gallery-people',
    title: 'People and trouble',
    shots: [
      shot('58-margo-vance', 'Margo Vance, professional poker player', 'Conversation with a dark-haired poker player and a list of replies'),
      shot('59-coco-delacroix', 'Coco Delacroix, party organiser', 'Conversation with a guest in a pink dress in the lounge'),
      shot('60-baron-otto', 'Baron Otto Kestrel', 'Conversation with a white-haired baron in a burgundy dinner jacket'),
      shot('61-enzo-moretti', 'Enzo Moretti, head barman', 'Conversation with a moustached barman in front of glowing bottles'),
      shot('62-beatrice-okafor', 'Beatrice Okafor, grandmother of eleven', 'Conversation with an older guest in an orange coat and yellow scarf'),
      shot('63-keep-the-count', 'A quick memory game if you try to bend the rules', 'Memory mini-game with eight playing cards, one highlighted'),
      shot('64-security-steps-in', 'Security would like a word', 'A security guard questioning the player on the casino floor with four replies'),
    ],
  },
  {
    id: 'gallery-phone',
    title: 'Phone, style and extras',
    shots: [
      shot('65-phone', 'The phone, always in your pocket', 'A hand holding a smartphone with eleven app icons'),
      shot('66-phone-map', 'Tap a place and the arrows take you there', 'Phone showing a coloured map of the building and a Take me to list'),
      shot('67-phone-banking', 'Current account, savings and loans', 'Phone banking app showing a balance and transfer buttons'),
      shot('68-phone-rewards', 'Climb the membership ladder', 'Phone rewards app with a silver membership card and items to claim'),
      shot('69-phone-profile', 'What people say about you', 'Phone profile page with statistics and reputation bars'),
      shot('70-phone-events', 'Something is always on', 'Phone events app listing tournaments, bingo and parties'),
      shot('71-crown-boutique', 'Dressing up at the Crown Boutique', 'Character in a red dinner jacket and gold bow tie beside a clothes shop menu'),
      shot('72-how-to-play', 'Plain rules at every table', 'Blackjack table with a panel explaining the game in four short steps'),
      shot('73-photo-mode', 'Photo mode', 'Camera viewfinder framing a guest in a red gown beside the grand staircase'),
    ],
  },
];

/** All 73 screenshots in gallery order, for the full-screen viewer. */
export const HOUSE_GALLERY: HouseShot[] = HOUSE_GALLERY_GROUPS.flatMap((group) => group.shots);

/** Look up a screenshot by its file number, e.g. shotNo('06'). */
export const shotNo = (number: string): HouseShot => {
  const found = HOUSE_GALLERY.find((item) => item.number === number);
  if (!found) throw new Error(`No HOUSE EDGE screenshot ${number}`);
  return found;
};

export const HOUSE_EDGE_LOGO: GameImage = { src: `${BASE}/logo-640.webp`, alt: 'HOUSE EDGE', width: 640, height: 357 };

const card = (number: string): GameImage => {
  const item = shotNo(number);
  return { src: item.src, alt: item.alt, width: 960, height: 540 };
};

export const houseEdge: Game = {
  slug: 'house-edge',
  title: 'HOUSE EDGE',
  tagline: 'Three hundred pounds in your pocket. A door that opens by itself.',
  seoTitle: 'HOUSE EDGE: A First-Person Casino Sandbox | LIVETT GAME STUDIOS',
  seoDescription:
    'Explore HOUSE EDGE, a first-person 3D casino sandbox you can play in your browser. 21 areas, 29 tables, 14 slot machine designs and a building full of people who remember you.',
  summary:
    'A first-person 3D casino sandbox that runs in the browser. Walk the floor, play the tables, make friends, borrow from the wrong people and try not to get thrown out. Everyone in the building has their own money, moods and secrets.',
  description: `You arrive with £300 in cash and nobody knows your name. What happens next is up to you. Play it straight at the tables, work your way up to the members' lounge, get to know the regulars, or learn a few tricks and hope security is looking the other way.

A first-person 3D casino sandbox that runs in the browser. Walk the floor, play the tables, make friends, borrow from the wrong people and try not to get thrown out. Everyone in the building has their own money, moods and secrets.

${HOUSE_EDGE_NOTICE}`,
  studio: 'LIVETT GAME STUDIOS',
  genres: ['Simulation', 'Sandbox', 'RPG', 'Casino'],
  platforms: ['Web'],
  platformNote: 'Desktop browsers, keyboard and mouse',
  players: 'Single player',
  playerRange: [1, 1],
  status: 'playable',
  techTags: ['Three.js', 'React', 'TypeScript'],
  cover: { src: `${BASE}/cover-1280.webp`, alt: 'The HOUSE EDGE casino floor', width: 1280, height: 720 },
  hero: { src: shotNo('06').full, alt: shotNo('06').alt, width: 1440, height: 810 },
  cardStack: [card('25'), card('10')],
  screenshots: HOUSE_GALLERY,
  logo: HOUSE_EDGE_LOGO,
  socialImage: {
    src: `${BASE}/house-edge-og.jpg`,
    alt: 'The HOUSE EDGE logo and main menu over the casino floor, with a green car on a turntable and a red staircase.',
    width: 1200,
    height: 630,
  },
  playUrl: HOUSE_EDGE_PLAY_URL,
  storeLinks: [{ label: 'Play HOUSE EDGE', href: HOUSE_EDGE_PLAY_URL }],
  featured: true,
  accent: 'casino',
  caseStudy: 'house-edge',
  cardCta: 'Explore the game',
};
