// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: replace with the real domain once it is chosen.
  site: 'https://example.com',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    routing: { prefixDefaultLocale: false },
  },
});
