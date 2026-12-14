/**
 * Contact form contract shared by the browser form and the server function.
 * Keeping one source of truth guarantees client hints and server rules agree;
 * the server always re-validates and is the final authority.
 */

export const ENQUIRY_TYPES = [
  'General Enquiry',
  'Collaboration',
  'Business Enquiry',
  'Press and Media',
  'Other',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 20, max: 5000 },
} as const;

/** Maximum accepted request body in bytes (generous for a 5,000 char message in UTF-8). */
export const MAX_BODY_BYTES = 24_000;

/** Submissions completed faster than this are almost certainly automated. */
export const MIN_FILL_TIME_MS = 1200;

export interface ContactPayload {
  name: string;
  email: string;
  enquiryType: EnquiryType | '';
  subject: string;
  message: string;
  consent: boolean;
  /** Honeypot. Real visitors never see or fill this field. */
  website: string;
  /** Milliseconds the visitor spent on the form before submitting. */
  elapsedMs: number;
}

export type ContactField = 'name' | 'email' | 'enquiryType' | 'subject' | 'message' | 'consent';
export type ContactErrors = Partial<Record<ContactField, string>>;

export interface CleanContact {
  name: string;
  email: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
// Control characters other than tab / newline / carriage return.
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const LINE_BREAKS = /[\r\n\u2028\u2029]/;

const asString = (value: unknown): string => (typeof value === 'string' ? value : '');

export function isEnquiryType(value: unknown): value is EnquiryType {
  return typeof value === 'string' && (ENQUIRY_TYPES as readonly string[]).includes(value);
}

export function isValidEmail(value: string): boolean {
  return value.length <= LIMITS.email.max && EMAIL_PATTERN.test(value);
}

/**
 * Validates and normalises untrusted input. Returns either cleaned data or a
 * map of human-readable, field-specific error messages.
 */
export function validateContact(
  input: Partial<Record<keyof ContactPayload, unknown>>,
): { ok: true; data: CleanContact } | { ok: false; errors: ContactErrors } {
  const errors: ContactErrors = {};

  const name = asString(input.name).replace(CONTROL_CHARS, '').trim();
  const email = asString(input.email).trim();
  const enquiryType = input.enquiryType;
  const subject = asString(input.subject).replace(CONTROL_CHARS, '').trim();
  const message = asString(input.message).replace(CONTROL_CHARS, '').replace(/\r\n?/g, '\n').trim();

  if (!name) errors.name = 'Please enter your full name.';
  else if (name.length < LIMITS.name.min) errors.name = `Your name must be at least ${LIMITS.name.min} characters.`;
  else if (name.length > LIMITS.name.max) errors.name = `Your name must be ${LIMITS.name.max} characters or fewer.`;
  else if (LINE_BREAKS.test(name)) errors.name = 'Your name cannot contain line breaks.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(email)) errors.email = 'Please enter a valid email address, for example name@example.com.';

  if (!isEnquiryType(enquiryType)) errors.enquiryType = 'Please choose an enquiry type.';

  if (!subject) errors.subject = 'Please enter a subject.';
  else if (subject.length < LIMITS.subject.min) errors.subject = `The subject must be at least ${LIMITS.subject.min} characters.`;
  else if (subject.length > LIMITS.subject.max) errors.subject = `The subject must be ${LIMITS.subject.max} characters or fewer.`;
  else if (LINE_BREAKS.test(subject)) errors.subject = 'The subject cannot contain line breaks.';

  if (!message) errors.message = 'Please enter a message.';
  else if (message.length < LIMITS.message.min) errors.message = `Your message must be at least ${LIMITS.message.min} characters.`;
  else if (message.length > LIMITS.message.max) errors.message = `Your message must be ${LIMITS.message.max.toLocaleString('en-GB')} characters or fewer.`;

  if (input.consent !== true) errors.consent = 'Please confirm you have read the Privacy Policy.';

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { name, email, enquiryType: enquiryType as EnquiryType, subject, message } };
}
