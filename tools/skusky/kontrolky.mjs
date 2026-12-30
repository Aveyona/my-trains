// Kontrolky na pultoch: svietia podľa stavu vlaku, klik na ne povie, čo znamenajú, skúška kontroliek ich rozsvieti všetky a žiadny prvok v kabíne nie je hluchý.
// node tools/skusky/kontrolky.mjs [rušne alebo vsetky, 2/4 = druhá štvrtina] [priečinok na nočné obrázky]   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '163,131,754', kam = ''] = process.argv.slice(2);
const CFG = { version: 't', ...(process.env.NAOZAJ ? {} : { test: 1 }), track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ ...(process.env.MOBIL ? { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } }) }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
const { mkdirSync } = await import('node:fs'); if (kam) mkdirSync(kam, { recursive: true }); let zle = 0;
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const V = await g.evaluate(() => MYTN.RUSNE.map((r) => String(r.id))), m = /^(\d+)\/(\d+)$/.exec(ids), zoz = ids === 'vsetky' ? V : m ? V.filter((_, i) => i % +m[2] === m[1] - 1) : ids.split(',');
for (const id of zoz) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 100 });
  const v = await g.evaluate(async () => {
    const M = MYTN, S = M.S, X = [], T = M.stierace.T; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 60)); M.start.zrus(); const h = document.querySelector('.mt-help'); if (h) h.hidden = true;
    const q = M.prv, p = M.prist, toast = () => document.querySelector('.mt-toast').textContent, el = M.spec().electric; S.view = 0; S.sit = S.sit < 0 ? 0 : S.sit; M.setHour(1); S.brake = 0; S.cyl = 0; S.v = 0; S.riad = 1; S.hv = true;
    const krok = (n = 30) => { for (let i = 0; i < n; i++) M.step(0.05); }, plat = () => { const A = new Map(); M.cab.scene.traverse((o) => { const c = o.isMesh && o.material.map && o.material.map.image; if (c && c.lampy) for (const [k, l] of c.lampy) { const s = A.get(k), d = o.getWorldPosition(new T.Vector3()); o.geometry.computeBoundingBox(); o.localToWorld(o.geometry.boundingBox.getCenter(d)); const r = d.distanceTo(M.cabCam.position), O = [...(s ? s.O : []), [r, o]].sort((a, b) => a[0] - b[0]); A.set(k, { ...l, O }); } }); return A; }, sviet = (n) => { const L = [...plat().values()].filter((l) => l.n === n); return L.length ? L.some((l) => l.on) : null; };
    krok(); const mena = [...new Set([...plat().values()].map((l) => l.n))], over = (n, co, ano) => { const s = sviet(n); if (s !== null && s !== ano) X.push(`${n} pri „${co}“ ${s ? 'svieti' : 'nesvieti'}`); };
    over('BRZDA', 'odbrzdené', false); over('RB', 'jazda', false); over('DVERE', p.otvorene(M.vlak) ? 'otvorené dvere (nastupuje sa)' : 'zatvorené dvere', !p.otvorene(M.vlak)); over('PORUCHA', 'v poriadku', false); if (el) over('HV', 'zapnutý vypínač', true);
    S.brake = 8; S.cyl = 3; krok(4); over('BRZDA', 'zabrzdené', true); S.emerg = true; krok(4); over('RB', 'rýchlobrzda', true); over('PORUCHA', 'rýchlobrzda', true); S.emerg = false; S.brake = 0; S.cyl = 0;
    const W = M.vlak.voz.find((w) => w.t.dvv); if (W) { M.cestujuci.dvereV.prepni(W, 0, true); krok(40); over('DVERE', 'otvorené dvere vo vozni', false); M.cestujuci.dvereV.prepni(W, 0, false); krok(50); over('DVERE', 'po zatvorení', !p.otvorene(M.vlak)); }
    q.P.kurenie = 0; krok(4); over('KUR', 'vypnuté kúrenie', false); q.P.vlakkur = 0; krok(4); over('VKUR', 'vypnuté vykurovanie', false); q.P.kurenie = q.P.vlakkur = 1;
    p.smyk = 1; M.step(0.02); M.step(0.05); p.smyk = 1; krok(3); if (p.smyk > 0.25) over('SMYK', 'šmyk', true); p.smyk = 0;
    p.piesok = 1; S.vzd = 8; q.P.piesok = 2; S.v = 3; p.krok(0.02); const sype = !p.ks.G || p.ks.G.visible; if (p.ks.G && p.ks.G.children.length && !sype) X.push('svetlo piesku nesvieti'); q.P.piesok = 1; p.sype = 0; S.v = 0; p.krok(0.02); if (p.ks.G && p.ks.G.visible) X.push('svetlo piesku nezhaslo');
    if (el) { S.hv = false; krok(6); over('HV', 'vypnutý vypínač', false); over('HVVYP', 'vypnutý vypínač', true); over('PORUCHA', 'vypnutý vypínač', true); S.hv = true; krok(6); }
    S.riad = 0; krok(4); { const L0 = [...plat().values()], kk = L0.map((l) => l.k), L = L0.filter((l) => l.on && l.k[0] === '0'); void kk; if (L.length) X.push('bez riadenia svieti ' + L.map((l) => l.n)); } S.riad = 1; krok(6);
    // klik na každú kontrolku ju nájde a vysvetlí
    const v3 = M.cabCam.position.constructor, c0 = M.cabCam.quaternion.clone(); let klik = 0, sused = 0; M.draw();
    for (const l of plat().values()) { let w = null; for (const [, o] of l.O) { if (w) break; l.o = o; const P = l.o.geometry.attributes.position, U = l.o.geometry.attributes.uv, I = l.o.geometry.index, c = l.o.material.map.image, uu = l.x / c.width, vv = 1 - l.y / c.height; for (let t = 0; t < (I ? I.count : P.count) && !w; t += 3) { const [a, b, d] = [0, 1, 2].map((k) => (I ? I.getX(t + k) : t + k)), ax = U.getX(a), ay = U.getY(a), bx = U.getX(b) - ax, by = U.getY(b) - ay, dx = U.getX(d) - ax, dy = U.getY(d) - ay, D = bx * dy - by * dx, r = ((uu - ax) * dy - (vv - ay) * dx) / D, s = (bx * (vv - ay) - by * (uu - ax)) / D; if (r < -1e-4 || s < -1e-4 || r + s > 1.0001) continue; const A = new v3().fromBufferAttribute(P, a), B = new v3().fromBufferAttribute(P, b), E = new v3().fromBufferAttribute(P, d); w = A.clone().addScaledVector(B.sub(A), r).addScaledVector(E.sub(A), s); } }
      if (!w) { X.push('nemá miesto ' + l.n); continue; } l.o.updateWorldMatrix(true, false); l.o.localToWorld(w); if (w.distanceTo(M.cabCam.position) > 2) continue; M.cabCam.lookAt(w); M.cabCam.updateMatrixWorld(); const n = w.clone().project(M.cabCam), r = q.najdi(n.x, n.y); if (r === 'kontrolka:' + l.n) klik++; else if (r) sused++; else X.push('klik nenašiel ' + l.n); if (r) { q.klik(r.startsWith('kontrolka:') ? r : 'kontrolka:' + l.n); if (toast().length < 20) X.push('klik mlčí ' + l.n); } } M.cabCam.quaternion.copy(c0); M.cabCam.updateMatrixWorld();
    // prvky, ktoré nič nemenia, sa musia ozvať
    const RIADI = /^(tah|brzda|pbrzda|rucka|smer|hribik|hvzap|hvvyp|motorzap|motorvyp|zberac|bdel[12]?|hukacka|svetla|stierace|kabina|osvetl|jas|vysiel|telefon|mikro|mapa|pohlad|vstat|ostrek)$/; let ozv = 0; for (const k of new Set((M.cab.prvky || []).map((k) => k.id))) { if (RIADI.test(k)) continue; document.querySelector('.mt-toast').textContent = ''; const P0 = JSON.stringify(q.P); q.klik(k); if (!toast()) X.push('mlčí ' + k); else ozv++; q.P = JSON.parse(P0); }
    if ((M.cab.prvky || []).some((k) => k.id === 'kontrola') && !M.cab.kontPor && !/^Kontrolka/.test((M.cab.nazvy || {}).kontrola || '')) { q.klik('kontrola'); krok(3); const L = [...plat().values()].filter((l) => !l.on && !/^(NAPRAVY|HLAS)$/.test(l.n)); if (L.length) X.push('pri skúške nesvieti ' + L.map((l) => l.n)); }
    return { X, mena, klik, sused, ozv };
  });
  console.log(id, v.X.length ? 'CHYBY ' + v.X.join('; ') : 'dobre', `| kontroliek ${v.mena.length}: ${v.mena.join(' ')} | klik ${v.klik}, prednosť mal prvok ${v.sused}, ozvalo sa ${v.ozv}`); zle += v.X.length;
  if (kam) { await g.evaluate(async () => { const M = MYTN; M.S.view = 0; M.S.brake = 6; M.S.cyl = 2.4; M.look.yaw = 0; M.look.pitch = -0.42; document.querySelector('.mt-toast').className = 'mt-toast'; for (let i = 0; i < 70; i++) { M.step(0.03); M.S.cyl = 2.4; M.draw(); await new Promise((r) => setTimeout(r, 20)); if (i > 12 && !M.renderer.poslCaka) break; } }); await g.screenshot({ path: `${kam}/${id}.jpg`, type: 'jpeg', quality: 90 }); }
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
