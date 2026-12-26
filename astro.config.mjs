// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Cloudflare sirve el 404.html más cercano a la ruta. Astro solo genera ese nombre en la raíz:
// el de inglés sale como en/404/index.html y aquí se mueve a en/404.html.
const englishNotFound = {
  name: 'english-404',
  hooks: {
    'astro:build:done': async (/** @type {{ dir: URL }} */ { dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
      await rmdir(new URL('en/404', dir));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // Dominio final (se puede sobrescribir con la variable SITE_URL) (lo usan el sitemap, el RSS y las URLs canónicas)
  site: process.env.SITE_URL || 'https://rlopezbarbarin.dev',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/404') }), englishNotFound],
  markdown: {
    shikiConfig: {
      theme: 'css-variables',
    },
  },
});
