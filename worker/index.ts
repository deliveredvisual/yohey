/**
 * Cloudflare Worker entry point.
 *
 * Static pages and images are served by Cloudflare straight from ./dist
 * (see wrangler.jsonc). Only /api/* requests reach this code.
 */
import { onRequestPost as handleEnquiry } from '../functions/api/enquiry';

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/enquiry' || pathname === '/api/enquiry/') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      return handleEnquiry({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};
