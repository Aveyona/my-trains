// Obrázky rušňa v depe zvonku aj z kabíny; so slovom „stierace“ najprv odmeria roviny stieračov (to isté čo tools/stierace.py) a zapíše data/stierace.json.
// node tools/skusky/rusen.mjs 730 /tmp/obr "e:9,3.4,-9,0,2,-1;k:0.6,3.2,0.5,0,-0.2" [stierace]
//   e: kamera x,y,z a bod, na ktorý sa pozerá (vlastné súradnice rušňa); k: postoj v kabíne x,y,z, otočenie, sklon. Treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču.
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id, kam, pohlady = '', st] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
if (st) {
  const py = await readFile(path.join(R, 'tools/stierace.py'), 'utf8'), kod = py.match(/MERAJ = """([\s\S]*?)"""/)[1], P = path.join(R, 'data/stierace.json'), D = JSON.parse(await readFile(P, 'utf8')), r = await g.evaluate(`(${kod})(${JSON.stringify(id)})`);
  console.log('stierace', JSON.stringify(r)); if (r && r[0].r[0]) { D[id] = r[0]; await writeFile(P, '{\n' + Object.keys(D).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(D[k])}`).join(',\n') + '\n}\n'); }
}
if (pohlady) {
  await g.evaluate("()=>document.querySelector('[data-m=depo]').click()"); await g.waitForFunction('MYTN.depo.otv', null, { timeout: 60000 });
  await g.evaluate((id) => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; d.vystav({ r: 1, id }); d.krok(0.016); d.kresli(); }, id);
  let dnu = 0, n = 0;
  for (const p of pohlady.split(';')) {
    const [t, v] = [p[0], p.slice(2).split(',').map(Number)];
    if (t === 'e') await g.evaluate(([x, y, z, tx, ty, tz]) => { const d = MYTN.depo, O = d.zO.position, D = [x - tx, y - ty, z - tz]; Object.assign(d.P, { x: O.x + x, y: O.y + y, z: O.z + z, yaw: Math.atan2(D[0], D[2]), pitch: -Math.atan2(D[1], Math.hypot(D[0], D[2])) }); }, v);
    else { if (!dnu) { dnu = 1; console.log(await g.evaluate(() => { MYTN.depo.vstup('rusen'); const c = MYTN.depo.h.cab(); return JSON.stringify({ sedadla: c.seats, sed: c.eyeSit, stoj: c.eyeStand, prvky: c.prvky.map((q) => q.id).join(' ') }); })); } await g.evaluate(([x, y, z, yaw, pitch]) => { window.__y = y; Object.assign(MYTN.depo.K, { x, z, yaw, pitch }); }, v); }
    const u = await g.evaluate(() => { const d = MYTN.depo, c = d.h.cab(), E = c && c.eyeStand; if (window.__y) c.eyeStand = window.__y; d.kresli(); d.kresli(); if (c) c.eyeStand = E; return document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.92).split(',')[1]; });
    await writeFile(`${kam}-${++n}.jpg`, Buffer.from(u, 'base64'));
  }
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
