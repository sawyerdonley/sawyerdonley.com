// Full-page screenshots of the built site at desktop and mobile widths.
// Usage: npm run build && node scripts/qa-shots.mjs <outDir> [--dark] [paths...]
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import { serve } from './serve-dist.mjs';

const args = process.argv.slice(2);
const outDir = args[0] || 'qa-shots';
const dark = args.includes('--dark');
const paths = args.slice(1).filter((a) => !a.startsWith('--'));
const pages = paths.length ? paths : ['/', '/research/', '/research/book-conjecture/', '/research/reciprocal-deposits/', '/research/competitive-research-engine/', '/research/ai-assisted-research/', '/projects/', '/projects/foleyroom/', '/projects/chroma/', '/about/', '/resume/', '/contact/', '/missing-page/'];
const widths = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844 }];

await mkdir(outDir, { recursive: true });
const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--hide-scrollbars'],
});
try {
  for (const v of widths) {
    const page = await browser.newPage();
    await page.setViewport({ width: v.width, height: v.height, deviceScaleFactor: 1, isMobile: v.width < 600, hasTouch: v.width < 600 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }]);
    for (const p of pages) {
      await page.goto(base + p, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);
      // Load lazy images before capturing the full page.
      await page.evaluate(async () => {
        for (const img of document.images) img.loading = 'eager';
        await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
      });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      const name = `${v.name}-${p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home'}${dark ? '-dark' : ''}.png`;
      await page.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      console.log(name, overflow ? 'HORIZONTAL OVERFLOW' : '');
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(0);
