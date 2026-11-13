// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://jawlt.github.io',  // no "base": the repo is named Jawlt.github.io
  integrations: [mdx()]
});