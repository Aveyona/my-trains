// Ponuka štartu a rozchod koľají: úzka stanica vymení vozidlo za úzkorozchodné a naopak, potom krátka jazda jednotky 425 z Popradu do Tatier.
// node tools/skusky/rozchod.mjs [priečinok na obrázky]   (treba zostavenú hru a playwright)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2];
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, hrac: null };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = [];
g.on('pageerror', (e) => chyby.push(e.message));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready', null, { timeout: 90000 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const stav = () => g.evaluate(() => ({ rusen: document.querySelector('[data-m=rusen]').value, stanica: document.querySelector('[data-m=st]').value }));
const pripravena = () => g.waitForFunction('MYTN.S.ready', null, { timeout: 60000 });
const stanica = async (n) => { await g.evaluate((n) => { const i = document.querySelector('[data-m=st]'); i.focus(); i.value = n; i.dispatchEvent(new Event('input', { bubbles: true })); const B = [...document.querySelectorAll('.list button[data-i]')]; (B.find((q) => q.textContent.trim().startsWith(n)) || B[0]).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); }, n); await pripravena(); return stav(); };
const rusen = async (id) => { await g.evaluate((id) => { const a = document.querySelector('[data-m=rusen]'); if (![...a.options].some((q) => q.value === id)) { const k = document.querySelector('[data-m=katr] [data-k=""]'); if (k) k.click(); } a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await pripravena(); return stav(); };
const V = []; const over = (n, s, ok) => { V.push(ok); console.log(ok ? 'OK ' : 'ZLE', n, JSON.stringify(s)); };
let s = await stav(); over('začiatok', s, s.rusen !== '425');
s = await stanica('Starý Smokovec'); over('úzka stanica', s, s.rusen === '425' && s.stanica === 'Starý Smokovec');
s = await rusen('350'); over('rušeň na normálne koľaje', s, s.rusen === '350' && !/Smokovec/.test(s.stanica));
s = await rusen('425'); over('jednotka 425', s, s.rusen === '425');
s = await stanica('Poprad-Tatry TEŽ'); over('Poprad TEŽ', s, s.rusen === '425' && s.stanica === 'Poprad-Tatry TEŽ');
if (kam) await g.screenshot({ path: `${kam}/rozchod-ponuka.png` });
// jazda z Popradu smerom na Starý Smokovec: rýchlosť na stúpaní a zastávky cestou
await g.evaluate(async () => { const M = MYTN; await M.goTo(M.net.stations.findIndex((q) => q.name === 'Poprad-Tatry TEŽ'), false); });
await g.evaluate(() => document.querySelector('[data-m=go]').click());
const j = await g.evaluate(async () => {
  const M = MYTN, { S, I, net, vlak } = M, R = []; if (M.start.preskoc) M.start.preskoc(); S.brake = 0; S.rucka = 0; S.rev = 1; let m = 0, maxV = 0, min = 1e9, naj = 0; const t0 = performance.now();
  for (let i = 0; i < 30000 && performance.now() - t0 < 30000; i++) {
    const lim = Math.min(I.lim || 40, 80), k = Math.abs(S.v) * 3.6; S.brake = k > lim + 1 ? 4 : 0; S.power = k < lim - 2 ? 10 : k > lim ? 0 : 5; M.step(0.1); m += Math.abs(S.v) * 0.1; maxV = Math.max(maxV, k); if (m > 1500) min = Math.min(min, k);
    if (i % 600 === 0) R.push([Math.round(m), Math.round(k), Math.round(lim), S.brake, +(S.tract || 0).toFixed(2), S.hv, S.ended]); if (i % 50 === 0) { net.load(M.center.x, M.center.z, 6000, () => 0).catch(() => {}); await new Promise((r) => setTimeout(r)); }
  } return { m: Math.round(m), maxV: Math.round(maxV), min: Math.round(min), R: R.map((q) => q.join('/')) };
}).catch((e) => { chyby.push(String(e.stack || e).slice(0, 400)); return { m: 0 }; }); over('jazda do hôr', j, j.m > 2000 && j.min > 50);
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = V.every(Boolean) && !chyby.length ? 0 : 1;
