// Najdlhší krok pri stavbe čaty na trati, rozostavaného domu, cvičenia hasičov a expedície skladu. Meria sa bez profilu, prvé kolo je zahriatie.
// node tools/skusky/stavby-zasek.mjs <trains.js> ["Žilina"]   (node tools/zostav.mjs --citatelne /tmp/citatelne)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { DRUHY } from '../../src/cata-druhy.js';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), JS = path.resolve(process.argv[2] || 'assets/trains.js'), ST = process.argv[3] || 'Žilina', T = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG={version:"t",test:1,track:"/assets/siet/",trackVer:"",okolia:{},supravy:null,modely:{}}</script><script src=/assets/trains.js></script>'); }
  const f = u === '/assets/trains.js' ? JS : path.join(R, u); if (f !== JS && !f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 400, height: 240 } }); g.on('pageerror', (e) => console.log('CHYBA', String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 120000, polling: 300 });
await g.evaluate((st) => { const M = MYTN, i = M.net.stations.findIndex((q) => q.name.startsWith(st)); Object.assign(M.pocasie.volba, { rok: 'leto', typ: 'jasno' }); M.pocasie.a = null; M.S.ready = false; M.sel.st = i; M.goTo(i, true); }, ST); await g.waitForFunction('MYTN.S.ready', null, { timeout: 120000, polling: 200 }); await g.evaluate(() => MYTN.go()); await g.waitForFunction('MYTN.S.run', null, { timeout: 60000 });
const V = await g.evaluate(async (vys) => {
  const M = MYTN, cak = () => new Promise((r) => setTimeout(r, 8)), O = {}, plna = (C) => C.every((q) => q.c.g.children.length > 5); window.requestAnimationFrame = () => 0; M.setHour(10); for (let i = 0; i < 60; i++) { M.S.v = 0; M.step(0.05); await cak(); }
  const beh = async (meno, zac, krok, hot) => { const L = []; for (let k = 0; k < 6; k++) { let mx = 0, n = 0, su = 0; const t = (f) => { const a = performance.now(); f(); const d = performance.now() - a; mx = Math.max(mx, d); su += d; }; t(zac); do { await cak(); t(krok); n++; } while (!hot() && n < 80); L.push([+mx.toFixed(1), +su.toFixed(1), hot() ? n : 'NEHOTOVÉ']); } O[meno] = L.map((x) => x.join('/')).join('  '); };
  const C = M.cataT; C.kolko = () => 1500; C.h.radio = () => 0; C.h.land = null; let q = null; for (let e = 0; e < M.net.edges.length && !q; e++) { const E = M.net.edges[e]; if (E && E.len > 200) q = C.miesto(undefined, e, 0, Math.min(700, E.len), e); } C.h.S = { v: 5, run: 1 };
  if (q) for (const [k, v] of [['podval', 30], [vys, 30]]) await beh('čata ' + k, () => { C.zrus(); C.zacni({ ...q, k, V: v }); C.m.d = 1500; }, () => C.krok(0.016), () => plna(C.m.C)); else O.cata = 'niet miesta';
  for (const [n, S] of [['stavba', M.stavba], ['cvicenie', M.cvicenie], ['exped', M.exped]]) { if (!S) { O[n] = 'nedostupné'; continue; } S.vzdy = 1; S.cast = 1; const c = M.center, m = { id: 5, x: c.x + 120, z: c.z + 60, a: 0.4, dl: 16.6, vr: true, vy: 6, D: 135 }; S.hladaj = () => { S.A = [m]; S.tH = 0; }; await beh(n, () => { S.zrus(); S.bol = 1; S.tH = 0; }, () => S.krok(0.016, c), () => !!S.m && !S.St && (!S.m.lud || (S.m.lud.C.length > 0 && plna(S.m.lud.C)))); S.zrus(); }
  return O;
}, Object.keys(DRUHY)[1]);
console.log('najdlhší krok / spolu ms / počet krokov'); for (const k in V) console.log(k.padEnd(16), V[k]); srv.close(); await b.close();
