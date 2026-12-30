// Návod pri spúšťaní rušňa (src/start-navod.js): má každý krok na každom vozidle a oboch stanovištiach vetu čo robiť, kde to je a prečo? Vypíše všetky vety.
// node tools/skusky/start-navod.mjs [vsetky alebo rušne] [priečinok na obrázky]   (MOBIL=1 = dotykový telefón; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = 'vsetky', kam = ''] = process.argv.slice(2);
const CFG = { version: 't', ...(process.env.NAOZAJ ? {} : { test: 1 }), track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ ...(process.env.MOBIL ? { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } }) }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const { mkdirSync } = await import('node:fs'); if (kam) mkdirSync(kam, { recursive: true }); let zle = 0; const vety = new Map();
const Z = ids === 'vsetky' ? await g.evaluate(() => MYTN.RUSNE.map((r) => r.id)) : ids.split(',');
for (const id of Z) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); if (![...a.options].some((o) => o.value === id)) a.add(new Option(id, id)); /* aj vozidlá, ktoré sa dajú len získať */ a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 100 });
  const v = await g.evaluate(async (id) => {
    const M = MYTN, S = M.S, st = M.start, P = [], V = [], q = (s) => st.el.querySelector(s).textContent; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 40)); const m = M.RUSNE.find((r) => r.id === id);
    for (const sit of [0, 1]) { st.zrus(); st.zacni(m, { bezPreskoc: true }); S.sit = sit; for (let i = 0; i < st.K.length; i++) { st.i = i; st.bezi = false; st.t = 0; if (st.k.druh === 'brzda') S.brake = 3; st.nz = ''; st.kresli(); const k = st.k, co = q('[data-co]'), w = q('[data-w]'); V.push([k.druh, sit, k.nazov, co, w]); if (!co || !w) P.push(`${sit} ${k.nazov}: chýba veta`); if (/označený prvok/.test(co)) P.push(`${sit} ${k.nazov}: všeobecná veta`); if (k.prvok && !/^(odchod|brzda)$/.test(k.druh) && !/, je /.test(co)) P.push(`${sit} ${k.nazov}: chýba miesto`); } }
    // nesprávny úkon: povie prečo a čo skôr
    S.sit = 0; st.zrus(); st.zacni(m, { bezPreskoc: true }); let hl = ''; const T = st.h.toast; st.h.toast = (t) => { hl = t; }; st.tN = -9e9; S.power = 2; st.krok(0.1); if (!/Najprv/.test(hl)) P.push('ťah pred spustením: chýba dôvod'); const h1 = hl; hl = ''; st.tN = -9e9; st.klik('smer'); if (!/Najprv/.test(hl)) P.push('neskorší prvok: chýba dôvod'); st.h.toast = T; S.view = 1; st.krok(0.01); if (!/kabíny/.test(q('[data-co]'))) P.push('pohľad zvonku: chýba návod'); S.view = 0; st.krok(0.01); return { P, V, h1 };
  }, id);
  for (const [d, s, n, co, w] of v.V) { const z = `${n}: ${co} ${w}`; if (!vety.has(z)) vety.set(z, []); vety.get(z).push(id + (s ? 'b' : 'a')); }
  zle += v.P.length; if (v.P.length) console.log(id, 'CHYBY\n  ' + v.P.join('\n  '));
  if (kam) for (const [n, i] of [['1zaciatok', 0], ['2stred', 3], ['3koniec', 99]]) { await g.evaluate(async (i) => { const M = MYTN, st = M.start, h = document.querySelector('.mt-help'); if (h) h.hidden = true; st.i = Math.min(i, st.K.length - 1); st.bezi = false; st.nz = ''; st.kresli(); M.S.brake = i > 9 ? 5 : 4; if (M.renderer) M.renderer.lenive = false; for (let j = 0; j < 4; j++) { M.step(0.01); M.draw(); await new Promise((r) => setTimeout(r, 30)); } }, i); await g.screenshot({ path: `${kam}/${id}-${n}${process.env.MOBIL ? '-mobil' : ''}.jpg`, type: 'jpeg', quality: 85 }); }
}
for (const [z, i] of vety) console.log(z, i.length > 8 ? `[${i.length}x]` : `[${i.join(',')}]`);
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
