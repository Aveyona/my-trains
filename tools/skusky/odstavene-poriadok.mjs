// Odstavené súpravy a vlaky z poriadku: pri stanici sa zrýchlene pustí premávka a meria sa, či vlak z poriadku vojde do odstavenej súpravy.
// HRA=/tmp/nova node tools/skusky/odstavene-poriadok.mjs [MIN=60] "Haniska pri Košiciach" "Bratislava-Rača" …   (HOD=začiatok, treba zostavenú hru)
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
for (const st of process.argv.slice(2)) {
  const j = await g.evaluate(async (st) => { const M = MYTN, i = M.net.stations.findIndex((s) => s.name === st); if (i < 0) return 0; await M.goTo(i, true); Object.assign(M.S, { run: true, havaria: null, v: 0, brake: 8 }); return 1; }, st); if (!j) { console.log('ZLE  stanica sa nenašla', st); zle++; continue; }
  await g.evaluate(() => { window.VID = new Set(); window.ZR = {}; window.ODS = new Set(); });
  for (let m = 0; m < MIN; m++) await g.evaluate(async () => {
    for (let k = 0; k < 60; k++) {
      CL.d += 1000; CL.t += 1000; MYTN.S.v = 0; MYTN.S.havaria = null; MYTN.step(1); if (k % 10 === 0) await new Promise((r) => setTimeout(r, 5));
      const mi = (V, L) => { const o = new Map(); for (let D = 0; D <= L; D += 6) { const p = V.at(D); if (!o.has(p.e)) o.set(p.e, []); o.get(p.e).push(p.s); } return o; };
      const O = [...MYTN.spr.M.values()].filter((o) => String(o.id)[0] === 'p').map((o) => (ODS.add(o.id), { id: o.id, m: o.m0 || (o.m0 = mi(o, o.voz.reduce((a, v) => Math.max(a, v.D + v.z.len / 2 || 0), 0))) }));
      for (const [id, q] of MYTN.ai.V) { if (!q.V || !q.V.P.length || !q.V.H) continue; VID.add(id); const m = mi(q.V, q.V.L); for (const o of O) for (const [e, S] of m) { const Q = o.m.get(e); if (Q && S.some((s) => Q.some((z) => Math.abs(s - z) < 5))) ZR[id + ' do ' + o.id] = (ZR[id + ' do ' + o.id] || 0) + 1; } }
    }
  });
  const r = await g.evaluate(() => ({ vlakov: VID.size, odstavenych: ODS.size, zrazky: ZR })), n = Object.keys(r.zrazky).length; if (n || !r.vlakov) zle++; console.log(n || !r.vlakov ? 'ZLE ' : 'ok  ', st, JSON.stringify(r).slice(0, 600));
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
