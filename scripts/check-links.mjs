// Checks every href/src in dist/*.html. Internal targets must exist in dist/;
// external URLs are requested once each (pass --offline to skip them).
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const offline = process.argv.includes('--offline');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

const exists = (p) => stat(p).then(() => true, () => false);
const internal = new Map();
const external = new Map();

for (const file of await walk(dist)) {
  const html = await readFile(file, 'utf8');
  const page = '/' + file.slice(dist.length).replace(/index\.html$/, '');
  for (const [, attr, url] of html.matchAll(/\s(href|src|srcset|content)="([^"]+)"/g)) {
    const urls = attr === 'srcset' ? url.split(',').map((s) => s.trim().split(/\s+/)[0]) : [url];
    for (const u of urls) {
      if (attr === 'content' && !u.startsWith('https://sawyerdonley.com/')) continue;
      if (/^(mailto:|tel:|data:|#)/.test(u)) continue;
      if (/^https?:\/\//.test(u)) {
        if (u.startsWith('https://sawyerdonley.com/')) {
          (internal.get(new URL(u).pathname) ?? internal.set(new URL(u).pathname, new Set()).get(new URL(u).pathname)).add(page);
        } else (external.get(u) ?? external.set(u, new Set()).get(u)).add(page);
      } else if (u.startsWith('/')) {
        const path = u.split('#')[0].split('?')[0];
        (internal.get(path) ?? internal.set(path, new Set()).get(path)).add(page);
      }
    }
  }
}

let failures = 0;
for (const [path, pages] of internal) {
  const target = join(dist, decodeURIComponent(path));
  const ok = (await exists(target)) && (!(await stat(target)).isDirectory() || (await exists(join(target, 'index.html'))));
  if (!ok) {
    failures++;
    console.log(`BROKEN internal ${path}  (from ${[...pages].join(', ')})`);
  }
}
console.log(`Internal: ${internal.size} unique targets checked.`);

if (!offline) {
  for (const [url] of external) {
    let status;
    try {
      // orcid.org blocks automated page requests (403); check the iD through its public API instead.
      const orcid = url.match(/^https:\/\/orcid\.org\/(\d{4}-\d{4}-\d{4}-\d{3}[\dX])$/);
      const target = orcid ? `https://pub.orcid.org/v3.0/${orcid[1]}/person` : url;
      const res = await fetch(target, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (link check)', Accept: orcid ? 'application/json' : '*/*' }, signal: AbortSignal.timeout(20000) });
      status = res.status;
    } catch (e) {
      status = e.name;
    }
    const ok = typeof status === 'number' && status < 400;
    if (!ok) failures++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${status} ${url}`);
  }
}
console.log(failures ? `${failures} problem(s) found.` : 'All links OK.');
process.exit(failures ? 1 : 0);
