// Zoznam značiek a návestí v učebnici: každý 3D model sa nakreslí, dá sa otáčať, je v kapitole aj v teste.
// node tools/skusky/znacky.mjs [priečinok na obrázky]   (treba zostavenú hru, php a balík playwright; MOBIL=1 = telefón na výšku)
import http from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/znacky', stav = `${kam}/stav.json`; await mkdir(kam, { recursive: true }); await rm(stav, { force: true });
let zle = 0; const ok = (n, v, c = true) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
const php = (b) => JSON.parse(spawnSync('php', [`${R}/tools/skusky/vycvik-rest.php`, stav], { input: JSON.stringify(b), encoding: 'utf8' }).stdout);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]), json = (x) => { o.setHeader('Content-Type', 'application/json'); o.end(JSON.stringify(x)); };
  if (u === '/api/vycvik') { let t = ''; for await (const c of q) t += c; return json(php(JSON.parse(t)).r); }
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
const g = await b.newPage(process.env.MOBIL ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } }); g.on('pageerror', (e) => chyby.length < 3 && chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 200 });
const foto = (n) => g.screenshot({ path: `${kam}/${n}${process.env.MOBIL ? '-mobil' : ''}.png` }), v = (n, i) => g.locator(`.mt-vyc [data-v=${n}]${i ? `[data-i="${i}"]` : ''}`).first();
/** odtlačok každého plátna: podiel nakreslených bodov a súčet farieb */
const platna = (s) => g.evaluate((s) => [...document.querySelectorAll(s)].map((c) => { const D = c.width ? c.getContext('2d').getImageData(0, 0, c.width, c.height).data : []; let n = 0, f = 0; for (let i = 0; i < D.length; i += 4) if (D[i + 3] > 20) { n++; f = (f * 31 + D[i] + D[i + 1] * 3 + D[i + 2] * 7 + i) % 1e9; } return [c.dataset.tvar, D.length ? +(n / (D.length / 4)).toFixed(3) : 0, f]; }), s);
await g.evaluate(() => document.querySelector('nav [data-vycvik]').click()); await v('znacky').click(); await g.locator('.vy-zoz canvas').first().waitFor(); await g.waitForFunction(() => [...document.querySelectorAll('.vy-zoz canvas')].every((c) => c.width !== 300), null, { timeout: 60000 }); await g.waitForTimeout(500);
const M = await platna('.vy-zoz canvas'); console.log('modelov', M.length); ok('každá značka sa nakreslila', M.filter((q) => q[1] < 0.02).map((q) => q[0]), []); { const S = M.filter((q) => !/^o\d|^priv/.test(q[0])); ok('každá vyzerá inak (okrem tých, čo sa líšia len blikaním)', S.length - new Set(S.map((q) => q[2])).size, 0); } await foto('1-zoznam');
for (const [i, id] of ['zw', 'zu3', 'ze1', 'npredzvest', 'r60v'].entries()) { await v('zn', id).click(); await g.waitForTimeout(700); await foto(`2-${i}-${id}`); }
await v('zn', 'zv').click(); await g.waitForTimeout(400); const c = g.locator('.vy-zn canvas'), r = await c.boundingBox(); await c.dispatchEvent('pointerdown', { clientX: r.x + 50, clientY: r.y + 50, pointerId: 1 }).catch(() => 0); await g.mouse.move(r.x + 50, r.y + 50); await g.mouse.down(); await g.waitForTimeout(200); const a = await platna('.vy-zn canvas'); await g.mouse.move(r.x + 150, r.y + 50); await g.waitForTimeout(400); const d = await platna('.vy-zn canvas'); await g.mouse.up(); ok('ťahaním sa otočí', a[0][2] !== d[0][2]);
await v('prehlad').click(); await v('kap', 'znacky').click(); await g.locator('.vy-n canvas').first().waitFor(); await g.waitForTimeout(900); await foto('3-kapitola'); ok('v kapitole sú modely', (await platna('.vy-n canvas')).every((q) => q[1] > 0.02));
await v('prehlad').click(); await v('test', 'znacky').click(); await g.locator('.vy-o').waitFor(); const n = await g.evaluate(() => +/z (\d+)/.exec(document.querySelector('.mt-vyc .vy-z').textContent)[1]); let s = 0; for (let i = 0; i < n; i++) { await g.waitForTimeout(500); const q = await platna('.vy-q canvas'); if (q.length && q[0][1] > 0.02) s++; if (!i) await foto('4-test'); await v('odp', '0').click(); if (i < n - 1) await v('vpred').click(); } ok('každá otázka testu ukazuje značku', s, n);
await g.evaluate(() => document.querySelector('.vy-me').click()); await g.waitForTimeout(400); ok('po zavretí nič nebeží', await g.evaluate(() => { const T = MYTN.vyc && MYTN.vyc.h.tvary; return T ? [T.bezi, T.r] : 'vyc nie je v MYTN'; }), [0, null]);
ok('bez chýb', chyby, []); console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); srv.close(); process.exitCode = zle ? 1 : 0;
