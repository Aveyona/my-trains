// Záber nakladania na vlečke píly v Liptovskom Hrádku (misia hpil2) alebo v areáli: stroj musí stáť na zemi vedľa vlaku, nie v ňom ani v zemi.
// SADA=magnezitka MISIA=hmag1 ukáže nakladanie sutiny v Magnezitke Ťahanovce.
// node tools/skusky/pila-pohlad.mjs priečinok [čas nakládky v s, predvolene 60]   (treba zostavenú hru a playwright, asi minútu)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), [kam = '/tmp/pila', cas = '60'] = process.argv.slice(2), ID = process.env.MISIA || 'hpil2', D = JSON.parse(await readFile(`${R}/data/misie-${process.env.SADA || 'pila'}.json`, 'utf8')); mkdirSync(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, misie: { hlavne: [{ id: ID, ...D.hlavne[ID] }], bocne: D.bocne, druhy: {}, obt: { lahka: 1 }, posl: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/x', profil: { uroven: 5, xp: 3000, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); g.on('pageerror', (e) => console.log('CHYBA', String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
console.log(JSON.stringify(await g.evaluate(async ([cas, ID]) => {
  window.requestAnimationFrame = () => 0; const M = MYTN, O = M.online, cak = (ms) => new Promise((r) => setTimeout(r, ms)); O.sync = async () => {}; O.api = async (q) => (q.akcia === 'prijat' ? { id: 9, peniaze: 3500, xp: 350, ob: 'lahka' } : {}); await O.mapaP; await O.grafP; const i = O.st.findIndex((x) => x.name === 'Vrútky'); O.h.sel.st = i; await O.h.dostan(i); const c = O.h.karta(); await O.vstup(c); if (O.vyKarta !== c) O.vyKresli(c); c.querySelector('[data-typ=nakladny]').click(); c.querySelector('[data-inde]').click();
  let q = null; for (let n = 0; n < 60 && !q; n++) { O.vy.V = null; O.vy.M = null; O.vyKresli(c); q = O.vy.V.tu.find((x) => x.vl.id === ID); } await O.vyStart(document.createElement('button'), { ...q, zac: O.vy.st, pridel: 1 }); for (let n = 0; n < 200 && !(O.cp && M.S.run && M.S.online); n++) await cak(100); if (M.S.start) M.start.zrus(); M.start.preskoc();
  let t = performance.now(); performance.now = () => t; for (let n = 0; n < cas * 10; n++) { t += 100; M.step(0.1); if (n % 50 === 0) await cak(5); } M.S.hour = 11; const n = O.praca && O.praca.nk; return { e: M.S.front.e, s: Math.round(M.S.front.s), stroje: n && n.L.length, zem: !!(n && n.zem), vozne: M.vlak.voz.map((v) => +(v.nal || 0).toFixed(2)), panel: (O.panel.innerText || '').replace(/\n+/g, ' | ').slice(0, 300) };
}, [+cas, ID])));
for (const [n, bok, vyska, poz, fov] of [['bok', 19, 6, 1, 50], ['zhora', 34, 26, 4, 50], ['druha', -16, 7, 2, 50]]) {
  const u = await g.evaluate(async ([bok, vyska, poz, fov]) => { const M = MYTN, C = M.cam, V = M.vlak.voz, a = V[poz].G.position, d = V[poz + 1].G.position, l = Math.hypot(d.x - a.x, d.z - a.z), tx = (d.x - a.x) / l, tz = (d.z - a.z) / l; let u = ''; for (let i = 0; i < 14; i++) { M.world.update(M.center, 1); C.position.set(a.x - tz * bok - tx * 5, a.y + vyska, a.z + tx * bok - tz * 5); C.lookAt(a.x, a.y + 1.5, a.z); C.fov = fov; C.near = 0.3; C.updateProjectionMatrix(); C.updateMatrixWorld(); M.renderer.render(M.scene, C); if (i > 12) u = M.renderer.domElement.toDataURL('image/jpeg', 0.9); await new Promise((r) => setTimeout(r, 40)); } return u; }, [bok, vyska, poz, fov]); await writeFile(`${kam}/${n}.jpg`, Buffer.from(u.split(',')[1], 'base64'));
}
await b.close(); srv.close();
