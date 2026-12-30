// Nechýba niekde stena, nápis alebo časť kabíny? Tie isté zábery zo zadaných staníc v jednej verzii hry; dve verzie sa potom porovnajú očami.
// HRA=/priečinok/hry node tools/skusky/porovnaj-obraz.mjs /tmp/obr "Ružomberok,Žilina"
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(process.env.HRA || path.join(import.meta.dirname, '../..')), [, , KAM = '/tmp/obr', ST = 'Ružomberok'] = process.argv; await mkdir(KAM, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
for (const s of ST.split(',')) {
  const g = await b.newPage({ viewport: { width: 640, height: 360 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300))); g.setDefaultTimeout(120000); await g.addInitScript(() => { localStorage.setItem('mytn_detaily', '"full"'); let s = 7; Math.random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; });
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready');
  await g.evaluate(async (s) => { const M = MYTN; window.requestAnimationFrame = () => 0; M.choose(M.net.stations.findIndex((q) => q.name === s)); await new Promise((r) => setTimeout(r, 4000)); document.querySelector('[data-m=go]').click(); for (let i = 0; i < 100 && !M.S.run; i++) await new Promise((r) => setTimeout(r, 200)); if (M.S.start) M.start.zrus(); M.start.preskoc(); const h = document.querySelector('.mt-help'); if (h && !h.hidden) M.act.help(); M.setHour(12); for (let i = 0; i < 150; i++) { M.step(0.1); if (i % 10 === 0) await new Promise((r) => setTimeout(r, 20)); } document.querySelectorAll('#mytn-app > *').forEach((e) => { if (!e.contains(M.renderer.domElement) && e !== M.renderer.domElement) e.style.visibility = 'hidden'; }); }, s);
  for (const [n, v, d, op, oy] of [['kabina', 0], ['a', 1, 30, 0.12, 0.7], ['b', 1, 45, 0.2, 2.3], ['c', 1, 45, 0.2, -1.2], ['d', 1, 130, 0.45, 0.6]]) { await g.evaluate(async ([v, d, op, oy]) => { const M = MYTN; M.S.view = v; M.look.yaw = M.look.pitch = 0; if (v) { M.look.dist = d; M.look.op = op; M.look.oy = oy; } for (let i = 0, k = 0; i < 150 && k < 4; i++) { M.step(0.02); M.draw(); k = M.renderer.poslCaka ? 0 : k + 1; await new Promise((r) => setTimeout(r, 100)); } /* materiály sa pripravujú postupne, dovtedy je obraz čierny */ }, [v, d, op, oy]); await g.screenshot({ path: `${KAM}/${s}-${n}.png` }); }
  await g.close();
}
console.log('chyby', chyby.slice(0, 3)); await b.close(); srv.close();
