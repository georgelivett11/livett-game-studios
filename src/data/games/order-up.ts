import type { Game, GameImage } from '../../types/game';

/**
 * ORDER UP!: media and portfolio entry.
 * Source of truth: the ORDER UP! portfolio pack (December 2026). Every image
 * is a capture of the live game at https://order-up-kitchen.netlify.app.
 * Landscape captures are 1920×1080; the two phone captures are 1170×2532.
 */

const BASE = '/games/order-up';

export const ORDER_UP_PLAY_URL = 'https://order-up-kitchen.netlify.app';

export interface OrderShot extends GameImage {
  /** Full-size version for the lightbox. */
  full: string;
  caption: string;
  /** Two-digit number from the pack, e.g. "03". */
  number: string;
  orientation: 'landscape' | 'portrait';
}

const landscape = (file: string, caption: string, alt: string): OrderShot => ({
  src: `${BASE}/shots/${file}-960.webp`,
  full: `${BASE}/shots/${file}-1920.webp`,
  width: 1920,
  height: 1080,
  alt,
  caption,
  number: file.slice(0, 2),
  orientation: 'landscape',
});

const phone = (file: string, caption: string, alt: string): OrderShot => ({
  src: `${BASE}/shots/${file}-585.webp`,
  full: `${BASE}/shots/${file}-1170.webp`,
  width: 1170,
  height: 2532,
  alt,
  caption,
  number: file.slice(0, 2),
  orientation: 'portrait',
});

export const ORDER_SHOTS = {
  title: landscape(
    '01-title-screen',
    'Welcome to the seafront.',
    'ORDER UP! title screen: the logo and menu on a striped takeaway sign, in front of a sunny 3D street of restaurants with Gus the seagull on the pavement.',
  ),
  operator: landscape(
    '02-operator-kitchen',
    'The operator’s view. No recipes anywhere.',
    'The 3D kitchen at Bun Voyage: grill, fryer, prep board and drinks fountain along a counter, with a ticket for one Smoke Signal burger.',
  ),
  burger: landscape(
    '03-building-a-burger',
    'Building a Sunrise Shift, layer by layer.',
    'The operator’s prep board with a seven-layer burger on it and trays of buns, cheese and salad to choose from.',
  ),
  handbook: landscape(
    '04-specialist-handbook',
    'The same moment, from the specialist’s side.',
    'The handbook’s burger page, with numbered layers for each recipe, including the Sunrise Shift the operator is building.',
  ),
  pizzaBench: landscape(
    '05-pizza-bench',
    'Half this, half that, fully your problem.',
    'The pizza bench at Crust Issues: a half-and-half pizza with toppings chosen separately for each side.',
  ),
  pizzaOven: landscape('06-pizza-oven', 'Right heat, right mode, right second.', 'A deep-pan pizza in the oven, with temperature, oven mode and a running timer.'),
  dessert: landscape(
    '07-dessert-counter',
    'Load-bearing whipped cream.',
    'A strawberry sundae with sauce, cream, nuts and a cherry under the ice cream machine at Sundae Service.',
  ),
  raccoon: landscape(
    '08-raccoon',
    'Describe the raccoon. Quickly.',
    'A raccoon emergency at The Graveyard Shift: it is holding a spoon, and the operator must choose a lure and an exit with 53 seconds left.',
  ),
  customer: landscape(
    '09-difficult-customer',
    '“This chip looked at me.”',
    'A furious customer in a bowler hat, with six possible responses and 77 seconds to give three in the right order.',
  ),
  emergencies: landscape(
    '10-handbook-emergencies',
    'You diagnose. Neither of you panics.',
    'The handbook’s emergencies page, with lookup tables for machine errors and a power cut.',
  ),
  graveyard: landscape(
    '11-graveyard-shift',
    'Open late. Nobody remembers why.',
    'The Graveyard Shift at night: a purple-tiled kitchen, a night bus driver at the hatch and a ticket for a secret menu dish.',
  ),
  reactor: landscape(
    '12-test-kitchen-reactor',
    'Is it food? That is what the form is for.',
    'The reactor at Test Kitchen 9: a glowing green specimen in a glass chamber, with controls for flasks, heat, spin and pulses.',
  ),
  career: landscape(
    '13-career-street',
    'From one takeaway to a food empire.',
    'Career mode: the seafront with Gullible’s Takeaway open, boarded-up shops for sale beside it, and the first shifts to play.',
  ),
  challenge: landscape(
    '14-challenge-mode',
    'Each one breaks something you relied on.',
    'Challenge Mode: twelve shifts such as Lights Out, Seeing Double and Lost in Translation, with difficulty ratings.',
  ),
  collection: landscape(
    '15-restaurant-collection',
    'Every dish, up close.',
    'The restaurant collection showing Bun Voyage, its full menu and a 3D burger to turn round.',
  ),
  roomCode: landscape(
    '16-room-code',
    'Four digits and a phone call.',
    'A new room with its four-digit code, waiting for player two, and a note to start a phone or video call.',
  ),
  results: landscape('17-results', 'Kitchen Legends.', 'The results screen: gold medal, five stars, an itemised receipt and new achievements.'),
  phoneRecipes: phone(
    '18-phone-recipes',
    'The handbook works on a phone.',
    'The specialist’s handbook on a phone, showing the Double Trouble burger layer by layer.',
  ),
  phoneEmergencies: phone('19-phone-emergencies', 'Emergencies, in your pocket.', 'The handbook’s emergencies page on a phone.'),
} satisfies Record<string, OrderShot>;

export type OrderShotKey = keyof typeof ORDER_SHOTS;

export interface OrderGalleryGroup {
  id: string;
  title: string;
  shots: OrderShotKey[];
}

export const ORDER_GALLERY_GROUPS: OrderGalleryGroup[] = [
  { id: 'gallery-street', title: 'The street', shots: ['title', 'career', 'collection', 'roomCode'] },
  { id: 'gallery-kitchen', title: 'In the kitchen', shots: ['operator', 'burger', 'pizzaBench', 'pizzaOven', 'dessert', 'reactor'] },
  { id: 'gallery-handbook', title: 'The handbook', shots: ['handbook', 'emergencies', 'phoneRecipes', 'phoneEmergencies'] },
  { id: 'gallery-wrong', title: 'When it goes wrong', shots: ['raccoon', 'customer', 'graveyard', 'challenge'] },
  { id: 'gallery-closing', title: 'Closing time', shots: ['results'] },
];

/** Every screenshot in gallery order, for the lightbox. */
export const ORDER_GALLERY: OrderShot[] = ORDER_GALLERY_GROUPS.flatMap((group) => group.shots.map((key) => ORDER_SHOTS[key]));

const S = ORDER_SHOTS;

export const orderUp: Game = {
  slug: 'order-up',
  title: 'ORDER UP!',
  tagline: 'One of you cooks. The other has the handbook. Talk.',
  seoTitle: 'ORDER UP!: A Two-Player Co-op Kitchen Game | LIVETT GAME STUDIOS',
  seoDescription:
    'ORDER UP! by LIVETT GAME STUDIOS: a two-player co-op browser game. One of you runs a 3D kitchen, the other has the handbook. Play it free.',
  summary:
    'A two-player co-op kitchen game for the browser. The operator runs a 3D kitchen but has no recipes. The specialist has the handbook but never sees the kitchen. Ring each other up, talk it through, and get the food out before the customers, the smoke alarm or the raccoon get the better of you.',
  description: `ORDER UP! is a two-player co-op game about talking to each other. One player is the operator, standing in a 3D kitchen full of grills, fryers, ovens and impatient customers, with no recipes at all. The other is the specialist, who has the handbook and cannot see the kitchen. Neither can finish a shift alone.

There is no chat in the game, on purpose. Players start their own phone or video call, share a four-digit room code and work it out between them: which burger, which bun, how hot, how long, and what the raccoon is holding. The handbook is reissued every shift, so learning the answers by heart does not help.

Pairs build a seafront food empire from one small takeaway to Gullible Tower, across twelve career restaurants and a midnight one, The Graveyard Shift. Along the way there are power cuts, health inspectors, difficult customers and Gus, a seagull with opinions.`,
  studio: 'LIVETT GAME STUDIOS',
  genres: ['Co-op', 'Multiplayer', 'Communication', 'Cooking'],
  platforms: ['Web'],
  platformNote: 'Desktop and mobile browsers',
  players: '2 players, online co-op',
  playerRange: [2, 2],
  status: 'feature-complete',
  releaseDate: '28 December 2026',
  techTags: ['React 19', 'TypeScript', 'Three.js', 'Vite', 'Netlify Functions', 'Netlify Blobs'],
  cover: { src: S.burger.src, alt: S.burger.alt, width: 960, height: 540 },
  hero: { src: S.operator.full, alt: S.operator.alt, width: 1920, height: 1080 },
  cardStack: [
    { src: S.handbook.src, alt: S.handbook.alt, width: 960, height: 540 },
    { src: S.dessert.src, alt: S.dessert.alt, width: 960, height: 540 },
  ],
  screenshots: ORDER_GALLERY,
  logo: { src: `${BASE}/logo-640.webp`, alt: 'ORDER UP!', width: 640, height: 329 },
  socialImage: {
    src: `${BASE}/order-up-og.jpg`,
    alt: 'ORDER UP! logo beside a sunny seafront street of takeaways, with Gus the seagull on the pavement.',
    width: 1200,
    height: 630,
  },
  playUrl: ORDER_UP_PLAY_URL,
  storeLinks: [{ label: 'Play ORDER UP!', href: ORDER_UP_PLAY_URL }],
  featured: true,
  accent: 'diner',
  caseStudy: 'order-up',
  cardCta: 'Explore the game',
};

/** The 1186px logo, for high-density screens. */
export const ORDER_UP_LOGO_2X = `${BASE}/logo-1186.webp`;
