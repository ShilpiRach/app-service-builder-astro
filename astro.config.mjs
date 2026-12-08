// @ts-check
import { defineConfig } from 'astro/config';

// Simulates a site published under /blog/ by a proxy that strips the prefix.
export default defineConfig({
  base: process.env.BLOG_BASE_PATH ?? '/blog/',
  build: { inlineStylesheets: 'never' },
});
