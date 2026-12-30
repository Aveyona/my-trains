// Vnútro osobných vozňov: štyri pohľady z uličky, z predsiene a do strany, a či sa dá prejsť z konca na koniec a ku každému sedadlu a lôžku.
// node tools/skusky/vnutro.mjs [B,BC alebo časť 1/3] /tmp/vn   (BEZ=1 = len chôdza bez obrázkov; KUFRE=1 = aj s batožinou ako v jazde; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [co = '1/1', kam = '/tmp/vnutro'] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 960, height: 540 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
const OSOB = 'B,AP,BC,A,BDS,LE,WL,WR,AB,BEE,BDT,APE,ARP,BMP,AMP,DS,BT,PRI,BDM,PV,PR,BMZ,BDG,BDE,BPZ,BDZ,APZ,WRM,BDP,BDO,BPE,BME,BDH,WLM,WLP,BGT'.split(','), m = /^(\d+)\/(\d+)$/.exec(co), Z = m ? OSOB.filter((_, i) => i % +m[2] === m[1] - 1) : co.split(',');
await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); if (d.pesi) d.pesi.on = false; });
for (const id of Z) {
  const u = await g.evaluate(([id, bez, kuf]) => {
    const d = MYTN.depo; if (d.vnutri) d.von(); d.vystav({ r: 0, id }); d.krok(0.016); d.vstup('vozen'); const V = d.vlak, v = V.voz[V.car - 1], O = [], vg = v.t.vn; if (kuf) vg.userData.bezKufrov = Infinity;
    // chôdza: dvere otvorené, vyplní sa pôdorys od predsiene
    for (const q of v.dv) q.o = 1; const K = 0.05, W = new Map(), z0 = Math.round(-V.pred(V.car) / K), kl = (i, j) => i + ',' + j; V.vys = null; const Q = [[0, z0, V.podl(0, z0 * K)]]; W.set(kl(0, z0), Q[0][2]);
    while (Q.length) { const [i, j, h] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, z = j + b; V.vys = h; if (Math.abs(x * K) > 1.4 || (!V.voz[V.car - 1].t.m.podlaha && W.has(kl(x, z))) || !V.can(x * K, z * K)) continue; const n = V.podl(x * K, z * K), kk = kl(x, z) + (n > 2 ? 'h' : ''); if (W.has(kk)) continue; W.set(kk, n); Q.push([x, z, n]); } } V.vys = null;
    const B = [...W.keys()].map((q) => q.replace('h', '').split(',').map((w) => w * K)), zz = B.map((q) => q[1]), dal = (s, r) => !B.some((q) => Math.hypot(q[0] - s.x, q[1] - s.z) < r), S = v.seats || [], L = v.lozka || [];
    const T = { id, typ: v.t.m.nazov, trojuholnikov: vg.attributes.position.count / 3, zvonku: v.t.vz.attributes.position.count / 3, dlzka: v.t.m.roz.len, od: +Math.min(...zz).toFixed(2), po: +Math.max(...zz).toFixed(2), sedadiel: S.length, nedosiahnutelnych: S.filter((s) => dal(s, 1.05)).length, lozok: L.length, lozkaNedosiahnutelne: L.filter((s) => dal(s, 1.4)).length, wc: v.dv.filter((q) => q.wc).length };
    if (!bez) { const os = (z) => { const A = v.t.m.os || [[-12, 0], [12, 0]]; for (let i = 1; i < A.length; i++) if (z <= A[i][0]) { const [a, x] = A[i - 1], [b, y] = A[i]; return x + (y - x) * Math.max(0, Math.min(1, (z - a) / (b - a))); } return A[A.length - 1][1]; }, foto = (x, z, yaw, p) => { V.vys = null; Object.assign(d.K, { x, z, yaw, pitch: p }); d.kresli(); d.kresli(); O.push(document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.88).split(',')[1]); }, e = V.pred(V.car), s = S[Math.floor(S.length / 2)] || L[Math.floor(L.length / 2)] || { x: -0.8, z: 0 };
      foto(os(-e), -e, Math.PI, -0.1); foto(os(-7), -7, Math.PI, -0.22); foto(os(s.z), s.z, s.x < os(s.z) ? Math.PI / 2 + 0.35 : -Math.PI / 2 - 0.35, -0.3); foto(os(7), 7, 0, -0.22); }
    return { T, O }; }, [id, !!process.env.BEZ, !!process.env.KUFRE]);
  console.log(JSON.stringify(u.T)); for (let i = 0; i < u.O.length; i++) await writeFile(`${kam}-${id}-${i}.jpg`, Buffer.from(u.O[i], 'base64'));
}
console.log(chyby.length ? 'CHYBY ' + [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
