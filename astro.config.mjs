// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// These pages are noindex (see src/layouts/Prose.astro), so they stay out of the sitemap.
const NOINDEX = ['/about', '/contact', '/privacy', '/disclaimer', '/terms'];

export default defineConfig({
  site: 'https://pixelperch.org',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !NOINDEX.includes(new URL(page).pathname) })],
});
