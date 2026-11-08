import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://farosystems.io',
  integrations: [sitemap()],
  adapter: cloudflare(),
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'pap', 'fr'],
    routing: { prefixDefaultLocale: true },
  },
});
