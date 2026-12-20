// Usage: node scripts/shoot.mjs <url> <out.png> [width] [height] [--full] [--dark] [--click "Button text"] [--wait ms]
import puppeteer from 'puppeteer-core';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const [url, out, w = '1440', h = '900'] = args.filter((a, i) => !a.startsWith('--') && !(args[i - 1] || '').match(/^--(click|wait)$/));

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--hide-scrollbars', '--font-render-hinting=none'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: +w, height: +h, deviceScaleFactor: +(process.env.DPR || 2), isMobile: +w < 600, hasTouch: +w < 600 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: flag('--dark') ? 'dark' : 'light' }]);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  const click = opt('--click');
  if (click) {
    await page.evaluate((t) => {
      const el = [...document.querySelectorAll('button, a, [role=button]')].find((b) => b.textContent.trim().includes(t));
      if (!el) throw new Error('No clickable element with text: ' + t);
      el.click();
    }, click);
  }
  await new Promise((r) => setTimeout(r, +(opt('--wait') || 600)));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, fullPage: flag('--full') });
  console.log('saved', out);
} finally {
  await browser.close();
}
