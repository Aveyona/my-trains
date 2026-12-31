// Nastavenia grafiky zvlášť pre mobil a tablet a zvlášť pre počítač (src/stupne.js, skladNastaveni), s prihláseným hráčom. Asi minúta.
// node tools/skusky/grafika-zvlast.mjs <trains.js>   (OBR=priečinok uloží obrázky karty Grafika)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(path.join(import.meta.dirname, '../..')), JS = process.argv[2];
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = u === '/assets/trains.js' ? path.resolve(JS) : path.join(R, u); if (u !== '/assets/trains.js' && !f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let zle = 0;
const UA = { win: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', tel: 'Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36', ipad: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15' };
/** jedno spustenie hry: z = zariadenie { ua, prst = hlavné ovládanie prstom, mys = je pripojená aj myš, dotyky }, ulozene = obsah úložiska, zmen = čo hráč zmení; vráti { nastavenia, úložisko } */
async function hra(z, ulozene, zmen, obr) {
  const c = await b.newContext({ userAgent: UA[z.ua], viewport: z.prst ? { width: 844, height: 390 } : { width: 1280, height: 720 }, hasTouch: !!z.prst || !!z.dotyky }), g = await c.newPage(); g.setDefaultTimeout(120000); const E = []; g.on('pageerror', (e) => E.push(String(e).slice(0, 200)));
  await g.addInitScript(([z, u]) => { const m = window.matchMedia.bind(window); window.matchMedia = (q) => (q === '(pointer:coarse)' ? { matches: !!z.prst, addEventListener() {} } : q === '(any-pointer:fine)' ? { matches: !!z.mys, addEventListener() {} } : m(q)); if (z.dotyky) Object.defineProperty(navigator, 'maxTouchPoints', { get: () => z.dotyky }); if (!z.ua.includes('tel')) Object.defineProperty(navigator, 'userAgentData', { get: () => undefined }); for (const k in u) localStorage.setItem(k, u[k]); }, [z, ulozene]);
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready');
  const v = await g.evaluate((zmen) => { const M = (k) => document.querySelector(`[data-m="${k}"]`); for (const [k, x] of Object.entries(zmen || {})) { const e = M(k); if (e.tagName === 'BUTTON') e.click(); else if (e.type === 'range') { e.value = x; e.dispatchEvent(new Event('change')); } else e.querySelector(`[data-v="${x}"]`).click(); }
    const o = {}, st = (k) => { const q = M(k).querySelector('[aria-pressed=true]'); return q ? q.dataset.v : ''; }; for (const k of ['q', 'tien', 'ostr', 'noc', 'kyv']) o[k] = st(k); for (const k of ['dohlad', 'stromy', 'ludia', 'auta', 'objekty', 'stromyD']) o[k] = +M(k).value; o.veta = document.querySelector('[data-k2=graf] .popis').textContent; const u = {}; for (let i = 0; i < localStorage.length; i++) u[localStorage.key(i)] = localStorage.getItem(localStorage.key(i)); return { o, u }; }, zmen);
  if (obr && process.env.OBR) { await g.evaluate(() => { [...document.querySelectorAll('.mt-hm button')].find((q) => q.offsetParent && q.textContent.trim() === 'Nastavenia').click(); }); await g.waitForTimeout(500); await g.screenshot({ path: path.join(process.env.OBR, obr + '.png') }); }
  if (E.length) { zle++; console.log('CHYBA stránky', E.slice(0, 2)); } await c.close(); return v;
}
const over = (n, o, x) => { const r = Object.entries(x).filter(([k, v]) => String(o[k]) !== String(v)); if (r.length) zle++; console.log(r.length ? 'ZLE' : 'ok ', n, r.map(([k, v]) => `${k}: je ${o[k]}, má byť ${v}`).join('; ')); };
const MOBIL = { q: 'low', tien: 'vyp', ostr: 'auto', dohlad: 800, stromy: 55, ludia: 40, auta: 30, objekty: 30, stromyD: 0 }, PC = { q: 'full', tien: 'norm', dohlad: 2600, stromy: 125, ludia: 100, auta: 100, objekty: 100 };
const tel = { ua: 'tel', prst: 1 }, win = { ua: 'win' }, hyb = { ua: 'win', prst: 1, mys: 1 }, ipad = { ua: 'ipad', prst: 1, dotyky: 5 };
const j = JSON.stringify, STARE = { mytn_detaily: j('ultra'), mytn_vlastne: j({ on: 1, d: 3500, s: 170 }), mytn_tiene: j('norm'), mytn_ostrost: j('plna'), mytn_stromyD: j(5000), mytn_noc: j(0) }, STARO = { q: 'ultra', tien: 'norm', ostr: 'plna', dohlad: 3500, stromy: 170, stromyD: 5000, noc: 0 };
over('nový hráč na telefóne', (await hra(tel, {}, null, 'telefon')).o, MOBIL); over('nový hráč na počítači', (await hra(win, {}, null, 'pocitac')).o, PC); over('nový hráč na iPade', (await hra(ipad, {})).o, MOBIL); over('telefón s pripojenou myšou', (await hra({ ua: 'tel', mys: 1 }, {})).o, MOBIL);
over('počítač s doterajšími nastaveniami', (await hra(win, STARE)).o, STARO); let a = await hra(tel, STARE); over('telefón, kde si hráč nastavenia zvolil', a.o, STARO);
a = await hra(tel, STARE, { grafOn: 1 }); over('Vrátiť predvolené na telefóne', a.o, MOBIL); over('po obnovení stránky', (await hra(tel, a.u)).o, MOBIL);
a = await hra(hyb, STARE); over('počítač bez klávesnice (tablet) nezačne nastaveniami počítača', a.o, MOBIL); a = await hra(hyb, a.u, { q: 'full', tien: 'niz', ostr: 'usporna', dohlad: 1200, ludia: 10, stromyD: 2000 }); over('zmena na ňom', a.o, { q: 'full', tien: 'niz', ostr: 'usporna', dohlad: 1200, ludia: 10, stromyD: 2000 });
a = await hra(win, a.u, null); over('počítač ostal, aký bol', a.o, STARO); a = await hra(win, a.u, { q: 'full', tien: 'vyp', auta: 5 }); a = await hra(hyb, a.u); over('tablet si pamätá svoje aj po zmene na počítači', a.o, { q: 'full', tien: 'niz', ostr: 'usporna', dohlad: 1200, ludia: 10, stromyD: 2000, auta: 30 });
console.log(zle ? 'CHYBY: ' + zle : 'VŠETKO V PORIADKU'); await b.close(); srv.close(); process.exit(zle ? 1 : 0);
