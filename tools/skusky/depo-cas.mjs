// Koľko trvá otvorenie depa z hlavného menu: celý čas, najdlhšie zaseknutie obrazu, čo stálo prípravu programov karty a čo písal pásik.
// node tools/skusky/depo-cas.mjs [priečinok so zostavenou hrou] [hned = kliknúť hneď po načítaní, kým sa menu ešte pripravuje]   (OBR=/tmp/d.png uloží obraz depa; balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.argv[2] || path.join(import.meta.dirname, '../..')), HNED = process.argv[3] === 'hned';
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 960, height: 540 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
if (!HNED) await g.waitForTimeout(15000);
const v = await g.evaluate(async () => {
  const P = WebGL2RenderingContext.prototype, G = {}, T0 = performance.now(), L = [], K = []; let gl = 0; for (const f of ['getProgramParameter', 'getShaderParameter', 'getProgramInfoLog', 'linkProgram', 'compileShader', 'getUniformLocation', 'getActiveUniform', 'texImage2D', 'texSubImage2D', 'readPixels', 'generateMipmap', 'drawElements', 'drawArrays', 'bufferData']) { const o = P[f]; P[f] = function (...a) { const t = performance.now(), r = o.apply(this, a), d = performance.now() - t; const q = G[f] || (G[f] = [0, 0]); q[0]++; q[1] += d; gl += d; return r; }; }
  const D = MYTN.depo, R = D.h.renderer, pr = R.info.programs.length, N = document.getElementById('mytn-nac'); let posl = T0, bezi = 1; for (const [o, n] of [[D, 'postav'], [D, 'priprav'], [D, 'otvor'], [D, 'krok'], [D, 'kresli'], [D, 'vystav'], [D, 'obsah']]) { const f = o[n]; if (!f) continue; o[n] = function (...a) { const t = performance.now(), r = f.apply(this, a); if (performance.now() - t > 3) K.push(n + ' ' + Math.round(performance.now() - t)); return r; }; }
  const ch = new MessageChannel(); let naj = 0, txt = ''; const kto = () => { const t = performance.now(); naj = Math.max(naj, t - posl); if (t - posl > 100) L.push(Math.round(t - T0) + ': zaseknuté ' + Math.round(t - posl)); posl = t; const p = N.querySelector('p').textContent + ' ' + Math.round((+N.style.getPropertyValue('--p') || 0) * 100) + ' %'; if (p !== txt) { txt = p; L.push(Math.round(t - T0) + ': ' + p); } if (bezi) ch.port2.postMessage(0); }; ch.port1.onmessage = kto; kto();
  document.querySelector('[data-m=depo]').click(); const cakaj = (f) => new Promise((r) => { const k = () => (f() || performance.now() - T0 > 150000 ? r() : setTimeout(k, 20)); k(); }); await cakaj(() => D.otv && (N.hidden || N.classList.contains('von'))); bezi = 0; kto();
  return { spolu: Math.round(performance.now() - T0), najdlhsieZaseknutie: Math.round(naj), programov: [pr, R.info.programs.length], kroky: K, pasik: L, karta: Object.fromEntries(Object.entries(G).filter((q) => q[1][1] > 5).map(([k, q]) => [k, q[0] + '× ' + Math.round(q[1]) + ' ms'])) }; });
console.log(JSON.stringify(v, null, 1)); console.log(chyby.length ? 'CHYBY ' + [...new Set(chyby)].join('\n') : 'bez chýb'); if (process.env.OBR) { await g.waitForTimeout(3000); await g.screenshot({ path: process.env.OBR }); } await b.close(); srv.close();
