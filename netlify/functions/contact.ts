import type { Config, Context } from '@netlify/functions';
import { handleContact } from '../../server/contact-handler';

/**
 * POST /api/contact — validates an enquiry server-side and forwards it by
 * email through Resend. Secrets are read from environment variables at
 * runtime and are never shipped to the browser.
 */
export default async (request: Request, context: Context) =>
  handleContact(request, {
    ip: context.ip,
    env: {
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
      CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    },
  });

export const config: Config = {
  path: '/api/contact',
  // Platform-level rate limit (in addition to the in-function limiter).
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
