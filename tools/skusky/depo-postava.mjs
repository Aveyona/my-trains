// Vlastná postava v depe: chôdza, zrážky s jamou, strojmi a vlakom, nastúpenie do každého dielu a vystúpenie. Ukladá snímky.
// node tools/skusky/depo-postava.mjs 350,671 /tmp/obr [pc | mobil | lezato]   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '350', kam = '/tmp/depo', typ = 'pc'] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ pc: { viewport: { width: 1280, height: 720 } }, mobil: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, lezato: { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true } }[typ]), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; document.querySelectorAll('.mt-menu').forEach((q) => { q.hidden = true; }); const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); }); let n = 0, zle = 0;
const foto = async (t) => { await g.evaluate(() => { const d = MYTN.depo; for (let i = 0; i < 30; i++) d.krok(0.05); d.kB = ''; d.kresli(); }); await g.screenshot({ path: `${kam}-${typ}-${++n}.jpg`, type: 'jpeg', quality: 85 }); console.log('snímka', n, t); };
for (const id of ids.split(',')) {
  await g.evaluate((id) => { const d = MYTN.depo; const [r, ...v] = id.split('+'); d.vystav(v.length ? { rus: r, voz: v } : { r: 1, id: r }); }, id); await foto(id + ' pred vlakom');
  if (typ === 'pc') { const p = await g.evaluate(() => [MYTN.depo.pesi.x, MYTN.depo.pesi.z]); await g.keyboard.down('KeyW'); await g.evaluate(() => { for (let i = 0; i < 10; i++) MYTN.depo.krok(0.05); }); await g.keyboard.up('KeyW'); const q = await g.evaluate(() => [MYTN.depo.pesi.x, MYTN.depo.pesi.z]); console.log('kláves W posunul o', Math.hypot(q[0] - p[0], q[1] - p[1]).toFixed(2), 'm'); }
  const r = await g.evaluate(() => {
    const d = MYTN.depo, p = d.pesi, Po = d.podl, o = { jama: 0, prekazka: 0, kamera: 0, presiel: 0, nastup: [], chyba: [] }; let s = 7; const nah = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 12000; i++) { if (i % 40 === 0) { d.P.yaw = nah() * 6.28; d.P.pitch = nah() * 1.4 - 0.7; } if (i % 3000 === 0) p.postav(); const x = p.x, z = p.z; p.krok(0.05, 1, nah() < 0.3 ? 1 : 0, nah() < 0.5); o.presiel += Math.hypot(p.x - x, p.z - z); if (Po.vJame(p.x, p.z)) o.jama++; if (!Po.volne(p.x, p.z)) o.prekazka++; if (Po.auto(d.P.x, d.P.z, 0) && d.P.y < 4) o.kamera++; } o.presiel = Math.round(o.presiel);
    for (const q of p.diely()) for (const st of [1, -1]) for (const k of [-0.7, 0, 0.7]) { const m = Po.najblizsie(st * (d.stoja()[0][1] + 0.8), q.z + k * q.L); if (!m) { o.chyba.push(['niet miesta', q.sek, q.n]); continue; } p.na(...m); const w = p.pri(); if (!w) { o.chyba.push(['nevidí vlak', q.sek ?? 'v' + q.n, st, k]); continue; } p.nastup(); if (!d.vnutri) { if (q.osob || q.rus) o.chyba.push(['nenastúpil', q.sek, q.n]); continue; } const K = { ...d.K }, can = d.vnutri === 'rusen' ? d.h.cab().can(K.x, K.z) : d.vlak.can(K.x, K.z); if (!can) o.chyba.push(['stojí v stene', q.sek ?? 'v' + q.n, +K.x.toFixed(2), +K.z.toFixed(2)]); d.krok(0.05); d.von(true); if (!Po.volne(p.x, p.z)) o.chyba.push(['vystúpil do prekážky', q.sek, p.x, p.z]); o.nastup.push(`${q.sek ?? 'v' + q.n}:${(p.z - m[1]).toFixed(1)}`); }
    p.postav(); o.nastup = o.nastup.join(' '); return o;
  }); if (r.jama || r.prekazka || r.chyba.length) zle++; console.log(id, JSON.stringify(r));
  await g.evaluate(() => { const d = MYTN.depo, p = d.pesi, q = p.diely()[0]; const m = d.podl.najblizsie(d.stoja()[0][1] + 0.9, q.z - q.L * 0.6); p.na(...m); d.P.yaw = 0.9; d.P.pitch = -0.1; }); await foto(id + ' pri kabíne'); await g.evaluate(() => MYTN.depo.pesi.nastup()); await foto(id + ' vo vlaku'); await g.evaluate(() => MYTN.depo.von(true)); await foto(id + ' po vystúpení');
}
if (typ === 'pc') { // pôvodné ovládanie: voľná kamera, L dnu a von, úprava farieb
  const st = () => g.evaluate(() => { const d = MYTN.depo; for (let i = 0; i < 6; i++) d.krok(0.05); return [d.pesi.ide, d.vnutri, d.pesi.fig.visible, +d.P.x.toFixed(2), +d.P.y.toFixed(2), +d.P.z.toFixed(2)].join(' '); }); await g.evaluate(() => MYTN.depo.pesi.postav()); console.log('chodí     ', await st());
  for (const [k, t] of [['KeyC', 'C kamera  '], ['KeyL', 'L dnu     '], ['KeyL', 'L von     '], ['KeyC', 'C chodí   ']]) { await g.keyboard.press(k); console.log(t, await st()); } await g.keyboard.press('KeyC'); await g.keyboard.down('KeyQ'); const h = await st(); await g.keyboard.up('KeyQ'); console.log('Q hore    ', h);
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length || zle ? 1 : 0;
