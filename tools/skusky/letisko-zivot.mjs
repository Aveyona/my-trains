// Život na letisku Lisková (src/letisko-zivot.js) v hre: či sa postavia ľudia, traktor a vtáky, koľko kreslení pridajú, a obrázky plochy. Na telefóne musí byť všetko vypnuté.
// node tools/skusky/letisko-zivot.mjs [/tmp/obr] (treba zostavenú hru a balík playwright; CHROME = cesta k prehliadaču). V cloude bez grafickej karty asi 5 minút.
import http from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { createRequire } from 'node:module'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/letisko-zivot'; await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); } const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let zle = 0; const ok = (p, t) => { console.log((p ? '  ok  ' : '  ZLE ') + t); if (!p) zle++; };
for (const stupen of (process.env.STUPNE || 'full,low').split(',')) {
  const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
  await g.addInitScript((s) => { localStorage.setItem('mytn_detaily', JSON.stringify(s)); localStorage.setItem('mytn_pocasie', JSON.stringify({ rok: 'leto', typ: 'jasno' })); }, stupen);
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 120000, polling: 300 });
  const q = await g.evaluate(async () => {
    window.requestAnimationFrame = () => 0; const M = MYTN, i = M.net.stations.findIndex((s) => s.name === 'Lisková zastávka'); M.sel.st = i; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 1500)); M.nac.zavri(); await M.goTo(i, true); M.nac.zavri(); M.setHour(13);
    const L = M.letisko, Z = L.zivot; for (let k = 0; k < 5; k++) M.step(0.05); { const n = M.net, lo0 = 193686000, la0 = 490855000, kx = (n.X(lo0 + 1e5) - n.X(lo0)) / 1e5, kz = (n.Z(la0 + 1e5) - n.Z(la0)) / 1e5; M.S.depoPoh = { lo: lo0 + (Z.x - n.X(lo0)) / kx, la: la0 + (Z.z - n.Z(la0)) / kz }; } // stred krajiny sa presunie nad letisko, zo zastávky je to 860 m
    for (let k = 0; k < 900 && !(Z.G && Z.zd.C.every((c) => c.c.g.children.length)); k++) { M.S.v = 0; M.step(0.05); if (k % 10 === 0) { M.draw(); await new Promise((r) => setTimeout(r, 20)); } }
    let s = M.land.kostoly.G; while (s.parent) s = s.parent; const kresli = (cam) => { M.renderer.render(s, cam); return M.renderer.info.render.calls; };
    window.pohlad = (x, y, z, cx, cy, cz) => { const C = M.cam.clone(); C.fov = 50; C.near = 0.3; C.far = 20000; C.updateProjectionMatrix(); C.position.set(x, y, z); C.up.set(0, 1, 0); C.lookAt(cx, cy, cz); C.updateMatrixWorld(); return C; };
    window.fot = async (f) => { let cam = f; for (let k = 0; k < 40; k++) { M.S.v = 0; M.step(0.05); if (typeof f === 'function') cam = f(); M.renderer.render(s, cam); await new Promise((r) => setTimeout(r, 30)); if (k > 12 && !M.renderer.poslCaka) break; } M.renderer.render(s, cam); return M.renderer.domElement.toDataURL('image/jpeg', 0.9); };
    if (!Z.G) return { nic: 1, bl: Z.bl, D: Math.round(Math.hypot(M.letisko.h.center.x - Z.x, M.letisko.h.center.z - Z.z)), miesta: L.miesta(), id: L.id, lahke: M.letisko.h.lahke(), raw: !!Z.raw, O: L.O.length, Lx: [L.x, L.z, L.sx, L.sz, L.rx, L.rz].map(Math.round), Zx: [Z.x, Z.z, ...Z.P([-33, -48.6])].map(Math.round), at: !!M.land.at(...Z.P([-33, -48.6])), atS: !!M.land.at(L.sx, L.sz), c: [M.letisko.h.center.x, M.letisko.h.center.z].map(Math.round) }; const [sx, sz] = Z.P([-33, -48.6]), y = M.land.y(sx, sz), [hx, hz] = Z.P([5, -12]), C = pohlad(sx - 14, y + 5, sz - 16, hx, y + 1.5, hz); window.miesta = { sx, sz, y, hx, hz };
    for (let k = 0; k < 30; k++) { M.step(0.05); } const s1 = kresli(C); const vid = Z.G.map((o) => o.visible); for (const o of Z.G) o.visible = false; for (const c of Z.zd.C) c.c.g.visible = false; const s0 = kresli(C); Z.G.forEach((o, k) => { o.visible = vid[k]; }); for (const c of Z.zd.C) c.c.g.visible = true;
    return { ludi: Z.zd.C.length, veci: Z.G.length, kresleni: s1 - s0, spolu: s1, traktor: Z.traktorKde(M.letisko.h.cas()).v, den: Z.d, sokol: Z.so.G.visible };
  });
  if (stupen === 'low') ok(q.nic === 1, 'na telefóne (úsporná podoba) sa život na letisku nestavia ' + JSON.stringify(q));
  else {
    ok(q.ludi === 4 && q.veci === 4 && q.den && q.sokol, 'cez deň štyria ľudia, veci, traktor a vtáky ' + JSON.stringify(q)); ok(q.kresleni > 0 && q.kresleni < 70, `pridá ${q.kresleni} kreslení z ${q.spolu} pri pohľade na plochu`);
    const uloz = async (n, d) => writeFile(`${kam}/${n}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
    await uloz('plocha', await g.evaluate(() => { const m = miesta; return fot(pohlad(m.sx - 12, m.y + 4.5, m.sz - 15, m.hx - 6, m.y + 1.2, m.hz)); }));
    if (!process.env.LEN) {
    await uloz('mechanik', await g.evaluate(() => fot(() => { const t = MYTN.letisko.zivot.zd.C[0].c.g.position; return pohlad(t.x - 3.5, t.y + 1.9, t.z - 4.5, t.x, t.y + 0.9, t.z); })));
    await uloz('vyhliadka', await g.evaluate(() => fot(() => { const t = MYTN.letisko.zivot.zd.C[2].c.g.position; return pohlad(t.x - 5, t.y + 2, t.z - 6, t.x, t.y + 1, t.z); })));
    await uloz('traktor', await g.evaluate(() => fot(() => { const t = MYTN.letisko.zivot.tr.position; return pohlad(t.x + 6, t.y + 2.6, t.z + 8, t.x, t.y + 1.2, t.z); })));
    }
    await uloz('sokol', await g.evaluate(() => fot(() => { const t = MYTN.letisko.zivot.so.G.position; return pohlad(t.x + 1.6, t.y - 0.5, t.z + 1.9, t.x, t.y, t.z); })));
    console.log(JSON.stringify(await g.evaluate(() => { const Z = MYTN.letisko.zivot, r = (p) => [p.x, p.y, p.z].map((v) => Math.round(v * 10) / 10); return { ludia: Z.zd.C.map((c) => [r(c.c.g.position), c.c.g.visible, c.c.g.children.length]), so: [r(Z.so.G.position), Z.so.G.visible, Z.so.G.parent === MYTN.land.kostoly.G.parent || 'iny rodic'], tr: r(Z.tr.position), zem: Z.y0, geo: Z.so.G.children.map((m) => [m.geometry.attributes.position.count, m.geometry.boundingSphere && m.geometry.boundingSphere.radius, m.visible, m.material.side, m.rotation.z]), sc: Z.so.G.scale.x }; })));
    const noc = await g.evaluate(() => { const M = MYTN, Z = M.letisko.zivot; M.setHour(23.5); for (let k = 0; k < 60; k++) M.step(0.05); return { den: Z.d, ludia: Z.zd.C.filter((c) => c.c.g.visible).length, sokol: Z.so.G.visible }; }); ok(!noc.den && !noc.ludia && !noc.sokol, 'v noci je plocha prázdna ' + JSON.stringify(noc));
  }
  ok(!chyby.length, 'bez chýb v prehliadači ' + JSON.stringify(chyby)); await g.close();
}
await b.close(); srv.close(); console.log(zle ? `${zle} ZLE` : 'všetko v poriadku'); process.exit(zle ? 1 : 0);
