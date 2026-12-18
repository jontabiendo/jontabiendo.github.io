// @ts-check
import { defineConfig } from 'astro/config';

// This repo is the user site, so it is served from the root of
// https://jontabiendo.github.io and needs no `base` path.
export default defineConfig({
  site: 'https://jontabiendo.github.io',
});
