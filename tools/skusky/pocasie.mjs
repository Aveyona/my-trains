// Počasie, západ slnka a burina pri koľajach na obrázkoch: hra stojí v stanici, vypíše chyby, mokro, dážď, noc a počty burín.
// node tools/skusky/pocasie.mjs dazd|slnko|burina "Stanica" /tmp/obr   (treba zostavenú hru a balík playwright; CHROME = cesta k prehliadaču). Asi minúta na jeden druh.
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [druh = 'dazd', stanica = 'Liptovský Mikuláš', kam = '/tmp/pocasie'] = process.argv.slice(2); await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 960, height: 540 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.addInitScript(() => { localStorage.setItem('mytn_detaily', '"full"'); localStorage.setItem('mytn_noc', '1'); localStorage.setItem('mytn_pocasie', JSON.stringify({ rok: 'leto', typ: 'jasno' })); });
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 300 });
await g.evaluate(async (n) => {
  window.requestAnimationFrame = () => 0; const M = MYTN, i = M.net.stations.findIndex((s) => s.name === n); if (i < 0) throw Error('stanica ' + n); M.sel.st = i; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 1500)); M.nac.zavri(); await M.goTo(i, true); M.nac.zavri(); M.S.view = 1;
  window.fot = async (cam) => { let s = M.land.kostoly.G; while (s.parent) s = s.parent; for (let k = 0; k < 40; k++) { M.S.v = 0; M.step(0.05); if (cam) M.renderer.render(s, cam); else M.draw(); await new Promise((r) => setTimeout(r, 40)); if (k > 14 && !M.renderer.poslCaka) break; } if (cam) M.renderer.render(s, cam); else M.draw(); return M.renderer.domElement.toDataURL('image/jpeg', 0.88); };
  window.pohlad = (x, y, z, cx, cy, cz) => { const C = M.cam.clone(); C.fov = 55; C.near = 0.1; C.far = 20000; C.updateProjectionMatrix(); C.position.set(x, y, z); C.up.set(0, 1, 0); C.lookAt(cx, cy, cz); C.updateMatrixWorld(); return C; };
}, stanica);
const uloz = async (n, d) => { if (d) await writeFile(`${kam}/${n}.jpg`, Buffer.from(d.split(',')[1], 'base64')); };
const poc = (rok, typ, h) => g.evaluate(([rok, typ, h]) => { const M = MYTN, P = M.pocasie; P.volba = { rok, typ }; P.a = null; M.setHour(h); for (let i = 0; i < 4; i++) { M.S.v = 0; M.step(0.05); } return { slovo: P.slovo(), mokro: +P.mokro.toFixed(2), dazd: P.a.dazd }; }, [rok, typ, h]);
if (druh === 'dazd') for (const [n, typ, h] of [['sucho', 'jasno', 12], ['dazd', 'dazd', 12], ['dazd-noc', 'dazd', 22.5]]) {
  console.log(n, JSON.stringify(await poc('leto', typ, h))); await uloz(n + '-vlak', await g.evaluate(() => fot()));
  await uloz(n + '-cesta', await g.evaluate(async () => { const M = MYTN, c = M.cam.position; if (!window.auto) { for (let i = 0; i < 80 && !M.cars.cars.some((q) => q.x !== undefined && !q.dead); i++) { M.S.v = 0; M.step(0.25); await new Promise((r) => setTimeout(r, 10)); } const A = M.cars.cars.filter((q) => q.x !== undefined && !q.dead).sort((p, q) => Math.hypot(p.x - c.x, p.z - c.z) - Math.hypot(q.x - c.x, q.z - c.z))[0]; if (!A) return ''; window.auto = { x: A.x, y: A.y || c.y - 3, z: A.z, a: A.a }; } const A = window.auto, s = Math.sin(A.a), k = Math.cos(A.a); return fot(pohlad(A.x - s * 9 + k * 2, A.y + 2.2, A.z - k * 9 - s * 2, A.x + s * 14, A.y, A.z + k * 14)); }));
}
if (druh === 'slnko') for (const [n, h] of (process.env.HOD || '5,20.3,21').split(',').map((h) => ['slnko-' + h, +h])) {
  const p = await poc('leto', 'jasno', h); const q = await g.evaluate(async () => { const M = MYTN, c = M.cam.position, s = M.sky.sun && (M.sky.sun.position || M.sky.sun), t = M.sky.sunDir || M.sky.dir || s; const v = t && t.x !== undefined ? t : { x: -1, y: 0, z: 0 }, l = Math.hypot(v.x, v.z) || 1; return { smer: [v.x, v.y, v.z].map((x) => +x.toFixed(2)), noc: +(M.sky.night || 0).toFixed(2), d: await fot(pohlad(c.x, c.y + 6, c.z, c.x + v.x / l * 50, c.y + 12, c.z + v.z / l * 50)) }; });
  await uloz(n, q.d); console.log(n, h, JSON.stringify(p), JSON.stringify(q.smer), 'noc', q.noc);
}
if (druh === 'burina') {
  await poc('leto', 'jasno', 11); console.log(JSON.stringify(await g.evaluate(async () => { const M = MYTN, P = M.drobne.pas; for (let i = 0; i < 260; i++) { M.S.run = true; M.S.emerg = false; M.S.brake = 0; M.S.v = 25; M.step(0.1); if (i % 4 === 0) await new Promise((r) => setTimeout(r, 8)); } for (let i = 0; i < 40; i++) { M.S.v = 0; M.step(0.05); await new Promise((r) => setTimeout(r, 15)); } return { druhy: (P.S || []).map((o) => o.geometry.instanceCount), useky: P.M.size }; })));
  await uloz('burina-vlak', await g.evaluate(() => fot()));
  for (const d of [0, 1, 2]) await uloz('burina-' + d, await g.evaluate(async (d) => { const M = MYTN, P = M.drobne.pas, c = M.cam.position; let B = null; for (const q of P.M.values()) if (q.D) for (let i = 0; i < q.D[d].length; i += 8) { const L = q.D[d], e = Math.hypot(L[i] - c.x, L[i + 2] - c.z); if (e > 14 && (!B || e < B[0])) B = [e, L[i], L[i + 1], L[i + 2], L[i + 3]]; } if (!B) return ''; const a = B[4] + 0.75; return fot(pohlad(B[1] - Math.sin(a) * 6, B[2] + 2.4, B[3] - Math.cos(a) * 6, B[1], B[2], B[3])); }, d));
}
console.log(chyby.length ? 'CHYBY ' + JSON.stringify(chyby) : 'bez chýb'); await b.close(); srv.close();
