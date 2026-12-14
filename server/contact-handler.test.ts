import { describe, expect, it, vi } from 'vitest';
import { handleContact, RateLimiter } from './contact-handler';
import { escapeHtml } from './email-template';

const ENV = {
  RESEND_API_KEY: 're_test',
  CONTACT_TO_EMAIL: 'inbox@studio.test',
  CONTACT_FROM_EMAIL: 'Website <no-reply@studio.test>',
};

const body = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  enquiryType: 'General Enquiry',
  subject: 'Hello there',
  message: 'I would like to learn more about the studio, please.',
  consent: true,
  website: '',
  elapsedMs: 8000,
};

function request(payload: unknown, init: RequestInit = {}) {
  return new Request('https://livett.test/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://livett.test' },
    body: typeof payload === 'string' ? payload : JSON.stringify(payload),
    ...init,
  });
}

const okFetch = () => vi.fn(async () => new Response(JSON.stringify({ id: 'email_1' }), { status: 200 }));

describe('handleContact', () => {
  it('sends a valid enquiry through Resend and returns success', async () => {
    const fetchImpl = okFetch();
    const res = await handleContact(request(body), { env: ENV, fetchImpl, rateLimiter: new RateLimiter() });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledOnce();
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.resend.com/emails');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer re_test');
    const sent = JSON.parse(init.body as string);
    expect(sent.reply_to).toBe('ada@example.com');
    expect(sent.to).toEqual(['inbox@studio.test']);
    expect(sent.subject).toBe('[LIVETT · General Enquiry] Hello there');
  });

  it('escapes HTML in the notification email', async () => {
    const fetchImpl = okFetch();
    await handleContact(request({ ...body, message: '<script>alert("x")</script> and some more text here' }), {
      env: ENV,
      fetchImpl,
      rateLimiter: new RateLimiter(),
    });
    const sent = JSON.parse((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(sent.html).not.toContain('<script>');
    expect(sent.html).toContain('&lt;script&gt;');
  });

  it('rejects non-POST methods', async () => {
    const res = await handleContact(new Request('https://livett.test/api/contact'), { env: ENV });
    expect(res.status).toBe(405);
    expect(res.headers.get('Allow')).toBe('POST');
  });

  it('rejects the wrong content type', async () => {
    const res = await handleContact(request('name=x', { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }), { env: ENV });
    expect(res.status).toBe(415);
  });

  it('rejects cross-origin posts', async () => {
    const res = await handleContact(
      request(body, { headers: { 'Content-Type': 'application/json', Origin: 'https://evil.test' } }),
      { env: ENV },
    );
    expect(res.status).toBe(403);
  });

  it('rejects malformed JSON and oversized bodies', async () => {
    expect((await handleContact(request('{not json'), { env: ENV })).status).toBe(400);
    expect((await handleContact(request({ ...body, message: 'x'.repeat(30_000) }), { env: ENV })).status).toBe(413);
  });

  it('returns field errors for invalid input', async () => {
    const res = await handleContact(request({ ...body, email: 'nope' }), { env: ENV, rateLimiter: new RateLimiter() });
    expect(res.status).toBe(422);
    const data = await res.json();
    expect(data.errors.email).toBeTruthy();
  });

  it('silently discards honeypot submissions without sending email', async () => {
    const fetchImpl = okFetch();
    const res = await handleContact(request({ ...body, website: 'http://spam.test' }), { env: ENV, fetchImpl });
    expect(res.status).toBe(200);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('rejects submissions completed implausibly fast', async () => {
    const fetchImpl = okFetch();
    const res = await handleContact(request({ ...body, elapsedMs: 200 }), { env: ENV, fetchImpl });
    expect(res.status).toBe(400);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('rate limits repeated submissions from one IP', async () => {
    const limiter = new RateLimiter(2, 60_000);
    const fetchImpl = okFetch();
    const opts = { env: ENV, fetchImpl, rateLimiter: limiter, ip: '203.0.113.9' };
    expect((await handleContact(request(body), opts)).status).toBe(200);
    expect((await handleContact(request(body), opts)).status).toBe(200);
    const third = await handleContact(request(body), opts);
    expect(third.status).toBe(429);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('fails safely when email delivery is not configured', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const res = await handleContact(request(body), { env: {}, rateLimiter: new RateLimiter() });
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
    spy.mockRestore();
  });

  it('reports provider failures without leaking details', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const fetchImpl = vi.fn(async () => new Response('{"message":"invalid key"}', { status: 401 }));
    const res = await handleContact(request(body), { env: ENV, fetchImpl, rateLimiter: new RateLimiter() });
    expect(res.status).toBe(502);
    const data = await res.json();
    expect(JSON.stringify(data)).not.toContain('invalid key');
    expect(spy.mock.calls.flat().join(' ')).not.toContain('ada@example.com');
    spy.mockRestore();
  });
});

describe('escapeHtml', () => {
  it('escapes all HTML-significant characters', () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  });
});
