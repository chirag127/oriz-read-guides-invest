// @ts-check

import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import { remarkChecklist } from './src/lib/checklist.ts';
import { remarkGlossaryTerms, remarkMermaidBlocks } from './src/lib/remark.ts';

export default defineConfig({
  site: 'https://oriz.in',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'blog/invest/_astro' },
  markdown: {
    processor: unified({ remarkPlugins: [remarkChecklist, remarkMermaidBlocks, remarkGlossaryTerms] }),
  },
  integrations: [
    react(),
    mdx({
      smartypants: false,
      syntaxHighlight: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
