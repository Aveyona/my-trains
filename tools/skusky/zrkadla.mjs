// Zrkadlá na všetkých radoch: sedí držiak na pevnej stene skrine (nie vo vzduchu ani na skle)? node tools/skusky/zrkadla.mjs [rady oddelené čiarkou]
//   Vypíše rad, vzdialenosť držiaka od steny v cm a dĺžku ramien; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), chce = (process.argv[2] || '').split(',').filter(Boolean);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 320, height: 200 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); if (d.pesi) d.pesi.on = false; });
const ids = await g.evaluate(() => MYTN.RUSNE.map((r) => r.id)); let zle = 0;
for (const id of chce.length ? chce : ids) {
  const r = await g.evaluate((id) => { const d = MYTN.depo; d.vystav({ r: 1, id }); if (d.h.model().id !== id) return 'nie je v ponuke'; const c = d.h.cab(), Z = d.zrk, t = performance.now(); d.zrkadla(d.h.cam || { updateMatrixWorld() {} }); const ms = Math.round(performance.now() - t); if (Z.ka) return 'kamery'; return Z.Z.map((z) => { if (!z.ok || !z.r.visible) return null; const K = Z.kes.get(c)[0], a = K.kot[z.s > 0 ? 1 : 0]; return { stena: a.nasiel ? 1 : 0, dl: Math.round(z.r.children[0].scale.x * 100), x: +a[0].toFixed(2), ms }; }); }, id).catch((e) => 'CHYBA ' + String(e).slice(0, 200));
  if (typeof r === 'string') { console.log(id, r); if (r.startsWith('CHYBA')) zle++; continue; }
  const z = r.some((q) => q && !q.stena); if (z) zle++; console.log(z ? '✗' : '✓', id, r.map((q) => (q ? `x ${q.x}, ramená ${q.dl} cm` : 'bez zrkadla')).join(' | '), (r.find(Boolean) || {}).ms ?? '', 'ms');
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
