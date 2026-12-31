// Snímky stránky Ochrana osobných údajov na počítači a telefóne, vypíše pretekanie do strany a malé ciele na prst.
// php tools/skusky/ochrana.php /tmp/ochrana && node tools/skusky/ochrana.mjs /tmp/ochrana
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { createRequire } from 'node:module'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), D = process.argv[2] || '/tmp/ochrana', TYP = { '.css': 'text/css', '.svg': 'image/svg+xml', '.html': 'text/html' };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]), f = u.startsWith('/assets/') ? path.join(R, u) : path.join(D, u); if (!f.startsWith(R + path.sep) && !f.startsWith(path.resolve(D) + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', TYP[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); } }); await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch({ args: ['--no-sandbox'] }); let zle = 0;
for (const s of ['navrh', 'web']) for (const [n, w, h] of [['pc', 1280, 800], ['mobil', 390, 844], ['maly', 320, 568]]) {
  const g = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); await g.goto(`http://127.0.0.1:${srv.address().port}/${s}.html`); await g.evaluate(() => document.fonts.ready);
  const v = await g.evaluate(() => ({ sirka: document.documentElement.scrollWidth - innerWidth, von: [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('thead')).map((e) => e.tagName + ' ' + e.textContent.slice(0, 40)), vyska: document.documentElement.scrollHeight }));
  if (v.sirka > 0 || v.von.length) zle++; console.log(s, n, JSON.stringify(v)); await g.screenshot({ path: `${D}/${s}-${n}.png`, fullPage: true }); await g.close();
}
await b.close(); srv.close(); console.log(zle ? `CHYBY: ${zle}` : 'bez chýb'); process.exit(zle ? 1 : 0);
