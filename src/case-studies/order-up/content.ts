/**
 * ORDER UP! case-study copy. Every figure and name comes from the ORDER UP!
 * portfolio pack (December 2026). Nothing here is a review, award, player
 * count, price or plan.
 */

export const NUMBERS = [
  { value: '13', label: 'Restaurants' },
  { value: '64', label: 'Recipes' },
  { value: '101', label: 'Ingredients' },
  { value: '56', label: 'Shift types' },
  { value: '9', label: 'Emergencies' },
  { value: '7', label: 'Modes' },
  { value: '5', label: 'Difficulties' },
  { value: '26', label: 'Achievements' },
] as const;

export const TICKET = [
  { term: 'Players', value: '2, online co-op' },
  { term: 'Platform', value: 'Web browser, desktop and mobile' },
  { term: 'Set-up', value: 'Operator best on a computer; the specialist can use a phone' },
  { term: 'Voice', value: 'Your own phone or video call' },
  { term: 'Released', value: '28 December 2026' },
  { term: 'Status', value: 'Feature-complete' },
  { term: 'Studio', value: 'LIVETT GAME STUDIOS' },
] as const;

export const SHIFT_STEPS = [
  { title: 'Share the code, start a call', text: 'One player opens a room and reads out its four-digit code. You talk on your own phone or video call; the game has no chat.' },
  { title: 'An order comes in', text: 'A customer reaches the hatch and a ticket appears in the operator’s kitchen. The clock starts.' },
  { title: 'The operator reads out what they see', text: 'What is on the ticket, what the machines say, what is on the board, what the raccoon is holding. Only the operator can see it.' },
  { title: 'The specialist finds the answer', text: 'This shift’s handbook has the recipes, the settings and the fixes for when things go wrong. Only the specialist can read it.' },
  { title: 'The operator cooks, packs and serves', text: 'Layer by layer, at the right heat, into the right packaging and out through the pass.' },
  { title: 'Receipt, medal and money', text: 'Each shift ends with an itemised receipt and a medal, and the takings go towards the pair’s career.' },
] as const;

export const RESTAURANTS: { name: string; kind?: string }[] = [
  { name: 'Gullible’s Takeaway', kind: 'Where it starts' },
  { name: 'Bun Voyage', kind: 'Burgers' },
  { name: 'The Coop', kind: 'Fried chicken' },
  { name: 'Crust Issues', kind: 'Pizza' },
  { name: 'Grounds for Concern', kind: 'Coffee' },
  { name: 'Sundae Service', kind: 'Desserts' },
  { name: 'Meals on Gulls', kind: 'Food truck' },
  { name: 'Gullible’s Express' },
  { name: 'Honk & Go', kind: 'Drive-thru' },
  { name: 'Gullible’s Flagship' },
  { name: 'Test Kitchen 9', kind: 'Experimental food' },
  { name: 'Gullible Tower', kind: 'Top of the empire' },
];

export const MIDNIGHT = { name: 'The Graveyard Shift', kind: 'Midnight' } as const;

/** Descriptions only where the pack's screenshots show the emergency. */
export const EMERGENCIES: { name: string; text?: string }[] = [
  { name: 'Machine error', text: 'The handbook has lookup tables for machine errors.' },
  { name: 'Power cut', text: 'The handbook covers this too.' },
  { name: 'Gas pressure' },
  { name: 'Health inspector' },
  { name: 'Difficult customer', text: 'Six possible responses. Give three, in the right order, before time runs out.' },
  { name: 'Raccoon', text: 'Describe it and what it is holding, then choose a lure and an exit.' },
  { name: 'Smoke alarm' },
  { name: 'Till lockout' },
  { name: 'Jammed glyph dial' },
];

/** Descriptions only where the pack describes the mode. */
export const MODES: { name: string; text?: string }[] = [
  { name: 'Career', text: 'From one small takeaway to Gullible Tower, saved online for the pair.' },
  { name: 'Quick Play' },
  { name: 'Random Shift' },
  { name: 'Daily Special' },
  { name: 'Challenge Mode', text: 'Twelve shifts, each one breaking something you relied on: Lights Out, Seeing Double, Lost in Translation and more.' },
  { name: 'Endless Rush' },
  { name: 'Night Shift' },
];

export const DIFFICULTIES = ['Training Shift', 'Lunch Rush', 'Full House', 'Kitchen Nightmare', 'Health Inspection'] as const;

export const BUILD_POINTS = [
  {
    title: 'The server runs the kitchen',
    text: 'The kitchen runs on the server, not in either browser, so both players see one true version of the shift. Either of you can drop out and rejoin.',
  },
  {
    title: 'A new handbook every shift',
    text: 'The handbook is generated fresh for every shift, so remembering last time’s answers does not help. You have to talk.',
  },
  {
    title: 'Made in code',
    text: 'The food, the kitchens and the seafront street are 3D models built in code, and every sound is synthesised. The game ships with no model or audio files.',
  },
  {
    title: 'Saved per pair, no account',
    text: 'Career progress is saved online for each pair of players. Nobody has to create an account.',
  },
] as const;

export const TESTING = [
  '106 automated unit tests passing',
  'Tested in Chrome and Edge',
  'The operator is best on a computer; the specialist can use a phone',
] as const;
