// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lct-eg.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
