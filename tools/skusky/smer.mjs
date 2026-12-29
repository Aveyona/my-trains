// Dá sa v každej kabíne na oboch stanovištiach prehodiť smer kliknutím na páku, a povie hra pri pozeraní cudzej jazdy, prečo to nejde?
// node tools/skusky/smer.mjs 742 /tmp/obr   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id, kam = '/tmp/smer'] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate((id) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 });
const o = await g.evaluate(async () => {
  const M = MYTN, S = M.S, P = M.prv, V = [], T = []; M.start.preskoc(); const h = { ...P.h }, cam = M.cabCam.clone(); cam.fov = 62; cam.aspect = 16 / 9; cam.updateProjectionMatrix(); P.h.cam = cam; P.h.toast = (t) => T.push(t); S.view = 0; S.ws = 0;
  for (const r of M.RUSNE) { try { const C = r.interier(); P.h.cab = () => C; C.root && C.root.updateMatrixWorld(true); C.scene.updateMatrixWorld(true); const x = { id: r.id };
    for (const st of [0, 1]) { const L = C.levers[st], s = C.seats[st]; if (!L || !s) { x['s' + st] = 'nie je'; continue; } S.sit = st; if (C.dvojity) C.nastavSek(st); C.scene.updateMatrixWorld(true); let min = 1e9, naPake = true;
      for (const rev of [1, -1]) { L.rev.rotation.x = 0; const p = L.rev.localToWorld(L.rev.position.clone().set(0, L.rev.userData.len || 0.18, 0)); cam.position.set(s.x, C.eyeSit, s.z); cam.lookAt(p); cam.updateMatrixWorld(); if (P.najdi(0, 0) !== 'smer') naPake = P.najdi(0, 0) || 'nič'; let n = 0; for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) if (P.najdi(i / 100, j / 100) === 'smer') n++; min = Math.min(min, n); S.v = 0; S.rev = rev; P.klik('smer'); if (S.rev !== -rev) naPake = 'klik neprehodil'; }
      x['s' + st] = naPake === true ? min : naPake; } V.push(x); } catch (e) { V.push({ id: r.id, s0: String(e) }); } await new Promise((z) => setTimeout(z)); }
  const v = {}; for (const kto of ['zaznam', 'gvd', 'hrac']) { S.sleduj = kto; S.v = 0; S.rev = 1; T.length = 0; P.klik('smer'); v[kto] = [S.rev, T[0], P.popis('smer')[2], P.popis('mapa') && P.popis('mapa')[2]]; } S.sleduj = 0; S.v = 1; S.rev = 1; T.length = 0; P.h.cab = h.cab; P.klik('smer'); v.zaJazdy = S.rev; S.v = 0; Object.assign(P.h, h); return { V, v };
});
const zle = o.V.filter((x) => [x.s0, x.s1].some((q) => typeof q === 'string' && q !== 'nie je')); console.log('rušňov', o.V.length, 'zle:', JSON.stringify(zle)); console.log('najmenšia plocha páky:', JSON.stringify(o.V.map((x) => [x.id, Math.min(...[x.s0, x.s1].filter(Number.isFinite))]).sort((a, c) => a[1] - c[1]).slice(0, 12))); console.log(JSON.stringify(o.v, null, 1));
if (id) { const i = await g.evaluate(() => { const M = MYTN, c = M.cab, C = M.cabCam.clone(), s = c.seats[0]; C.fov = 50; C.updateProjectionMatrix(); C.position.set(s.x, c.eyeSit, s.z); const L = c.levers[0].rev; c.scene.updateMatrixWorld(true); C.lookAt(L.localToWorld(L.position.clone().set(0, 0.1, 0))); C.updateMatrixWorld(); M.renderer.setRenderTarget(null); M.renderer.autoClear = true; M.renderer.render(c.scene, C); return document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.9).split(',')[1]; }); await writeFile(`${kam}-1.jpg`, Buffer.from(i, 'base64')); }
if (zle.length) process.exitCode = 1; 
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); if (chyby.length) process.exitCode = 1;
