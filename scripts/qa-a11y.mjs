// Runs axe-core (WCAG 2.2 A/AA rules) on every built page in light and dark mode,
// at desktop and mobile widths, then walks the homepage with the Tab key.
// Usage: npm run build && node scripts/qa-a11y.mjs
import puppeteer from 'puppeteer-core';
import { readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve-dist.mjs';

const require = createRequire(import.meta.url);
const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const dist = fileURLToPath(new URL('../dist/', import.meta.url));

async function pages(dir = dist) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory() && e.name !== '_astro') out.push(...(await pages(p)));
    else if (e.name.endsWith('.html')) out.push('/' + p.slice(dist.length).replace(/index\.html$/, ''));
  }
  return out;
}

const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
let total = 0;
try {
  const list = await pages();
  for (const scheme of ['light', 'dark']) {
    for (const width of [1440, 390]) {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 900 });
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
      for (const path of list) {
        await page.goto(base + path, { waitUntil: 'networkidle0' });
        await page.evaluate(axeSource);
        const result = await page.evaluate(() =>
          window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }),
        );
        for (const v of result.violations) {
          total++;
          console.log(`[${scheme} ${width}] ${path} ${v.impact} ${v.id}: ${v.help}`);
          for (const n of v.nodes.slice(0, 3)) console.log('    ', n.target.join(' '), n.failureSummary?.split('\n')[1] ?? '');
        }
      }
      await page.close();
      console.log(`axe ${scheme} ${width}px: ${list.length} pages checked`);
    }
  }

  // Keyboard walk of the homepage.
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(base + '/', { waitUntil: 'networkidle0' });
  const stops = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const visible = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 || el.closest('.item') && getComputedStyle(el.closest('.item')).outlineStyle !== 'none';
      return { text: (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40), tag: el.tagName, visible, onScreen: r.width > 0 && r.height > 0 };
    });
    if (!info) break;
    stops.push(info);
  }
  const hidden = stops.filter((s) => !s.visible || !s.onScreen);
  console.log(`Keyboard: ${stops.length} tab stops on /. First: ${stops.slice(0, 4).map((s) => s.text).join(' | ')}`);
  console.log(hidden.length ? `Stops without visible focus: ${JSON.stringify(hidden)}` : 'Every tab stop shows a visible focus indicator.');
  // Skip link moves focus to main.
  await page.goto(base + '/', { waitUntil: 'networkidle0' });
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  console.log('After skip link, next focus:', await page.evaluate(() => document.activeElement.textContent.trim().slice(0, 40)));
} finally {
  await browser.close();
  server.close();
}
console.log(total ? `${total} axe violation(s).` : 'No axe violations.');
process.exit(total ? 1 : 0);
