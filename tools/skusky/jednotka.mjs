// Prechod elektrickou jednotkou 660 a 661 pešo klávesmi z kabíny do kabíny a späť, aj s obchádzaním záchoda v poslednom vozni.
// node tools/skusky/jednotka.mjs 661   (treba zostavenú hru a balík playwright; premenná CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), ids = (process.argv[2] || '661').split(',');
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let zle = 0;
for (const id of ids) {
  const g = await b.newPage({ viewport: { width: 900, height: 520 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e).slice(0, 300)));
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
  await g.evaluate((id) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); }, id);
  await g.waitForFunction('MYTN.S.ready', null, { timeout: 90000 }); await g.waitForTimeout(500);
  const v = await g.evaluate(() => {
    const M = MYTN, S = M.S, c = M.depo.h.cab(), o = [], e = (t, k) => dispatchEvent(new KeyboardEvent(t, { code: k, bubbles: true })); document.querySelector('.mt-help').hidden = true; M.start.preskoc(); S.v = 0; S.brake = 8; for (let i = 0; i < 20; i++) M.step(0.05); M.act.vlak(); M.step(0.02);
    /** drží kláves W v danom smere, kým neplatí podmienka; vráti, či sa tam dostal */
    const chod = (nazov, yaw, kde) => { M.look.yaw = yaw; M.look.pitch = 0; e('keydown', 'KeyW'); let n = 0; while (n++ < 5000 && !kde()) M.step(0.02); e('keyup', 'KeyW'); M.step(0.02); const ok = !!kde(); o.push({ nazov, ok, vozen: c.sek, x: +S.wx.toFixed(2), z: +S.wz.toFixed(2), podlaha: +c.vys.toFixed(2) }); return ok; };
    const D = Math.PI, H = 0, dox = (nazov, x) => { const s = Math.sign(x - S.wx) || 1; return chod(nazov, s > 0 ? -Math.PI / 2 : Math.PI / 2, () => (S.wx - x) * s >= 0); };
    S.wx = 0; const vz = c.dvojity.rad;
    for (const t of vz.slice(1, -1)) chod('stredný vozeň ' + t, D, () => c.sek === t);
    chod('posledný vozeň, po záchod', D, () => c.sek === 1 && S.wz > -3.0); chod('rovno do steny záchoda', D, () => S.wz > 3.1);
    dox('úkrok vedľa záchoda', 0.62); chod('okolo záchoda', D, () => S.wz > 3.1); dox('späť do uličky', 0); chod('zadná kabína', D, () => S.wz > 10.35);
    chod('späť, po záchod', H, () => S.wz < 3.15); dox('úkrok vedľa záchoda', 0.62); chod('okolo záchoda', H, () => S.wz < -3.1); dox('späť do uličky', 0); for (const t of [...vz].reverse().slice(1)) chod('späť do vozňa ' + t, H, () => c.sek === t); chod('predná kabína', H, () => S.wz < -10.35);
    return o; });
  console.log(id); for (const q of v) { const ma = q.nazov !== 'rovno do steny záchoda'; if (q.ok !== ma) zle++; console.log(q.ok === ma ? '  ok ' : '  ZLE', q.nazov, JSON.stringify(q)); } if (chyby.length) { zle++; console.log('  CHYBY', chyby); } await g.close();
}
await b.close(); srv.close(); process.exitCode = zle ? 1 : 0;
