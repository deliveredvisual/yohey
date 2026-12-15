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
| Enquiry form handler | `functions/api/enquiry.ts` (Cloudflare Pages Function) |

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

## Deploy on Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, and pick `deliveredvisual/yohey`.
2. Framework preset: **Astro**. Build command `npm run build`, output directory `dist`.
3. Production branch: `main`. Every other branch and pull request gets its own preview URL.
4. The `functions/` folder is picked up automatically and serves `/api/enquiry`.
5. Add a custom domain under the project's Custom domains tab once one is chosen, and update `site` in `astro.config.mjs`.

Node version comes from `.node-version`.

### Enquiry emails

The form posts to `/api/enquiry`, which emails Yohey through [Resend](https://resend.com). In the Pages project, Settings > Variables and Secrets, add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from Resend (as a secret) |
| `ENQUIRY_TO` | Yohey's email address (comma separated for more than one) |
| `ENQUIRY_FROM` | Sender on a domain verified in Resend, e.g. `Website <enquiries@yourdomain.com>` |

Until these are set, the form still shows the thank-you page and writes each enquiry to the Functions log (Pages project > Functions > Real-time logs), so it can be tested on preview deployments.
