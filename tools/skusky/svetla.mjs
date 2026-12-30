// Snímky nočných svetiel rušňa na trati: z kabíny, zozadu ako hráč, spredu proti svetlu, zboku a s protiidúcim vlakom.
// node tools/skusky/svetla.mjs 742,753 /tmp/obr [hodina] [stanica]   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču; CAS=1 zmeria kreslenie)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids, kam = '/tmp/svetla', hod = '23', stan = ''] = process.argv.slice(2);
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
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
for (const id of ids.split(',')) {
  await g.evaluate(([id, stan]) => { const M = MYTN; M.S.run = false; if (stan) { const i = M.net.stations.findIndex((s) => s.name === stan); if (i >= 0) M.choose(i); } const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, [id, stan]); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 }); await g.evaluate(() => document.querySelector('[data-m=go]').click());
  await g.evaluate(async (hod) => {
    const M = MYTN, S = M.S, H = document.querySelector('[data-m=hour]'); M.start.preskoc(); S.light = 1; S.brake = 10; S.v = 0; if (H) { H.value = hod; H.dispatchEvent(new Event('change', { bubbles: true })); } if (M.setHour) M.setHour(+hod);
    M.vlak.set(['BMP', 'BMP'], M.spec()); M.vlak.ids = null; const t = performance.now(); while (performance.now() - t < 25000) { M.step(0.05); await new Promise((r) => setTimeout(r, 10)); if (performance.now() - t > 6000 && !M.land.miss) break; }
  }, hod);
  // cudzí vlak oproti 90 m pred nami
  await g.evaluate(() => { const M = MYTN, h = M.online.h, L = h.lokoNova(null, '757'), N = Object.create(M.net); N.state = new Map(); const V = new M.Vlak(h.scene || M.scene, N); V.spolu = true; V.set(['BMP'], L.spec); V.telo = L.body; window.OP = { L, V }; const f = M.S.front, P = M.net.ahead({ e: f.e, s: f.s, d: f.d }, 1, 400), D = 95, p = P.find((q) => D >= q.d0 && D < q.d0 + q.len); (h.scene || M.scene).add(L.body, L.head, ...L.bogies); if (p) { V.place({ e: p.e, s: p.from + (D - p.d0) * p.sign, d: -p.sign }); V.H = V.H; h.polozLoko(L, V, 1, 0); V.pose(0, 0, 0); } });
  const POH = {
    kabina: () => { const M = MYTN; M.act.view && (M.S.view = 0); M.S.sit = 0; M.look.yaw = 0; M.look.pitch = -0.05; },
    hrac: () => { const M = MYTN; M.S.view = 1; M.look.oy = 0.45; M.look.op = 0.16; M.look.dist = 34; },
    spredu: () => { const M = MYTN; M.S.view = 1; M.look.oy = Math.PI - 0.35; M.look.op = 0.05; M.look.dist = 30; },
    koniec: () => { const M = MYTN; M.S.view = 1; M.look.oy = Math.PI - 0.12; M.look.op = 0.03; M.look.dist = 78; },
    zboku: () => { const M = MYTN; M.S.view = 1; M.look.oy = Math.PI / 2; M.look.op = 0.12; M.look.dist = 46; },
  };
  for (const [n, f] of Object.entries(POH)) {
    await g.evaluate(`(${f})()`); const i = await g.evaluate(async (n) => { const M = MYTN, A = n === 'kabina' || n === 'hrac'; OP.L.body.visible = OP.L.head.visible = A; for (const o of [...OP.L.bogies, ...OP.V.voz.flatMap((w) => [w.G, ...w.B])]) o.visible = A; for (let i = 0; i < 80; i++) { M.step(0.001); M.draw(); await new Promise((r) => setTimeout(r, 40)); if (i > 8 && !M.renderer.poslCaka) break; } M.draw(); return document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.93).split(',')[1]; }, n); await writeFile(`${kam}-${id}-${n}.jpg`, Buffer.from(i, 'base64'));
  }
  console.log(id, JSON.stringify(await g.evaluate(() => { const M = MYTN, C = MYTN.S; const R = [], gl = M.renderer.getContext(), px = new Uint8Array(4); M.S.view = 1; for (let i = 0; i < 6; i++) { const t = performance.now(); M.draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); R.push(performance.now() - t); } R.sort((a, b) => a - b); return { ms: Math.round(R[2]), noc: C.hour, kresieb: M.renderer.info.render.calls }; })));
  await g.evaluate(() => { const o = OP; for (const q of [o.L.body, o.L.head, ...o.L.bogies]) q.removeFromParent(); o.V.set([], MYTN.spec()); });
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
