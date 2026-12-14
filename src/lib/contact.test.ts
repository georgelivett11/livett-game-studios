import { describe, expect, it } from 'vitest';
import { isValidEmail, validateContact } from './contact';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  enquiryType: 'Collaboration',
  subject: 'A new idea',
  message: 'Hello! I would love to talk about a collaboration.',
  consent: true,
};

describe('validateContact', () => {
  it('accepts a complete, valid enquiry and trims values', () => {
    const result = validateContact({ ...valid, name: '  Ada Lovelace  ' });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.name).toBe('Ada Lovelace');
  });

  it('reports every missing field on an empty submission', () => {
    const result = validateContact({});
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(['consent', 'email', 'enquiryType', 'message', 'name', 'subject']);
    }
  });

  it('rejects invalid email addresses', () => {
    for (const email of ['plainaddress', 'a@b', 'a b@example.com', 'a@example.c', '<a>@x.com']) {
      expect(isValidEmail(email)).toBe(false);
    }
    expect(isValidEmail('first.last+tag@sub.example.co.uk')).toBe(true);
  });

  it('rejects unknown enquiry types', () => {
    const result = validateContact({ ...valid, enquiryType: 'Hacking' });
    expect(result.ok).toBe(false);
  });

  it('enforces message length limits', () => {
    expect(validateContact({ ...valid, message: 'too short' }).ok).toBe(false);
    expect(validateContact({ ...valid, message: 'x'.repeat(5001) }).ok).toBe(false);
  });

  it('rejects line breaks in the subject (header injection)', () => {
    const result = validateContact({ ...valid, subject: 'Hi\r\nBcc: victim@example.com' });
    expect(result.ok).toBe(false);
  });

  it('requires consent to be exactly true', () => {
    expect(validateContact({ ...valid, consent: 'true' }).ok).toBe(false);
  });

  it('ignores non-string input types safely', () => {
    const result = validateContact({ ...valid, name: { $gt: '' } as unknown as string });
    expect(result.ok).toBe(false);
  });
});
