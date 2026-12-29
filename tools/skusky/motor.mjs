// Čo vypne motor: jazda pri nastavenom počte snímok a so zaseknutiami. Vypíše každú zmenu motora, ťahu a rýchlobrzdy aj s miestom v kóde, otáčky a hlasitosť motora.
// node tools/skusky/motor.mjs [rušeň] [FPS] [sekúnd jazdy] [po=elektrický rušeň pred ním]   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id = '69muv', fps = '3', cas = '600', po = ''] = process.argv.slice(2);
const CFG = { version: 't', ...(process.env.NAOZAJ ? {} : { test: 1 }), track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
const vyber = async (id) => { await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 }); await g.evaluate(() => document.querySelector('[data-m=go]').click()); };
if (!process.env.NAOZAJ) await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
if (po) { await vyber(po); console.log('pred tým', po, await g.evaluate(() => { const M = MYTN; M.start.preskoc(); M.S.v = 0; M.prv.klik('zberac'); for (let i = 0; i < 80; i++) M.start.krok(0.1); return { zb: M.S.zb, zbv: M.S.zbv, hv: M.S.hv }; })); }
await vyber(id);
const v = await g.evaluate(async ([fps, cas, po, naozaj]) => {
  const M = MYTN, S = M.S, Z = [], cp = { cislo: 'Sl 1', i: 1, ciel: 1, body: [{ od: Date.now(), st: 0 }, { pr: Date.now() + 9e6, od: Date.now() + 9e6, st: 1 }], misia: { id: 7, ob: 'normalna' } }; let T = 0;
  if (po) { M.online.cp = cp; S.online = true; M.startuj(); S.online = false; M.online.cp = null; } else M.start.preskoc();
  if (!naozaj) M.renderer.render = () => {}; for (const k of ['hv', 'power', 'emerg', 'zb']) { let h = S[k]; Object.defineProperty(S, k, { configurable: true, get: () => h, set: (x) => { if (x !== h) Z.push(`${T.toFixed(1)} s ${k} ${h} > ${x} ${(new Error().stack.split('\n')[2] || '').replace(/^.*at /, '').slice(0, 60)}`); h = x; } }); }
  S.plne = 1; S.brake = 0; S.power = 6; const L = (d) => { let x = Math.min(0.6, d); while (x > 0.1) { M.step(0.1); x -= 0.1; } M.step(x); }, /* rovnaké delenie času ako loop() v src/main.js */ n = M.snd, o = []; let min = 1e9, posl = 0, i = 0;
  { const k = M.start.krok; M.start.krok = function (d) { const a = S.zbv; k.call(this, d); if (!(d >= 0) || S.zbv < a) Z.push(`${T.toFixed(1)} s krok času ${d}, zbv ${a} > ${S.zbv}, zb ${S.zb}`); }; } // krokD
  if (naozaj) { // skutočné hodiny a kreslenie: v prehliadači bez grafickej karty má hra sama 1 až 5 snímok za sekundu
    const t0 = performance.now(); while ((T = (performance.now() - t0) / 1000) < cas) { await new Promise((r) => setTimeout(r, 2500)); if (Math.abs(S.v) * 3.6 > 50) S.power = 4; const N = n.d2; o.push([T.toFixed(0) + ' s', document.querySelector('.mt-fps') ? document.querySelector('.mt-fps').textContent : '', (S.v * 3.6).toFixed(0) + ' km/h', 'ťah ' + S.power + '/' + S.tract.toFixed(2), 'motor ' + S.hv, Math.round(M.prist.h.ot()) + ' ot', 'zvuk ' + (N ? N.g.gain.value.toFixed(3) + ' hlasitosť ' + n.level().toFixed(3) + ' ' + n.c.state + ' pod ' + n.pod.gain.value.toFixed(2) : '-'), [...document.querySelectorAll('.mt-toast')].map((e) => e.textContent).join('|').slice(0, 90)].join(', ')); }
    return { zmeny: Z.slice(0, 40), priebeh: o };
  }
  while (T < cas) {
    const d = i % 100 === 99 ? [0.7, 2, 6, 30][(i / 100 | 0) % 4] : 1 / fps; i++; T += d; L(d); if (i % 100 === 0) M.step(-0.2); /* čas dozadu po zaseknutí, taký krok robí loop() po pozadie() */ if (Math.abs(S.v) * 3.6 > 50) { S.v = Math.sign(S.v) * 50 / 3.6; } if (T > 20) min = Math.min(min, M.prist.h.ot());
    if (T - posl > cas / 12) { posl = T; o.push([Math.round(T) + ' s', Math.round(S.v * 3.6) + ' km/h', 'ťah ' + S.power + '/' + S.tract.toFixed(2), 'motor ' + S.hv, Math.round(M.prist.h.ot()) + ' ot', 'vzduch ' + (+S.vzd).toFixed(1), n.d2 ? 'zvuk ' + n.d2.g.gain.value.toFixed(3) : '', (document.querySelector('.mt-toast') || {}).textContent].join(', ')); }
    await new Promise((r) => setTimeout(r, i % 5 ? 0 : 8)); if (S.havaria || (i > 60 && Math.abs(S.v) < 0.01 && S.power)) { o.push('stojí v ' + T.toFixed(0) + ' s'); S.v = 0; S.havaria = null; break; }
  }
  return { zmeny: Z.slice(0, 40), priebeh: o, najmenejOtacok: Math.round(min) };
}, [+fps, +cas, po, !!process.env.NAOZAJ]); console.log(JSON.stringify(v, null, 1)); if (chyby.length) console.log('CHYBY', chyby.slice(0, 3)); await b.close(); srv.close();
