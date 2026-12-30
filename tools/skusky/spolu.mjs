// Vyzerá hra rovnako, keď sa rovnaké veci kreslia naraz (src/spolu.js)? Tú istú snímku nakreslí raz spolu a raz po jednom a porovná body obrazu.
// node tools/skusky/spolu.mjs <trains.js> "Žilina" [hodina] [priečinok na obrázky]   POHLADY=zboku,zvysky vyberie zábery, SKUS a SKUS_PO = vlastný výraz v stránke pred a po, KOREN = priečinok so staršou verziou hry (len obrázky)
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.env.KOREN || path.join(import.meta.dirname, '../..')), [, , JS, ST = 'Žilina', HOD = '12', KAM = '/tmp/spolu'] = process.argv;
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = u === '/assets/trains.js' ? path.resolve(JS) : path.join(R, u); if (u !== '/assets/trains.js' && !f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 960, height: 540 } }), chyby = []; g.setDefaultTimeout(240000); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.addInitScript(() => { localStorage.setItem('mytn_detaily', '"full"'); localStorage.setItem('mytn_ostrost', '"plna"'); let s = 7; Math.random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; });
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready'); await mkdir(KAM, { recursive: true });
await g.evaluate(async ([ST, HOD]) => {
  const M = MYTN, spi = (t) => new Promise((r) => setTimeout(r, t)); window.requestAnimationFrame = () => 0; M.choose(M.net.stations.findIndex((s) => s.name.startsWith(ST))); await spi(2500);
  for (const t0 = performance.now(); performance.now() - t0 < 70000;) { M.land.fast = true; M.step(0.05); await spi(10); if (!M.land.miss && performance.now() - t0 > 8000) break; } M.go(); while (!M.S.run) await spi(50); M.setHour(+HOD); M.S.light = 1;
}, [ST, HOD]);
if (process.env.SKUS) console.log(JSON.stringify(await g.evaluate(process.env.SKUS), null, 1)); // vlastný výraz v stránke
let zle = 0;
for (const [n, view, oy, op, dist] of [['kabina', 0], ['zboku', 1, Math.PI / 2, 0.12, 46], ['zozadu', 1, 0.45, 0.16, 34], ['zvysky', 1, 2.4, 0.5, 90]].filter((q) => !process.env.POHLADY || process.env.POHLADY.includes(q[0]))) {
  const v = await g.evaluate(async ([view, oy, op, dist]) => {
    const M = MYTN, spi = (t) => new Promise((r) => setTimeout(r, t)), P = M.land.spaj.spolu; M.S.view = view; if (oy) Object.assign(M.look, { oy, op, dist }); for (let i = 0; i < 45; i++) { M.S.v = 0; M.step(0.02); M.draw(); await spi(5); }
    const cv = M.renderer.domElement, I = M.renderer.info, snim = () => { I.autoReset = false; I.reset(); M.draw(); const n = I.render.calls, c = new OffscreenCanvas(cv.width, cv.height), x = c.getContext('2d'); x.drawImage(cv, 0, 0); return [n, x.getImageData(0, 0, c.width, c.height).data]; };
    const [n1, A] = snim(), url = cv.toDataURL('image/png'); if (!P) return { n1, url }; const [, A2] = snim(); P.vyp = true; const [n2, B] = snim(); P.vyp = false; const por = (A, B) => { let n = 0, m = 0; for (let i = 0; i < A.length; i += 4) { const d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])); if (d > 8) n++; m = Math.max(m, d); } return [n, m]; };
    return { n1, n2, url, rozdiel: por(A, B), sum: por(A, A2) };
  }, [view, oy, op, dist]);
  await writeFile(path.join(KAM, n + '.png'), Buffer.from(v.url.split(',')[1], 'base64')); console.log(n, v.n2 === undefined ? `kreslení ${v.n1}` : `kreslení po jednom ${v.n2}, spolu ${v.n1}; iných bodov ${v.rozdiel} (dve rovnaké kreslenia ${v.sum})`); if (v.rozdiel && v.rozdiel[0] > v.sum[0] * 2 + 100) zle++;
}
if (process.env.SKUS_PO) console.log(JSON.stringify(await g.evaluate(process.env.SKUS_PO)));
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : zle ? 'OBRAZ SA LÍŠI' : 'bez chýb'); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
