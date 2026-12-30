/**
 * HOUSE EDGE case-study copy. Every fact comes from the HOUSE EDGE portfolio
 * pack (December 2026). Nothing here is a review, award, player count, release
 * date or extra feature, and nothing suggests a player can win anything real.
 */

export const PROJECT_FILE = [
  { term: 'Platform', value: 'Web, desktop browsers' },
  { term: 'Controls', value: 'Keyboard and mouse' },
  { term: 'Genre', value: 'Casino simulation, sandbox, social RPG' },
  { term: 'Players', value: 'Single player' },
  { term: 'Setting', value: 'House Edge, a fictional casino and hotel' },
  { term: 'Status', value: 'Playable now' },
  { term: 'Credit', value: 'Built by Livett Web Designs' },
] as const;

export const KEY_FIGURES = [
  { value: '21', label: 'Areas to explore' },
  { value: '29', label: 'Gaming tables' },
  { value: '14', label: 'Slot machine designs' },
  { value: '30', label: 'Named characters, plus 44 regulars' },
  { value: '8', label: 'Membership levels' },
  { value: '62', label: 'Automated tests' },
] as const;

export type SectionId =
  | 'never-lost'
  | 'the-building'
  | 'the-tables'
  | 'poker'
  | 'machines'
  | 'everybody-remembers'
  | 'always-watching'
  | 'phone'
  | 'look-the-part';

export interface FloorSection {
  id: SectionId;
  numeral: string;
  title: string;
  /** One line for the index, drawn from the section text. */
  short: string;
  text: string;
  /** Screenshot numbers, in the order given in the pack. */
  shots: string[];
}

export const SECTIONS: FloorSection[] = [
  {
    id: 'never-lost',
    numeral: '01',
    title: 'Never lost',
    short: 'A goal card, gold arrows and plain rules at every table.',
    text: 'A card in the corner always gives you one thing to do next, and gold arrows on the floor lead you there. Pick any place on the phone’s map and the arrows take you to it. Every table explains its rules in a few short lines the first time you sit down.',
    shots: ['04', '66', '72'],
  },
  {
    id: 'the-building',
    numeral: '02',
    title: 'One building, 21 areas',
    short: 'From the street entrance to a basement that is not on any map.',
    text: 'The street entrance, Grand Lobby, Main Floor, Slot Alley, Spade Bar, Gilt Restaurant, Poker Room, hotel, members’ lounge, staff areas and a basement that is not on any map. Some doors are open to everyone. Others need status, money or the right friend.',
    shots: ['06', '11', '17', '21', '24'],
  },
  {
    id: 'the-tables',
    numeral: '03',
    title: 'The tables',
    short: 'Blackjack, roulette, baccarat, craps, sic bo and more.',
    text: 'Blackjack with up to four hands at once, European, American and French roulette, baccarat, craps, sic bo, Casino War, the Big Six wheel, Three Card Poker, Caribbean Stud and Pai Gow Poker. Each one has its own table, dealer and rules.',
    shots: ['25', '27', '29', '30'],
  },
  {
    id: 'poker',
    numeral: '04',
    title: 'Poker with people who bluff',
    short: 'Hold’em, Omaha and Five-Card Draw, tournaments and private games.',
    text: 'Texas Hold’em, Omaha and Five-Card Draw against computer opponents with different playing styles, plus scheduled tournaments and private games.',
    shots: ['36', '37', '39'],
  },
  {
    id: 'machines',
    numeral: '05',
    title: 'Machines and draws',
    short: '14 slot machine designs, video poker, keno and bingo.',
    text: '14 original slot machine designs, two kinds of video poker, keno and bingo.',
    shots: ['43', '45', '51', '57'],
  },
  {
    id: 'everybody-remembers',
    numeral: '06',
    title: 'Everybody remembers',
    short: 'Friendships, grudges, favours and loans.',
    text: 'Characters gamble with their own money, hold friendships and grudges, and remember how you treat them. Buy them a drink, ask a favour, lend them money or fall out with them.',
    shots: ['58', '59', '61'],
  },
  {
    id: 'always-watching',
    numeral: '07',
    title: 'Always watching',
    short: 'Draw too much attention and security comes over for a word.',
    text: 'Draw too much attention and security will come over for a word. Talk your way out, or get shown the door.',
    shots: ['64', '63'],
  },
  {
    id: 'phone',
    numeral: '08',
    title: 'A life in your pocket',
    short: 'Banking, messages, the map, rewards and loans on an in-game phone.',
    text: 'An in-game phone for banking, messages, contacts, rewards, the map, your profile, news, events, notes and photos. Manage cash, chips, savings, a credit score and loans, including some you will regret.',
    shots: ['65', '67', '68'],
  },
  {
    id: 'look-the-part',
    numeral: '09',
    title: 'Look the part',
    short: 'A character creator, a clothes shop, a hotel room and photo mode.',
    text: 'A character creator, a clothes shop and barber, a hotel room of your own and a photo mode.',
    shots: ['03', '71', '19', '73'],
  },
];

export const BUILD_NOTES = [
  { title: 'Built with', text: 'Three.js, React and TypeScript.' },
  {
    title: 'Generated in code',
    text: 'The rooms, characters, cards, machines, music and sound effects are all generated in code, with no downloaded 3D models.',
  },
  { title: 'Saves', text: 'The game autosaves and has five save slots, stored on the player’s own device.' },
  { title: 'Tested', text: '62 automated tests.' },
] as const;

/** How many screenshots each gallery group shows before "Show all". */
export const GALLERY_PREVIEW = 6;
