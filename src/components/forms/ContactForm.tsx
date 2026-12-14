import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router';
import { siteConfig } from '../../config/site';
import {
  ENQUIRY_TYPES,
  LIMITS,
  validateContact,
  type ContactErrors,
  type ContactField,
  type EnquiryType,
} from '../../lib/contact';
import { Spark } from '../brand/Spark';
import { ArrowIcon } from '../buttons/Button';
import styles from './ContactForm.module.css';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  enquiryType: EnquiryType | '';
  subject: string;
  message: string;
  consent: boolean;
  website: string;
}

const EMPTY: FormState = { name: '', email: '', enquiryType: '', subject: '', message: '', consent: false, website: '' };

const FIELD_ORDER: ContactField[] = ['name', 'email', 'enquiryType', 'subject', 'message', 'consent'];

export const SUCCESS_MESSAGE = 'Thank you for getting in touch. Your message has been submitted successfully.';
export const FAILURE_MESSAGE = 'We couldn’t submit your message just now. Please try again.';

interface ContactFormProps {
  /** Pre-selects an enquiry type (from the enquiry route cards). */
  preset?: { type: EnquiryType; nonce: number } | null;
}

export function ContactForm({ preset }: ContactFormProps) {
  const uid = useId();
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const startedAt = useRef<number>(0);
  const inFlight = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!preset) return;
    setValues((current) => ({ ...current, enquiryType: preset.type }));
    setErrors((current) => ({ ...current, enquiryType: undefined }));
    formRef.current?.querySelector<HTMLSelectElement>('select')?.focus({ preventScroll: true });
  }, [preset]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
    if (status === 'error') alertRef.current?.focus();
  }, [status]);

  const id = (field: string) => `${uid}-${field}`;

  const revalidate = (next: FormState) => {
    if (!attempted) return;
    const result = validateContact(next);
    setErrors(result.ok ? {} : result.errors);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target;
    const nextValue = type === 'checkbox' ? (event.target as HTMLInputElement).checked : value;
    const next = { ...values, [name]: nextValue } as FormState;
    setValues(next);
    revalidate(next);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return; // guard against double submission
    setAttempted(true);
    setServerMessage('');

    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      const first = FIELD_ORDER.find((field) => result.errors[field]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }

    setErrors({});
    inFlight.current = true;
    setStatus('submitting');

    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - startedAt.current }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; errors?: ContactErrors } | null;

      if (response.ok && data?.ok === true) {
        setStatus('success');
        setValues(EMPTY);
        setAttempted(false);
        return;
      }

      if (response.status === 422 && data?.errors) {
        setErrors(data.errors);
      }
      if (response.status === 429 && data?.error) {
        setServerMessage(data.error);
      }
      setStatus('error');
    } catch {
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  const reset = () => {
    setStatus('idle');
    startedAt.current = Date.now();
  };

  if (status === 'success') {
    return (
      <div ref={successRef} className={styles.success} role="status" tabIndex={-1} aria-live="polite">
        <div className={styles.successIcon} aria-hidden="true">
          <Spark size={44} palette="warm" />
        </div>
        <h2 className={styles.successTitle}>Message sent.</h2>
        <p className={styles.successText}>{SUCCESS_MESSAGE}</p>
        <button type="button" className={styles.again} onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const describedBy = (field: ContactField, hint?: boolean) =>
    [hint ? id(`${field}-hint`) : null, errors[field] ? id(`${field}-error`) : null].filter(Boolean).join(' ') || undefined;

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className={styles.error}>
        <span aria-hidden="true">!</span> {errors[field]}
      </p>
    ) : null;

  const submitting = status === 'submitting';

  return (
    <form ref={formRef} className={styles.form} noValidate onSubmit={onSubmit} aria-busy={submitting} aria-describedby={id('required')}>
      <p id={id('required')} className={styles.requiredNote}>
        All fields are required.
      </p>

      {status === 'error' && (
        <div ref={alertRef} className={styles.alert} role="alert" tabIndex={-1}>
          <strong>{FAILURE_MESSAGE}</strong>
          {serverMessage && <span> {serverMessage}</span>}
        </div>
      )}

      <div className="visually-hidden" aria-live="polite">
        {attempted && errorCount > 0 ? `${errorCount} ${errorCount === 1 ? 'field needs' : 'fields need'} attention.` : ''}
      </div>

      <div className={styles.row}>
        <div className={styles.field} data-invalid={!!errors.name || undefined}>
          <label htmlFor={id('name')}>Full name</label>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            maxLength={LIMITS.name.max}
            required
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
          />
          {fieldError('name')}
        </div>
        <div className={styles.field} data-invalid={!!errors.email || undefined}>
          <label htmlFor={id('email')}>Email address</label>
          <input
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            value={values.email}
            onChange={onChange}
            maxLength={LIMITS.email.max}
            required
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
          />
          {fieldError('email')}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field} data-invalid={!!errors.enquiryType || undefined}>
          <label htmlFor={id('enquiryType')}>Enquiry type</label>
          <div className={styles.selectWrap}>
            <select
              id={id('enquiryType')}
              name="enquiryType"
              value={values.enquiryType}
              onChange={onChange}
              required
              aria-invalid={!!errors.enquiryType}
              aria-describedby={describedBy('enquiryType')}
            >
              <option value="" disabled>
                Select an option
              </option>
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          {fieldError('enquiryType')}
        </div>
        <div className={styles.field} data-invalid={!!errors.subject || undefined}>
          <label htmlFor={id('subject')}>Subject</label>
          <input
            id={id('subject')}
            name="subject"
            type="text"
            value={values.subject}
            onChange={onChange}
            maxLength={LIMITS.subject.max}
            required
            aria-invalid={!!errors.subject}
            aria-describedby={describedBy('subject')}
          />
          {fieldError('subject')}
        </div>
      </div>

      <div className={styles.field} data-invalid={!!errors.message || undefined}>
        <div className={styles.labelRow}>
          <label htmlFor={id('message')}>Message</label>
          <span id={id('message-hint')} className={styles.counter}>
            {values.message.length.toLocaleString('en-GB')} / {LIMITS.message.max.toLocaleString('en-GB')}
            <span className="visually-hidden"> characters. Minimum {LIMITS.message.min} characters.</span>
          </span>
        </div>
        <textarea
          id={id('message')}
          name="message"
          rows={7}
          value={values.message}
          onChange={onChange}
          maxLength={LIMITS.message.max}
          required
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message', true)}
        />
        {fieldError('message')}
      </div>

      {/* Honeypot — hidden from people and assistive technology; bots tend to fill it. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      <div className={styles.consent} data-invalid={!!errors.consent || undefined}>
        <input
          id={id('consent')}
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={onChange}
          required
          aria-invalid={!!errors.consent}
          aria-describedby={describedBy('consent')}
        />
        <label htmlFor={id('consent')}>
          I have read the{' '}
          <Link to="/privacy-policy" target="_blank" rel="noopener">
            Privacy Policy
            <span className="visually-hidden"> (opens in a new tab)</span>
          </Link>{' '}
          and understand how my information will be used to respond to my enquiry.
        </label>
      </div>
      {fieldError('consent')}

      <button type="submit" className={styles.submit} disabled={submitting}>
        <span>{submitting ? 'Sending…' : 'Send message'}</span>
        <span className={styles.submitIcon} aria-hidden="true">
          {submitting ? <span className={styles.spinner} /> : <ArrowIcon />}
        </span>
      </button>
    </form>
  );
}
