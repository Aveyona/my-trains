// Ako často stojí alebo ide vlak z poriadku po koľajach, ktorými má viesť misia (napr. Posledná para, cúvanie cez Prievidzu).
// HRA=/tmp/nova HODS=6,12,18 [STAN=Prievidza] [KOL=9572,9575] node tools/skusky/trasa-vlaky.mjs   (asi 1 minúta na hodinu poriadku)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(process.env.HRA || path.resolve(import.meta.dirname, '../..')), MIN = +(process.env.MIN || 60), HOD = process.env.HOD || '07';
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', odstavene: '/assets/odstavene.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 9, xp: 6000, peniaze: 100, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  if (u.startsWith('/api/')) { o.setHeader('Content-Type', 'application/json'); return o.end(JSON.stringify({ od: 1, vez: [], hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [] })); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const d = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.wasm': 'application/wasm' }[path.extname(f)] || 'application/octet-stream'); o.end(d); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 640, height: 360 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate', null, { timeout: 180000 });
await g.evaluate((H) => { window.CL = { d: Date.parse(`2026-12-30T${H}:00:00+01:00`), t: performance.now() }; Date.now = () => CL.d; performance.now = () => CL.t; window.requestAnimationFrame = () => 0; MYTN.stop = true; }, HOD);
let zle = 0;
await g.evaluate(async (N) => { const M = MYTN, i = M.net.stations.findIndex((s) => s.name === N); await M.goTo(i, true); Object.assign(M.S, { run: true, havaria: null, v: 0, brake: 8 }); }, process.env.STAN || 'Prievidza');
const C = (process.env.KOL || '9572,9575,9584,9589,9586,9583,9573,9574').split(',').map(Number);
for (const H of (process.env.HODS || '6,8,10,12,14,16,18,20,23,2').split(',')) {
  const r = await g.evaluate(async ([H, C]) => { const Z = { n: 0, obs: 0, ids: {}, ed: {} }; CL.d = Date.parse('2026-12-31T00:00:00+01:00') + H * 3600000; for (let k = 0; k < 8; k++) { CL.d += 1000; CL.t += 1000; MYTN.S.v = 0; MYTN.step(1); await new Promise((r) => setTimeout(r, 50)); } for (let k = 0; k < 360; k++) { CL.d += 10000; CL.t += 1000; MYTN.S.v = 0; MYTN.S.havaria = null; MYTN.step(0.2); if (k % 5 === 0) await new Promise((r) => setTimeout(r, 2)); Z.n++; let o = 0; for (const [id, q] of MYTN.ai.V) if (q.V && q.V.P.length) { const e = q.V.P.map((p) => p.e).find((e) => C.includes(e)); if (e) { o = 1; Z.ids[id] = (Z.ids[id] || 0) + 1; Z.ed[e] = (Z.ed[e] || 0) + 1; } } Z.obs += o; } return Z; }, [+H, C]);
  console.log(H + ' h', Math.round(r.obs / r.n * 100) + ' % času vlak na trase cúvania', JSON.stringify([r.ids, r.ed]));
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
