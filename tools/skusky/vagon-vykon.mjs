// Výkon vo vozni: počet kreslení, trojuholníkov a čas výpočtu na snímku pri pohľade z kabíny, z vozňa a na vlak zvonku; vypíše, čo sa vo vozni kreslí najviac.
// node tools/skusky/vagon-vykon.mjs [text súpravy]   (treba zostavenú hru, asi minúta). Milisekundy sú zo stroja bez karty, porovnávať len medzi sebou.
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), DO = '/tmp/vagon', mobil = false, CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} }; await mkdir(DO, { recursive: true });
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await (await b.newContext(mobil ? devices['Pixel 5 landscape'] : { viewport: { width: 1100, height: 640 } })).newPage(), chyby = []; g.setDefaultTimeout(60000); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x === undefined ? '' : JSON.stringify(x)); };
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo&&MYTN.S.ready', null, { timeout: 90000 });
const sup = await g.evaluate((postel) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=supr]'), o = [...a.options].find((q) => new RegExp(postel, 'i').test(q.textContent)) || a.options[1]; a.value = o.value; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); return o.textContent; }, process.argv[2] || 'osob|rých|expres');
for (let i = 0; i < 300 && !await g.evaluate('!!(MYTN.S.ready&&MYTN.S.run)'); i++) await g.waitForTimeout(300); await g.waitForTimeout(3000); console.log(mobil ? 'mobil' : 'počítač', sup);
const meraj = (n) => g.evaluate(async (n) => {
  const R = MYTN.renderer, V = MYTN.vlak, W = V.voz; for (let i = 0; i < 10; i++) { MYTN.step(0.02); MYTN.draw(); await new Promise((r) => setTimeout(r, 60)); }
  const vozM = new Set(); for (const w of W) w.G.traverse((o) => o.isMesh && vozM.add(o)); let c = 0, t = 0; const zoz = {};
  R.info.autoReset = false; R.info.reset(); MYTN.draw(); const vsetko = [R.info.render.calls, R.info.render.triangles];
  const kde = (o) => { const a = []; for (let q = o; q && q !== MYTN.scene && a.length < 4; q = q.parent) a.push(q.name || q.type); return a.join('<'); };
  const vid = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }; const hrub = {}; MYTN.scene.traverse((o) => { if (o.isMesh && vid(o)) { const T = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position ? o.geometry.attributes.position.count : 0) / 3 * (o.isInstancedMesh ? o.count : 1); if (vozM.has(o)) { c++; t += T; } else { const k = kde(o); const h = hrub[k] || (hrub[k] = [0, 0]); h[0]++; h[1] += Math.round(T); } } });
  let k0 = performance.now(); for (let i = 0; i < 60; i++) MYTN.step(0.016); const krok = (performance.now() - k0) / 60;
  R.info.autoReset = true; return { n, kresleni: vsetko[0], troj: vsetko[1], vozne: [c, Math.round(t)], krok: +krok.toFixed(2), ine: Object.entries(hrub).sort((a, b) => b[1][1] - a[1][1]).slice(0, 12) };
}, n);
{ const t = await g.evaluate(() => { const t = performance.now(); let n = 0; while (n++ < 900 && MYTN.vlak.voz.some((w, i) => i > 1 && w.lu && w.lu.geometry === w.hum)) MYTN.step(0.001); return [n, Math.round(performance.now() - t)]; }); console.log('jednoduchší ľudia hotoví: krokov, ms', t, JSON.stringify(await g.evaluate(() => MYTN.vlak.voz.map((w) => w.lu ? [(w.hum.index || w.hum.attributes.position).count / 3, w.lu.geometry.attributes.position.count / 3] : 0)))); }
for (const [n, f] of [['kabína', () => { MYTN.S.view = 0; }], ['vozeň', () => { MYTN.vlak.vstup(2); }], ['zvonku', () => { MYTN.S.view = 1; }]]) { await g.evaluate(f); const v = await meraj(n); const { ine, ...x } = v; console.log(JSON.stringify(x)); await g.screenshot({ path: `/tmp/vykon-${process.argv[4] || ''}${['kabína', 'vozeň', 'zvonku'].indexOf(n)}.png` }); if (n === 'vozeň') { console.log(ine.map((q) => q[0] + ' ' + q[1]).join('\n')); } }
if (process.argv[3] === 'profil') { // kde ide čas výpočtu vo vozni
  const P = await g.context().newCDPSession(g); await P.send('Profiler.enable'); await P.send('Profiler.setSamplingInterval', { interval: 500 }); await g.evaluate(() => { MYTN.S.view = 0; MYTN.vlak.vstup(2); MYTN.step(0.016); });
  for (const f of ['step', 'draw']) { await P.send('Profiler.start'); const ms = await g.evaluate((f) => { const t = performance.now(), n = f === 'step' ? 150 : 25; for (let i = 0; i < n; i++) f === 'step' ? MYTN.step(0.016) : MYTN.draw(); return (performance.now() - t) / n; }, f); const { profile: p } = await P.send('Profiler.stop'), M = new Map(p.nodes.map((n) => [n.id, n])), poc = new Map(), D = p.timeDeltas; p.samples.forEach((id, i) => poc.set(id, (poc.get(id) || 0) + D[i])); const self = {}, spolu = {}, cel = [...poc.values()].reduce((a, b) => a + b, 0);
    const chod = (n, st) => { const F = n.callFrame, k = F.functionName + ' ' + (F.lineNumber + 1), c = poc.get(n.id) || 0; let t = c; self[k] = (self[k] || 0) + c; const nv = !st.has(k); if (nv) st.add(k); for (const q of n.children || []) t += chod(M.get(q), st); if (nv) { st.delete(k); spolu[k] = (spolu[k] || 0) + t; } return t; }; chod(p.nodes[0], new Set());
    const vyp = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ${Math.round(v / cel * 100)}%`).join(', '); console.log(`${f} ${ms.toFixed(2)} ms\n  samé: ${vyp(self, 18)}\n  spolu: ${vyp(spolu, 45)}`); } }
console.log(chyby.slice(0, 2)); await b.close(); srv.close();
