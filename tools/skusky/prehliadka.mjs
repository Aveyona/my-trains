// Prehliadka obrazu: v každej stanici odfotí kabínu, pohľad zvonka, okolie z 30 m a z výšky, cez deň aj v noci, a krátko prejde trať. Vypíše chyby stránky.
// node tools/skusky/prehliadka.mjs /tmp/obr full|ultra|low "Stanica" ["Stanica" …]   CASY=den alebo noc vyberie čas. (treba zostavenú hru a balík playwright; CHROME = cesta k prehliadaču). Asi 1,5 minúty na stanicu.
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [kam = '/tmp/prehliadka', stupen = 'full', ...stanice] = process.argv.slice(2); await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let zle = 0;
for (const stanica of stanice.length ? stanice : ['Kraľovany']) {
  const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500))); g.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) chyby.push('konzola: ' + m.text().slice(0, 300)); });
  await g.addInitScript((s) => { localStorage.setItem('mytn_detaily', JSON.stringify(s)); localStorage.setItem('mytn_noc', '1'); localStorage.setItem('mytn_pocasie', JSON.stringify({ rok: 'leto', typ: 'jasno' })); }, stupen);
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 120000, polling: 300 });
  await g.evaluate(async (n) => {
    window.requestAnimationFrame = () => 0; const M = MYTN, i = M.net.stations.findIndex((s) => s.name === n); if (i < 0) throw Error('stanica ' + n); M.sel.st = i; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 1500)); M.nac.zavri(); await M.goTo(i, true); M.nac.zavri();
    window.fot = async (cam) => { let s = M.land.kostoly.G; while (s.parent) s = s.parent; for (let k = 0; k < 60; k++) { M.S.v = 0; M.step(0.05); if (cam) M.renderer.render(s, cam); else M.draw(); await new Promise((r) => setTimeout(r, 40)); if (k > 20 && !M.renderer.poslCaka) break; } if (cam) M.renderer.render(s, cam); else M.draw(); return M.renderer.domElement.toDataURL('image/jpeg', 0.9); };
    window.pohlad = (x, y, z, cx, cy, cz) => { const C = M.cam.clone(); C.fov = 55; C.near = 0.3; C.far = 20000; C.updateProjectionMatrix(); C.position.set(x, y, z); C.up.set(0, 1, 0); C.lookAt(cx, cy, cz); C.updateMatrixWorld(); return C; };
  }, stanica);
  const m = stanica.replace(/[^\p{L}\d]+/gu, '-').toLowerCase() + '-' + stupen, uloz = async (n, d) => { if (d) await writeFile(`${kam}/${m}-${n}.jpg`, Buffer.from(d.split(',')[1], 'base64')); };
  for (const [cas, h] of [['den', 14], ['noc', 22.5]].filter((q) => !process.env.CASY || process.env.CASY.split(',').includes(q[0]))) {
    await g.evaluate((h) => { MYTN.setHour(h); }, h);
    await g.evaluate(() => { MYTN.S.view = 0; }); await uloz(cas + '-kabina', await g.evaluate(() => fot()));
    await g.evaluate(() => { MYTN.S.view = 1; }); await uloz(cas + '-zvonku', await g.evaluate(() => fot()));
    for (const [n, dx, dy, dz] of [['okolie', 60, 30, 60], ['vyska', 250, 320, 250]]) await uloz(cas + '-' + n, await g.evaluate(([dx, dy, dz]) => { const c = MYTN.cam.position; return fot(pohlad(c.x + dx, c.y + dy, c.z + dz, c.x, c.y - 2, c.z)); }, [dx, dy, dz]));
  }
  const jazda = await g.evaluate(async () => { const M = MYTN; M.setHour(14); M.S.view = 0; const t0 = performance.now(); let naj = 0; for (let i = 0; i < 500; i++) { M.S.run = true; M.S.emerg = false; M.S.brake = 0; M.S.v = 28; const t = performance.now(); M.step(0.1); naj = Math.max(naj, performance.now() - t); if (i % 50 === 0) { M.draw(); await new Promise((r) => setTimeout(r, 5)); } } return { ms: Math.round(performance.now() - t0), najdlhsiKrok: Math.round(naj), kreslenia: M.renderer.info.render.calls, troj: M.renderer.info.render.triangles }; });
  await uloz('po-jazde', await g.evaluate(() => fot()));
  console.log(stanica, stupen, JSON.stringify(jazda), chyby.length ? 'CHYBY ' + JSON.stringify([...new Set(chyby)]) : 'bez chýb'); zle += chyby.length; await g.close();
}
await b.close(); srv.close(); process.exit(zle ? 1 : 0);
