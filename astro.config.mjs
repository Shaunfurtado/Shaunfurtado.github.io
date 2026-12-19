// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://shaunfurtado.is-a.dev',
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [sitemap(), mdx()],

  vite: {
    plugins: [tailwindcss()],
  },
});
