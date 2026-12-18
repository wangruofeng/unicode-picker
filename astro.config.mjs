import { defineConfig } from 'astro/config';

export default defineConfig({
  // Canonical origin for GitHub Pages. Canonical tags, og:url,
  // JSON-LD urls, and the sitemap are all derived from `site`, so changing
  // the canonical domain only requires editing this one value.
  site: 'https://wangruofeng.github.io',
  base: '/unicode-picker/',
  output: 'static',
  build: {
    format: 'directory'
  }
});
