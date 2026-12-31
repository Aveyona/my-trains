// Klávesy pešo v hre skutočnými stlačeniami: rušeň (E = výhybka), vozeň (sadnúť si a vstať), vonku (dvere a ponuka na tom istom mieste, Q). Treba zostavenú hru.
// node tools/skusky/klavesy-hra.mjs [priečinok] [stanica]   (asi minúta)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.env.HRA || path.join(import.meta.dirname, '../..')), [kam = '/tmp/klavesy-hra', m = 'Vrútky'] = process.argv.slice(2); await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', garaz: { vozidla: [], supravy: [], ceny: null }, profil: { uroven: 1, xp: 0, peniaze: 100000, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><html lang=sk><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const px = process.env.HTTPS_PROXY, b = await chromium.launch({ proxy: px ? { server: px, bypass: '127.0.0.1' } : undefined, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
const g = await b.newPage({ viewport: { width: 1366, height: 768 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 200 });

await g.evaluate(() => { const c = console.error; window.SH = []; console.error = (...a) => { window.SH.push(a.map(String).join(' ').slice(0, 600)); c(...a); }; });
await g.evaluate((m) => { const i = MYTN.net.stations.findIndex((q) => q.name === m); MYTN.S.ready = false; MYTN.sel.st = i; MYTN.goTo(i, true); }, m); await g.waitForFunction('MYTN.S.ready', null, { timeout: 90000, polling: 200 }); await g.evaluate(() => MYTN.go()); await g.waitForFunction('MYTN.S.run', null, { timeout: 30000 }); await g.keyboard.press('Escape');
await g.evaluate(() => { MYTN.S.hour = 11; for (let i = 0; i < 40; i++) MYTN.step(0.1); }); await g.waitForTimeout(8000);
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? 'ok  ' : 'ZLE ', n, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); };
await g.evaluate(() => { window.requestAnimationFrame = () => 0; MYTN.stop = true; for (const q of document.querySelectorAll('.mt-help')) q.hidden = true; });
const krok = (n = 6) => g.evaluate((n) => { for (let i = 0; i < n; i++) MYTN.step(0.06); }, n), kl = async (k) => { await g.keyboard.press(k); await krok(); };
const st = () => g.evaluate(() => { const M = MYTN, S = M.S, pe = M.peso.el; return { sit: S.sit, view: S.view, car: M.vlak.car, ws: !!S.ws, von: !!M.peso.on, vo: !!M.peso.vo, p: [...document.querySelectorAll('.mt-volby:not([hidden]) button')].map((q) => q.textContent), dv: pe && !pe.hidden && !pe.querySelector('button').hidden ? pe.querySelector('button').textContent : '' }; });
const falo = (on) => g.evaluate((on) => { window.VZATE = ''; MYTN.volby.ukaz('drezina', on ? { nadpis: 'Skúška', volby: [{ t: 'Vziať kľúč', main: 1, f: () => { window.VZATE = 'E'; } }, { t: 'Teraz nie', f: () => { window.VZATE = 'Q'; } }] } : null); }, on);
await krok(); let q = await st(); ok('hra beží na stanovišti', q.sit >= 0 && q.view === 0, q);
await falo(1); q = await st(); ok('v rušni má ponuka číslice', q.p[0] === '1 Vziať kľúč', q.p); await kl('KeyE'); ok('E v rušni ponuku nestlačí', await g.evaluate(() => VZATE === '')); await falo(0);
await kl('KeyK'); q = await st(); ok('K presunie do vozňa', q.car > 0 && q.sit < 0, q);
if (q.car) { const m = await g.evaluate(() => { const V = MYTN.vlak, S = MYTN.S; for (let z = -9; z < 9; z += 0.2) for (const x of [0, 0.3, -0.3, 0.6, -0.6]) if (V.can(x, z) && V.volne(x, z)) { S.wx = x; S.wz = z; return 1; } return 0; }); await kl('KeyE'); q = await st(); ok('E pri sedadle posadí', m && q.ws, q); ok('Vstať je na E', q.p.some((t) => t === 'E Vstať'), q.p); await kl('KeyE'); q = await st(); ok('E znova vstane', !q.ws && q.sit < 0, q); await kl('KeyK'); }
await g.evaluate(() => { MYTN.S.v = 0; }); await kl('KeyO'); await krok(20); q = await st(); ok('O vystúpi', q.von && !q.vo, q); ok('dvere sú na E', / \(E\)$/.test(q.dv), q.dv);
await falo(1); await krok(12); q = await st(); ok('ponuka má E a Q', q.p.join() === 'E Vziať kľúč,Q Teraz nie', q.p); ok('dvere vtedy ukazujú svoj kláves', / \((O|L)\)$/.test(q.dv), q.dv);
await kl('KeyE'); ok('E zoberie kľúč a dvere nechá', await g.evaluate(() => VZATE === 'E') && (await st()).von); await kl('KeyQ'); ok('Q = teraz nie', await g.evaluate(() => VZATE === 'Q')); await g.evaluate(() => { MYTN.draw(); }); await g.screenshot({ path: kam + '/pesi.png' });
await falo(0); await krok(12); q = await st(); ok('E sa vráti dverám', / \(E\)$/.test(q.dv), q.dv); await kl('KeyE'); await krok(20); q = await st(); ok('E pri dverách zareaguje', !q.von || q.vo || !/^$/.test(q.dv), q);
ok('bez chýb v hre', !chyby.length, chyby); console.log(zle ? 'CHYBY ' + zle : 'v poriadku'); await b.close(); srv.close(); process.exitCode = zle ? 1 : 0;
