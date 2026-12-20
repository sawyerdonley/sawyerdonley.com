// Prints /resume/ from the built site to public/sawyer-donley-resume.pdf.
// Usage: npm run resume:pdf   (builds, prints, then rebuilds so dist/ includes the new PDF)
import puppeteer from 'puppeteer-core';
import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { serve } from './serve-dist.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}public/sawyer-donley-resume.pdf`;
const server = await serve();
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await page.goto(`http://127.0.0.1:${server.address().port}/resume/`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
  const pages = await page.evaluate(() => 0);
  await copyFile(out, `${root}dist/sawyer-donley-resume.pdf`);
  console.log('Wrote', out);
} finally {
  await browser.close();
  server.close();
}
