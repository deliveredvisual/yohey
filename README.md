# Yohey: Japan car services site

Services website for Yohey, a Tokyo based car fixer: auction buying, export shipping, Tokyo shop management, drift builds, track days and events (organizer of Final Bout Special Stage Japan since 2017).

Built with [Astro](https://astro.build) as a static site, hosted on Cloudflare Pages. English at `/`, Japanese at `/ja/`.

## Run it locally

Needs Node 22.23 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Business name, email, WhatsApp, Instagram, LINE | `src/config.ts` |
| Services (one Markdown file per language) | `src/content/services/en/*.md`, `src/content/services/ja/*.md` |
| Builds | `src/content/builds/en/*.md`, `src/content/builds/ja/*.md` |
| Interface text, both languages | `src/i18n/ui.ts` |
| Circuits, timelines, general FAQ | `src/i18n/data.ts` |
| Page layouts | `src/views/*.astro` (the files in `src/pages` only pick the language) |
| Photos | `src/assets/photos` |
| Enquiry form handler | `functions/api/enquiry.ts`, called from the Worker in `worker/index.ts` |

To add a service or build, copy an existing Markdown file in both `en` and `ja`, keep the same file name in both, and edit it. The file name becomes the URL.

Services with `audience: business` appear in the "For brands and business" section and on `/business/`. Everything else is for car owners and drivers.

Services with `status: proposed` are ideas from the site plan that Yohey has not approved yet. They appear under "More ways to work together". Set `showProposedServices = false` in `src/config.ts` to hide them all, or delete the files.

Search the code for `TODO(Yohey)` to find everything waiting on Yohey's input.

## Photos

Keep original camera files out of git. Put them in a folder (for example `photos-raw/`, which is ignored) and run:

```sh
npm run images -- photos-raw
```

This rotates, strips metadata (including GPS), and saves a 2560px JPEG in `src/assets/photos`. Astro then makes AVIF and WebP sizes at build time.

## Deploy on Cloudflare (Workers)

The site runs as a Cloudflare Worker named `yohey`, set up in `wrangler.jsonc`. Cloudflare serves the static pages from `dist`, and `worker/index.ts` only handles `/api/*`.

1. Cloudflare dashboard > Workers & Pages > Create > Import a repository, and pick `deliveredvisual/yohey`.
2. Build command `npm run build`, deploy command `npx wrangler deploy`. The Worker name must match `name` in `wrangler.jsonc`.
3. Pushes to the production branch go live at `yohey.<account>.workers.dev`. Other branches get preview links.
4. Add a custom domain under the Worker's Domains tab once one is chosen, and update `site` in `astro.config.mjs`.

Node version comes from `.node-version`. To test locally: `npm run build && npx wrangler dev`.

### Enquiry emails

The form posts to `/api/enquiry`, which emails Yohey through [Resend](https://resend.com). In the Worker, Settings > Variables and Secrets, add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from Resend (as a secret) |
| `ENQUIRY_TO` | Yohey's email address (comma separated for more than one) |
| `ENQUIRY_FROM` | Sender on a domain verified in Resend, e.g. `Website <enquiries@yourdomain.com>` |

Until these are set, the form still shows the thank-you page and writes each enquiry to the Worker's logs (Observability tab), so it can be tested on preview deployments.
