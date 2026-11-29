// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkTheorems } from './src/plugins/remark-theorems.mjs';
import { rehypeMathPunctuation } from './src/plugins/rehype-math-punctuation.mjs';
import { katexMacros } from './src/katex-macros.mjs';

// No base path: the site is served at the root of its domain. remarkTheorems needs it for cross-note links.
const base = '/';
const notesDir = fileURLToPath(new URL('./src/content/notes', import.meta.url));

export default defineConfig({
  // Served from the custom domain (public/CNAME) at the root, so there is no base path.
  site: 'https://cafeepsilon.org',
  base,
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: {
    // Astro 7's default processor (Sätteri) does not run remark/rehype plugins.
    processor: unified({
      remarkPlugins: [remarkMath, [remarkTheorems, { notesDir, base }]],
      // KaTeX's error rendering is left on, so bad math shows up as `katex-error` in the HTML.
      // rehypeMathPunctuation keeps inline math and its punctuation on one line; it must run after KaTeX.
      rehypePlugins: [[rehypeKatex, { macros: katexMacros }], rehypeMathPunctuation],
    }),
  },
});
