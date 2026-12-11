import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: 'https://k18.systems',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/products/') })],
});
