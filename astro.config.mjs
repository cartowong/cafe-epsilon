// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkTheorems } from './src/plugins/remark-theorems.mjs';
import { katexMacros } from './src/katex-macros.mjs';

export default defineConfig({
  // `site` is left unset until the GitHub username is known
  // (it will be https://<username>.github.io).
  base: '/CafeEpsilon',
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: {
    // Astro 7's default processor (Sätteri) does not run remark/rehype plugins.
    processor: unified({
      remarkPlugins: [remarkMath, remarkTheorems],
      // KaTeX's error rendering is left on, so bad math shows up as `katex-error` in the HTML.
      rehypePlugins: [[rehypeKatex, { macros: katexMacros }]],
    }),
  },
});
