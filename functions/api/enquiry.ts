/**
 * Cloudflare Pages Function: POST /api/enquiry
 *
 * Receives the enquiry form and emails it to Yohey with Resend
 * (https://resend.com). Set these in Cloudflare Pages > Settings > Variables:
 *
 *   RESEND_API_KEY  secret, from the Resend dashboard
 *   ENQUIRY_TO      where enquiries go, e.g. yohey@example.com
 *   ENQUIRY_FROM    a sender on a domain verified in Resend,
 *                   e.g. "Website <enquiries@yourdomain.com>"
 *
 * Without RESEND_API_KEY the form still works for testing: the enquiry is
 * written to the Functions log and the visitor sees the thank-you page.
 */

interface Env {
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
}

type Ctx = { request: Request; env: Env };

const FIELDS = ['name', 'email', 'country', 'service', 'details', 'budget', 'timeline'] as const;
const LIMITS: Record<string, number> = { details: 5000 };

const redirect = (url: URL, to: string) => Response.redirect(new URL(to, url.origin).toString(), 303);

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  const url = new URL(request.url);
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  const lang = form.get('lang') === 'ja' ? 'ja' : 'en';
  const prefix = lang === 'ja' ? '/ja' : '';
  const thanks = `${prefix}/thanks/`;
  const retry = `${prefix}/contact/?error=1`;

  // Honeypot: bots fill every field. Pretend it worked.
  if (String(form.get('website') ?? '').trim()) return redirect(url, thanks);

  const data: Record<string, string> = {};
  for (const key of FIELDS) {
    data[key] = String(form.get(key) ?? '')
      .trim()
      .slice(0, LIMITS[key] ?? 300);
  }

  if (!data.name || !data.details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return redirect(url, retry);
  }

  const lines = FIELDS.map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${data[k] || '-'}`);
  const text = `New enquiry from the website (${lang.toUpperCase()})\n\n${lines.join('\n')}\n`;
  const subject = `Enquiry: ${data.service || 'general'} from ${data.name} (${data.country || '?'})`;

  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO || !env.ENQUIRY_FROM) {
    console.log('[enquiry] email not configured, logging only\n' + text);
    return redirect(url, thanks);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM,
      to: env.ENQUIRY_TO.split(',').map((s) => s.trim()),
      reply_to: data.email,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    console.error('[enquiry] Resend error', res.status, await res.text());
    return redirect(url, retry);
  }
  return redirect(url, thanks);
};
