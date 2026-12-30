// Nezmiznú blízke plochy? Ten istý záber nakreslí so vzdialenosťou začiatku kreslenia z hry a s 0,5 m ako v 0.617.0, porovná obrázky a najhoršie zábery uloží.
// node tools/skusky/blizke-plochy.mjs /tmp/obr "Ružomberok" [rušeň]   HRA = priečinok zostavenej hry
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.env.HRA || path.join(import.meta.dirname, '../..')), [, , KAM = '/tmp/blizke', ST = 'Ružomberok'] = process.argv; await mkdir(KAM, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 640, height: 360 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300))); g.setDefaultTimeout(150000);
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready');
console.log(await g.evaluate(async (ST) => {
  const M = MYTN; window.requestAnimationFrame = () => 0; M.choose(M.net.stations.findIndex((s) => s.name === ST)); await new Promise((r) => setTimeout(r, 4000)); document.querySelector('[data-m=go]').click(); for (let i = 0; i < 100 && !M.S.run; i++) await new Promise((r) => setTimeout(r, 200)); if (M.S.start) M.start.zrus(); M.start.preskoc(); const h = document.querySelector('.mt-help'); if (h && !h.hidden) M.act.help();
  for (let i = 0; i < 150; i++) { M.step(0.1); if (i % 10 === 0) await new Promise((r) => setTimeout(r, 20)); }
  let nat = M.cam.near; window.F = 0; Object.defineProperty(M.cam, 'near', { get: () => window.F || nat, set: (v) => { nat = v; }, configurable: true }); window.nat = () => nat;
  const c = M.renderer.domElement, k = document.createElement('canvas'); k.width = 320; k.height = 180; const x = k.getContext('2d', { willReadFrequently: true });
  window.obr = (f, url) => { window.F = f; M.draw(); M.cam.updateProjectionMatrix(); M.draw(); x.drawImage(c, 0, 0, 320, 180); return url ? k.toDataURL('image/png') : x.getImageData(0, 0, 320, 180).data; };
  window.rozdiel = () => { const a = window.obr(0).slice(), b = window.obr(0.5).slice(), d = window.obr(0).slice(); let n = 0, s = 0; for (let i = 0; i < a.length; i += 4) { const r = (p, q) => Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 60; if (r(a, d)) s++; else if (r(a, b)) n++; } return [n / 576, s / 576, nat]; };
  return [M.S.run, M.S.view, M.spec().id, 'cam ' + M.cam.near];
}, ST));
const V = []; const meraj = async (n, f, a) => { const r = await g.evaluate(([f, a]) => { (0, eval)('(' + f + ')')(a); return window.rozdiel(); }, [String(f), a]); V.push([r[0], n, r]); if (r[0] > 1.5) for (const [p, q] of [['hra', 0], ['blizko', 0.5]]) { const u = await g.evaluate((q) => window.obr(q, 1), q); await writeFile(`${KAM}/${n}-${p}.png`, Buffer.from(u.split(',')[1], 'base64')); } };
const T = Date.now(), cas = () => Date.now() - T < +(process.env.LIMIT || 70) * 1000;
if (process.env.CO !== 'bok') for (const [y, p] of [[0, 0], [0.9, 0], [-0.9, 0], [1.5, -0.2], [-1.5, -0.2], [0, -0.5]]) if (cas()) await meraj(`kabina-${y}-${p}`, ([y, p]) => { const M = MYTN; M.S.view = 0; M.look.yaw = y; M.look.pitch = p; M.step(0.02); }, [y, p]);
if (process.env.CO !== 'bok') for (const d of [11, 24]) for (const op of [0.05, 0.35]) for (let i = 0; i < 8; i++) if (cas()) await meraj(`vonku-${d}-${op}-${i}`, ([d, op, i]) => { const M = MYTN; M.S.view = 1; M.look.dist = d; M.look.op = op; M.look.oy = i * Math.PI / 4; M.step(0.02); }, [d, op, i]);
for (let i = 0; i < 10; i++) if (cas()) await meraj(`z-boku-${i}`, () => { const M = MYTN; M.S.view = 2; for (let i = 0; i < 20; i++) { M.S.v = 8; M.step(0.05); } }, i);
V.sort((a, b) => b[0] - a[0]); console.log('záberov', V.length, '| začiatok kreslenia', [...new Set(V.map((q) => q[2][2]))].join(', ')); for (const q of V.slice(0, 12)) console.log(q[1].padEnd(22), 'chýba', q[0].toFixed(2), '% obrazu, náhodná zmena', q[2][1].toFixed(2), '%, od', q[2][2], 'm'); console.log('chyby', chyby.slice(0, 3)); await b.close(); srv.close();
