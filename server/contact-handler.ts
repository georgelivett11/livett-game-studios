/**
 * Platform-agnostic contact handler built on the Fetch API (Request → Response).
 * Used by the Netlify Function in production and by the local dev/preview
 * servers, so the exact same code path is exercised everywhere.
 */
import { MAX_BODY_BYTES, MIN_FILL_TIME_MS, validateContact } from '../src/lib/contact';
import { buildEmailHtml, buildEmailSubject, buildEmailText } from './email-template';

export interface ContactEnv {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export interface HandlerOptions {
  env: ContactEnv;
  /** Client IP, used only transiently for rate limiting. Never stored or logged. */
  ip?: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
  rateLimiter?: RateLimiter;
}

/**
 * Lightweight sliding-window limiter. On serverless platforms memory is per
 * warm instance, so this is a second line of defence behind the platform-level
 * rate limit declared in the Netlify Function config.
 */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  constructor(
    private readonly limit = 5,
    private readonly windowMs = 10 * 60 * 1000,
  ) {}

  /** Returns true if the request is allowed and records it. */
  take(key: string, now = Date.now()): boolean {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 5000) this.prune(now);
    return true;
  }

  private prune(now: number) {
    for (const [key, times] of this.hits) {
      if (times.every((t) => now - t >= this.windowMs)) this.hits.delete(key);
    }
  }
}

const sharedLimiter = new RateLimiter();

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });

const GENERIC_FAILURE = { ok: false, error: "We couldn't submit your message just now. Please try again." };

export async function handleContact(request: Request, options: HandlerOptions): Promise<Response> {
  const { env, ip = 'unknown', fetchImpl = fetch, now = Date.now, rateLimiter = sharedLimiter } = options;

  if (request.method !== 'POST') {
    return json(405, { ok: false, error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  // Reject cross-site form posts: browsers always send Origin on POST.
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return json(403, { ok: false, error: 'Forbidden.' });
      }
    } catch {
      return json(403, { ok: false, error: 'Forbidden.' });
    }
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return json(415, { ok: false, error: 'Unsupported content type.' });
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '0');
  if (declaredLength > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: 'Message too large.' });
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' });
  }
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: 'Message too large.' });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' });
  }

  // Honeypot: silently accept and discard so automated senders learn nothing.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json(200, { ok: true });
  }

  const elapsed = typeof body.elapsedMs === 'number' ? body.elapsedMs : 0;
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_TIME_MS) {
    return json(400, GENERIC_FAILURE);
  }

  const result = validateContact(body);
  if (!result.ok) {
    return json(422, { ok: false, error: 'Please check the highlighted fields.', errors: result.errors });
  }

  if (!rateLimiter.take(ip, now())) {
    return json(429, { ok: false, error: 'Too many messages in a short time. Please wait a few minutes and try again.' }, { 'Retry-After': '600' });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error('[contact] Email delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.');
    return json(503, GENERIC_FAILURE);
  }

  const submittedAt = new Date(now());
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(',').map((address) => address.trim()).filter(Boolean),
        reply_to: result.data.email,
        subject: buildEmailSubject(result.data),
        html: buildEmailHtml(result.data, submittedAt),
        text: buildEmailText(result.data, submittedAt),
      }),
    });

    if (!response.ok) {
      // Log status only — never the visitor's personal data or message.
      console.error(`[contact] Email provider responded with status ${response.status}.`);
      return json(502, GENERIC_FAILURE);
    }
    return json(200, { ok: true });
  } catch (error) {
    console.error(`[contact] Email provider request failed: ${error instanceof Error ? error.name : 'unknown error'}.`);
    return json(502, GENERIC_FAILURE);
  } finally {
    clearTimeout(timeout);
  }
}
