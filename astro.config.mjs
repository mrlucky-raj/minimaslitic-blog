// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  // Enable server-side rendering for Sanity content
  output: 'server',
  // Configure site URL for production (update this for your actual site)
  site: 'https://your-blog-site.com',
});
