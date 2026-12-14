import type { CleanContact } from '../src/lib/contact';

/** Escapes text for safe interpolation into HTML. Submitted content is never trusted. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'Europe/London',
  }).format(date);

export function buildEmailSubject(data: CleanContact): string {
  // Validation already rejects line breaks; collapse whitespace defensively.
  return `[LIVETT · ${data.enquiryType}] ${data.subject}`.replace(/\s+/g, ' ').slice(0, 200);
}

export function buildEmailText(data: CleanContact, submittedAt: Date): string {
  return [
    'New enquiry from the LIVETT GAME STUDIOS website',
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Enquiry type: ${data.enquiryType}`,
    `Subject: ${data.subject}`,
    `Submitted: ${formatDate(submittedAt)}`,
    '',
    'Message:',
    data.message,
    '',
    '— Reply to this email to respond directly to the sender.',
  ].join('\n');
}

export function buildEmailHtml(data: CleanContact, submittedAt: Date): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #ECEAF5;width:150px;vertical-align:top;font:600 12px/1.5 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6B6E86;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #ECEAF5;vertical-align:top;font:15px/1.5 Arial,sans-serif;color:#111322;">${value}</td>
    </tr>`;

  const safeEmail = escapeHtml(data.email);
  const message = escapeHtml(data.message).replace(/\n/g, '<br>');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>New website enquiry</title></head>
<body style="margin:0;padding:0;background:#F4F3FA;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F3FA;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#FFFFFF;border-radius:16px;overflow:hidden;">
        <tr><td style="height:6px;background:#792BFF;background-image:linear-gradient(90deg,#00D9FF,#286BFF,#792BFF,#F000C8,#FF4D86,#FF852E,#FFD84A);"></td></tr>
        <tr><td style="padding:32px 36px 8px;">
          <p style="margin:0 0 6px;font:700 11px/1.4 Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#792BFF;">LIVETT GAME STUDIOS · Website enquiry</p>
          <h1 style="margin:0;font:700 24px/1.25 Arial,sans-serif;color:#08091A;">${escapeHtml(data.subject)}</h1>
        </td></tr>
        <tr><td style="padding:16px 36px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row('Name', escapeHtml(data.name))}
            ${row('Email', `<a href="mailto:${safeEmail}" style="color:#286BFF;">${safeEmail}</a>`)}
            ${row('Enquiry type', escapeHtml(data.enquiryType))}
            ${row('Submitted', escapeHtml(formatDate(submittedAt)))}
          </table>
        </td></tr>
        <tr><td style="padding:16px 36px 8px;">
          <p style="margin:0 0 10px;font:600 12px/1.5 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6B6E86;">Message</p>
          <div style="font:15px/1.65 Arial,sans-serif;color:#111322;background:#F8F7FC;border-radius:12px;padding:18px 20px;word-wrap:break-word;">${message}</div>
        </td></tr>
        <tr><td style="padding:20px 36px 32px;font:13px/1.6 Arial,sans-serif;color:#6B6E86;">
          Reply to this email to respond directly to ${escapeHtml(data.name)}.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
