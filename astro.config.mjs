// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeTidy from './src/lib/rehype-tidy.mjs';

export default defineConfig({
  site: 'https://sawyerdonley.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypeTidy] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/newsreader-latin-opsz-normal.woff2'], weight: '200 800', style: 'normal' },
          { src: ['./src/assets/fonts/newsreader-latin-wght-italic.woff2'], weight: '200 800', style: 'italic' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/ibm-plex-mono-latin-400-normal.woff2'], weight: '400', style: 'normal' },
          { src: ['./src/assets/fonts/ibm-plex-mono-latin-500-normal.woff2'], weight: '500', style: 'normal' },
        ],
      },
    },
  ],
});
