import { defineConfig } from 'astro/config';

// Replace `site` with your real address once the site is live
// (e.g. https://gulnar.<your-subdomain>.workers.dev or https://gulnar.az).
export default defineConfig({
  site: 'https://gulnar.workers.dev',
  build: {
    format: 'directory',
  },
});
