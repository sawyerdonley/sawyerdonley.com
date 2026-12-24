// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeTidy from './src/lib/rehype-tidy.mjs';

export default defineConfig({
  site: 'https://sawyerdonley.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { syntaxHighlight: false, rehypePlugins: [rehypeTidy] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-sans',
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/archivo-latin-wdth-normal.woff2'], weight: '100 900', stretch: '62% 125%', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'STIX Two Text',
      cssVariable: '--font-serif',
      fallbacks: ['Times New Roman', 'Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/stix-two-text-latin-wght-normal.woff2'], weight: '400 700', style: 'normal' },
          { src: ['./src/assets/fonts/stix-two-text-latin-wght-italic.woff2'], weight: '400 700', style: 'italic' },
        ],
      },
    },
  ],
});
