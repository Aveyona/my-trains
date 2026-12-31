// Ponuka štartu a rozchod koľají: úzka stanica vymení vozidlo za úzkorozchodné a naopak, potom krátka jazda jednotky 425 z Popradu do Tatier.
// node tools/skusky/rozchod.mjs [priečinok na obrázky]   (treba zostavenú hru a playwright)
// CHZ=1 [MS=čas] node tools/skusky/rozchod.mjs prejde Čierny Balog na obe strany
// KOR=1 [VLAK=u37|t47] [SMER=hore|dolu] node tools/skusky/rozchod.mjs prejde celú Korytničku tam aj späť (VLAK = s jej rušňom a vozňami)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2];
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } }; CFG.hrac.garaz = { vozidla: [{ kod: 'elektrarenq1', typ: 'elektraren', rusen: 1, cena: 1, casti: [], op: Array(11).fill(0), d: {} }, ...(process.env.VLAK ? [{ kod: process.env.VLAK + 'q1', typ: process.env.VLAK, rusen: 1, cena: 1, casti: [], op: Array(11).fill(0), d: {} }] : [])], pozicane: [], supravy: [], ceny: {}, vykup: 0.7 };
if (process.env.KOR) CFG.korytnica = { zap: 1, ma: process.env.KOR === 'cudzia' ? 0 : 1 };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = [];
g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 700)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready', null, { timeout: 30000 }).catch((e) => { console.log(chyby.join('\n')); throw e; }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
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
s = await stanica('Štrba OŽ'); over('stanica na ozubnici', s, s.rusen === '495' && s.stanica === 'Štrba OŽ');
s = await rusen('425'); over('425 na ozubnicu nesmie', s, s.rusen === '425' && s.stanica !== 'Štrba OŽ');
if (kam) await g.screenshot({ path: `${kam}/rozchod-ponuka.png` });
// jazda 'id' zo stanice smerom east: rýchlosť, najnižšia rýchlosť po rozbehu a koniec na hľadanej stanici
const jazda = async (id, zo, east, max, ms, bezOz, voz) => {
  if (await g.evaluate(() => MYTN.S.run)) await g.evaluate(() => document.querySelector('[data-m=leave]').click()); await pripravena(); await rusen(id); await stanica(zo); await g.evaluate((v) => { document.querySelector(`[data-m=east] [data-v="${v}"]`).click(); }, east ? 1 : 0); await pripravena();
  await g.evaluate(() => document.querySelector('[data-m=go]').click());
  return g.evaluate(async ([max, ms, bezOz, voz]) => {
    const M = MYTN, { S, I, net, vlak } = M; if (voz) { vlak.set(voz, M.spec()); vlak.ids = null; } if (bezOz) M.spec().ozub = 0; if (M.start.preskoc) M.start.preskoc(); S.brake = 0; S.rucka = 0; S.rev = 1; let m = 0, maxV = 0, min = 1e9, hist = 0; const t0 = performance.now(), R = [], z = [M.spec().rozchod, net.edges[vlak.H.e].rz];
    window.STAV = () => JSON.stringify({ hv: S.hv, p: S.power, t: S.tract, b: S.brake, cyl: S.cyl, ru: S.rucka, rev: S.rev, voz: vlak.voz.length, mass: vlak.mass, v: S.v, nan: Object.entries(S).filter(([, x]) => typeof x === 'number' && !Number.isFinite(x)).map((x) => x[0]), I: Object.entries(I).filter(([, x]) => typeof x === 'number' && Number.isNaN(x)).map((x) => x[0]), H: vlak.H, start: S.start, pitch: S.pitch, sklon: vlak.sklon, osob: vlak.osob, spec: Object.entries(M.spec()).filter(([, x]) => typeof x === 'number'), P: M.prv.P }); for (let i = 0; i < 60000 && performance.now() - t0 < ms; i++) {
      const lim = Math.min(I.lim || 40, max), k = Math.abs(S.v) * 3.6; S.brake = k > lim + 1 ? Math.min(10, 4 + (k - lim)) : 0; S.power = k < lim - 2 ? 10 : k > lim ? 0 : 5; const d = Math.abs(S.v) * 0.1; try { M.step(0.1); } catch (e) { throw new Error(STAV() + e.message); } m += d; if (net.edges[vlak.H.e].hist) hist += d; maxV = Math.max(maxV, k); if (m > 1500) min = Math.min(min, k);
      if (i % 900 === 0) R.push([Math.round(m), Math.round(k), Math.round(lim), S.hv, S.ended].join('/')); if (i % 50 === 0) { net.load(M.center.x, M.center.z, 6000, () => 0).catch(() => {}); await new Promise((r) => setTimeout(r)); } if (m > 1500 && k < 0.2) break;
    } const f = S.front, oz = !!f && net.edges[f.e].oz.some((q) => f.s > q[0] + 0.5 && f.s < q[1]); return { oz, voz: vlak.voz.length, ciel: f ? net.stations.filter((q) => q.rz === 760 && Math.hypot(q.x - M.center.x, q.z - M.center.z) < 300).map((q) => q.name) : [], rozchod: z, m: Math.round(m), hist: Math.round(hist), maxV: Math.round(maxV), min: Math.round(min), R, ...(m < 1 ? { stav: STAV() } : {}) };
  }, [max, ms, !!bezOz, voz || null]).catch((e) => { chyby.push(String(e.stack || e).slice(0, 900)); return { m: 0 }; });
};
if (process.env.OZ) { // len ozubnica: nahor zo Štrby, nadol zo Štrbského Plesa, 425 pred ozubnicou
  const q = await jazda('495', 'Štrba OŽ', false, 80, +(process.env.MS || 30000)); over('495 po ozubnici nahor', q, q.m > 700 && q.maxV <= 32 && q.min > 25);
  const w = await jazda('495', 'Štrbské Pleso', false, 80, +(process.env.MS || 30000)); over('495 zo Štrbského Plesa dolu do Štrby', w, w.m > 700 && w.maxV < 45);
  const x = await jazda('495', 'Štrbské Pleso', false, 80, 12000, true); over('bez ozubených kolies zastane pred ozubnicou', x, x.m > 20 && x.m < 400 && x.oz === false);
  console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exit(V.every(Boolean) && !chyby.length ? 0 : 1); }
{ // Korytnička: vypnutá sa nenačíta a stanice nemá v ponuke; KOR=1 ju zapne a prejde celú tam aj späť, KOR=cudzia ukáže koľaje bez staníc
  const q = await g.evaluate(() => { const n = MYTN.net; return { st: n.stations.filter((x) => /Korytnička|Korytnica|Podsuchá|Patočiny/.test(x.name)).length, c: n.idx.c.filter((x) => /^kor_/.test(x[0])).length }; });
  over('Korytnička ' + (process.env.KOR || 'vypnutá'), q, process.env.KOR === '1' ? q.st === 5 && q.c === 5 : q.st === 0 && q.c === (process.env.KOR ? 5 : 0));
  if (process.env.KOR === '1') { const z = await g.evaluate(() => { const K = window.MYTN_CONFIG.korytnica, n = MYTN.net.stations, f = () => { const i = document.querySelector('[data-m=st]'); i.focus(); i.value = 'korytn'; i.dispatchEvent(new Event('input', { bubbles: true })); return [...document.querySelectorAll('.list button[data-i]')].filter((q) => /Korytnička|Korytnica kúpele/.test(q.textContent.split(', najbližšia')[0])).length; }; K.ma = 0; const a = f(); K.ma = 1; return [a, f()]; }); over('predaj a kúpa areálu počas hry', z, z[0] === 0 && z[1] === 3); }
  if (process.env.KOR === '1') for (const [r, hore, dolu] of { u37: [['u37q1', Array(3).fill('KOB'), Array(4).fill('KOZ')]], t47: [['t47q1', Array(3).fill('KBA'), Array(3).fill('KBA')]] }[process.env.VLAK] || [['elektrarenq1']]) for (const [z, V2] of [['Ružomberok, Korytnička', hore], ['Korytnica kúpele', dolu]].filter((q, i) => !process.env.SMER || (process.env.SMER === 'dolu') === !!i)) { const w = await jazda(r, z, true, 30, +(process.env.MS || 600000), 0, V2); over(r + ' z ' + z, w, w.m > 23000 && w.m < 23500 && w.hist > 23000 && w.voz === (V2 || []).length && w.maxV <= 35); }
  if (process.env.KOR) { console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exit(V.every(Boolean) && !chyby.length ? 0 : 1); } }
if (process.env.CHZ) { // Čierny Balog: celé jazdy elektrárňou na obe strany, končí na konci koľaje alebo po MS
  for (const [z, v] of [['Čierny Balog', false], ['Čierny Balog', true], ['Vydrovo - Korytárske', false]]) { const q = await jazda('elektrarenq1', z, v, 20, +(process.env.MS || 150000)); over('elektráreň z ' + z + (v ? ' na východ' : ' na západ'), q, q.m > 1000 && q.maxV <= 25 && q.rozchod[0] === q.rozchod[1]); }
  console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exit(V.every(Boolean) && !chyby.length ? 0 : 1); }
s = await stanica('Čierny Balog'); over('Čiernohronská železnica', s, s.rusen === 'elektrarenq1' && s.stanica === 'Čierny Balog');
let j = await jazda('425', 'Poprad-Tatry TEŽ', true, 80, +(process.env.MS || 25000)); over('425 z Popradu do hôr', j, j.m > 1000 && j.min > 50);
j = await jazda('elektrarenq1', 'Vydrovo - Korytárske', false, 15, +(process.env.MS || 60000)); over('elektráreň do Prostrednej doliny', j, j.hist > 200 && j.rozchod[0] === j.rozchod[1]);
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = V.every(Boolean) && !chyby.length ? 0 : 1;
