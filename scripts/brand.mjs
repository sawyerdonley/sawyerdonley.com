// Regenerates favicons and the social preview image from source files.
// Usage: npm run brand   (requires Google Chrome; set CHROME_PATH if it lives elsewhere)
import puppeteer from 'puppeteer-core';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });

async function render(html, width, height, out, { file } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  if (file) await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle0' });
  else await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: 'png', omitBackground: true });
  await page.close();
  if (out) await writeFile(out, buf);
  return buf;
}

const svg = await readFile(`${root}public/favicon.svg`, 'utf8');
const square = svg.replace('rx="5"', 'rx="0"'); // platforms round touch icons themselves
const icon = (s, src = svg) =>
  `<html><body style="margin:0"><img src="data:image/svg+xml;base64,${Buffer.from(src).toString('base64')}" width="${s}" height="${s}"></body></html>`;

const png16 = await render(icon(16), 16, 16);
const png32 = await render(icon(32), 32, 32);
await render(icon(180, square), 180, 180, `${root}public/apple-touch-icon.png`);
await render(icon(192, square), 192, 192, `${root}public/icon-192.png`);
await render(icon(512, square), 512, 512, `${root}public/icon-512.png`);

// favicon.ico containing PNG-encoded 16 and 32 px images.
const images = [png16, png32];
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = 6 + 16 * images.length;
const entries = images.map((img, i) => {
  const size = [16, 32][i];
  const e = Buffer.alloc(16);
  e.writeUInt8(size, 0);
  e.writeUInt8(size, 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.length;
  return e;
});
await writeFile(`${root}public/favicon.ico`, Buffer.concat([header, ...entries, ...images]));

await render(null, 1200, 630, `${root}public/og.png`, { file: `${root}scripts/og-template.html` });

await browser.close();
console.log('Wrote favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, og.png');
