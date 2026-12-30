// Cestujúci motorových jednotiek: zblízka podrobní, ďalej jednoduchší. Vypíše aj počet trojuholníkov.
// node tools/skusky/jednotka-ludia.mjs 660,812   (treba zostavenú hru; jednotka asi 20 sekúnd, viac jednotiek púšťať naraz v samostatných príkazoch)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), ids = (process.argv[2] || '660,812,840,671').split(',');
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let zle = 0;
for (const id of ids) {
  const g = await b.newPage({ viewport: { width: 900, height: 520 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e).slice(0, 300)));
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo&&MYTN.S.ready', null, { timeout: 90000 });
  await g.evaluate((id) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); }, id);
  for (let i = 0; i < 300 && !await g.evaluate('!!(MYTN.S.ready&&MYTN.S.run)'); i++) await g.waitForTimeout(300); await g.waitForTimeout(500);
  const v = await g.evaluate(async () => {
    const M = MYTN, R = M.renderer, out = {}, cd = () => new Promise((r) => setTimeout(r, 50)), T = M.stierace.T, st = () => { const Z = []; M.scene.traverse((o) => { if (o.isLOD && o.a && o.b) { let v = true; for (let q = o.parent; q; q = q.parent) if (!q.visible) v = false; const w = o.getWorldPosition(new T.Vector3()); if (w.distanceTo(M.loco.body.position) < 170) Z.push([v ? 1 : 0, o.a.visible ? 'podr' : o.b.visible ? 'jedn' : 'nič', Math.round(o.a.geometry.attributes.position.count / 3), Math.round(o.b.geometry.attributes.position ? o.b.geometry.attributes.position.count / 3 : 0)]); } }); return Z; };
    M.act.help && (document.querySelector('.mt-help').hidden = true); M.start.preskoc(); const kr = async (n) => { for (let i = 0; i < n; i++) { M.step(0.02); if (i % 3 === 0) { M.draw(); await cd(); } } R.info.autoReset = false; R.info.reset(); M.draw(); R.info.autoReset = true; return R.info.render.triangles; };
    out.kabTroj = await kr(24); out.kabina = st(); /* medzi cestujúcimi: vozeň s hráčom má podrobných */ M.act.vlak(); await kr(30); const Z = []; M.depo.h.cab().scene.updateMatrixWorld(true); M.depo.h.cab().scene.traverse((o) => { if (o.isLOD && o.a && o.b) { let v = true; for (let q = o; q; q = q.parent) if (!q.visible) v = false; Z.push([v ? 1 : 0, Math.round(Math.abs(o.getWorldPosition(new T.Vector3()).z)), o.a.visible ? 'podr' : 'jedn', M.vagon.M === o.a ? 1 : 0]); } }); out.vnutri = Z; const mam = !!(M.vagon.M && M.vagon.M.visible); out.zivi = mam; M.S.view = 1; out.vonTroj = await kr(24); for (let i = 0; i < 400; i++) M.step(0.001); await kr(6); out.vonku = st();
    /* z diaľky: vlastná kamera 60 m od vlaku */ const c = new T.PerspectiveCamera(50, 1.7, 0.1, 900), p = M.loco.body.position; c.position.set(p.x + 60, p.y + 8, p.z + 60); c.lookAt(p.x, p.y, p.z); c.updateMatrixWorld(); for (let i = 0; i < 3; i++) { R.render(M.scene, c); for (let k = 0; k < 400; k++) M.step(0.001); } R.info.reset(); R.render(M.scene, c); out.daleko = st(); return out;
  });
  const chod = [v.zivi && v.vnutri.every((q) => q[1] || q[2] === 'podr'), v.kabina.every((q) => !q[0]), v.vonku.some((q) => q[1] === 'podr'), v.daleko.every((q) => q[1] === 'jedn')]; if (chod.includes(false) || !v.daleko.length || chyby.length) zle++; console.log(id, 'troj', v.kabTroj, v.vonTroj, JSON.stringify(v.vnutri), JSON.stringify(v.vonku), chod.join(), chyby.slice(0, 2)); await g.close();
}
await b.close(); srv.close(); console.log(zle ? 'CHYBA' : 'bez chýb'); process.exitCode = zle ? 1 : 0;
