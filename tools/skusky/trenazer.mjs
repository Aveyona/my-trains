// Trenažér v kabíne: z učebnice sa spustia všetky štyri cvičenia, robot ich odjazdí dobre aj zle, potom sa vráti pôvodný vlak a uložená jazda ostane nedotknutá.
// node tools/skusky/trenazer.mjs [priečinok na obrázky]   (treba zostavenú hru, php a balík playwright; MOBIL=1 = telefón naležato; CAST=1, 2 alebo 3 spustí len časť, dajú sa pustiť naraz)
import http from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), CAST = process.env.CAST || '123', cast = (n) => CAST.includes(n), kam = process.argv[2] || '/tmp/trenazer', stav = `${kam}/stav${CAST}.json`; await mkdir(kam, { recursive: true }); await rm(stav, { force: true });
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
const g = await b.newPage(process.env.MOBIL ? { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 200 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const foto = async (n) => { await g.evaluate(async () => { const M = MYTN; if (M.renderer) M.renderer.lenive = false; for (let i = 0; i < 6; i++) { M.step(0.001); M.draw(); await new Promise((r) => setTimeout(r, 60)); } }); await g.screenshot({ path: `${kam}/${n}${process.env.MOBIL ? '-mobil' : ''}.png` }); };
// skutočný začiatok: hráč má iný rušeň a uloženú jazdu
const pred = await g.evaluate(() => { const a = document.querySelector('[data-m=rusen]'); a.value = '350'; a.dispatchEvent(new Event('change', { bubbles: true })); return [MYTN.depo.h.model().id, MYTN.vlak.voz.length, JSON.stringify(Object.entries(localStorage).filter(([k]) => /jazda$/.test(k)))]; });
await g.evaluate(() => document.querySelector('nav [data-vycvik]').click()); await g.locator('.vy-tre li').first().waitFor(); ok('v učebnici sú štyri cvičenia', await g.locator('.vy-tre li').count(), 4);
await g.locator('.vy-tre').scrollIntoViewIfNeeded(); await g.screenshot({ path: `${kam}/0-ucebnica.png` }); await g.locator('.vy-tre [data-i=r]').click(); await g.waitForFunction('MYTN.trenazer.on', null, { timeout: 60000, polling: 200 });
await g.evaluate(() => {
  const M = MYTN, S = M.S, T = M.trenazer; window.kroky = (rob, max = 400) => { let t = 0; while (T.on && !T.vysl && t < max) { rob(t); M.step(0.1); t += 0.1; } const v = T.vysl; return v ? [v.n, v.veta, T.chyby, +t.toFixed(0)] : ['nič', T.el.innerText, S.v, S.dist]; };
  window.dobre = { r: () => { let d = 0; return (t) => { const v = S.v * 3.6; S.brake = 0; if (S.cyl > 0.3) return; if (v > 37) S.power = v > 41 ? 0 : 2; else if (v > 33) S.power = Math.min(S.power, 3); else if (t - d > 2 && S.power < 6) { S.power++; d = t; } }; },
    z: () => () => { const d = T.d - (S.dist - T.d0), v = S.v, a = v * v / (2 * Math.max(0.5, d - 1)); S.power = v < 3 && d > 25 ? 3 : 0; if (v < 3 && d > 25) S.brake = 0; else S.brake = a > 0.75 ? 7 : a > 0.6 ? 5 : a > 0.45 ? 3 : d < 3 ? 4 : v < 1.2 ? 0 : a > 0.3 ? 2 : 0; },
    b: () => () => { const f = M.skBrzdy.f; if (f === 'zabrzdi') S.brake = 6; if (f === 'odbrzdi') S.brake = 0; }, s: () => { let t0 = 0; return (t) => { if (T.t0 !== null) { t0 = t0 || t; if (t - t0 > 1 && !S.emerg) M.act ? M.act.emerg() : (S.emerg = true, S.power = 0, S.brake = 10); } }; } };
}); ok('cvičný vlak má rušeň 163 a vozne', await g.evaluate(() => [MYTN.depo.h.model().id, MYTN.vlak.voz.length > 0, MYTN.S.online, MYTN.S.plne]), ['163', true, false, 0]);
if (cast(1)) await foto('1-rozjazd');
const cvic = (id, rob = 'dobre') => g.evaluate(([id, rob]) => { if (MYTN.trenazer.id !== id || MYTN.trenazer.vysl) MYTN.trenazer.zacni(id); return kroky(rob === 'dobre' ? dobre[id]() : new Function('t', 'const S=MYTN.S,T=MYTN.trenazer,M=MYTN;' + rob)); }, [id, rob]);
for (const id of [...(cast(1) ? 'rz' : ''), ...(cast(2) ? 'bs' : '')]) { const v = await cvic(id); console.log(id, JSON.stringify(v)); ok('dobre odjazdené ' + id, v[0] >= 2, true); await foto('2-' + id + '-vysledok'); }
if (cast(3)) { await g.evaluate(() => { MYTN.trenazer.zacni('z'); for (let i = 0; i < 100; i++) MYTN.step(0.1); }); await foto('3-zastavenie'); await g.evaluate(() => { const T = MYTN.trenazer; T.zacni('s'); T.kedy = 0; for (let i = 0; i < 15; i++) MYTN.step(0.1); }); await foto('4-stoj'); }
const zl = { r: 'S.brake=0;S.power=S.v*3.6>38&&t>60?0:10;', z: '', b: "if(M.skBrzdy.f)M.skBrzdy.el.querySelector('[data-b=x]')?M.skBrzdy.odstup():M.skBrzdy.odstup();", s: '' };
if (cast(3)) for (const id of 'rzbs') { const v = await cvic(id, zl[id]); console.log(id, JSON.stringify(v)); ok('zle odjazdené ' + id, v[0], id === 'r' ? v[0] <= 1 ? v[0] : 1 : 0); }
await g.evaluate(() => document.querySelector('.mt-tre [data-t=von]').click()); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 }); await g.locator('.vy-tre li.ma').first().waitFor();
ok('výsledky sú v učebnici', await g.locator('.vy-tre li.ma').count() > 0); await g.locator('.vy-tre').scrollIntoViewIfNeeded(); await g.screenshot({ path: `${kam}/5-ucebnica-potom.png` });
ok('späť je denná doba hráča', await g.evaluate(() => document.querySelector('[data-m=hour] [aria-pressed=true]')?.dataset.v), 'teraz'); ok('späť je pôvodný vlak a uložená jazda sa nezmenila', await g.evaluate(() => [MYTN.depo.h.model().id, MYTN.vlak.voz.length, JSON.stringify(Object.entries(localStorage).filter(([k]) => /jazda$/.test(k)))]), pred); ok('nejazdí sa', await g.evaluate(() => [MYTN.S.run, MYTN.trenazer.on]), [false, false]);
ok('bez chýb', chyby, []); console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); srv.close(); process.exitCode = zle ? 1 : 0;
