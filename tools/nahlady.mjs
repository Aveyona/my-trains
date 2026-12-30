// Malé obrázky vozidiel do zoznamu v depe: assets/nahlady-r.webp (rušne), assets/nahlady-v.webp (vozne) a data/nahlady.json (poradie na hárku).
// Vyrobí ich z herných modelov. Spustiť po pridaní vozidla alebo po zmene jeho vzhľadu, najprv zostaviť hru: npm run build && node tools/nahlady.mjs && npm run build
//   node tools/nahlady.mjs            doplní len vozidlá, ktoré obrázok nemajú
//   node tools/nahlady.mjs 710,BDS    prekreslí uvedené;   node tools/nahlady.mjs vsetko    prekreslí všetky
// Treba balík playwright; CHROME = cesta k prehliadaču. Chýbajúce obrázky ohlási aj npm run build.
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '..'), co = process.argv[2] || '', HAROK = (k) => path.join(R, `assets/nahlady-${k}.webp`), ZOZ = path.join(R, 'data/nahlady.json');
const W = 152, H = 90, ST = 10; // políčko (dvojnásobok veľkosti v zozname) a počet stĺpcov, rovnaké sú v src/depo.js
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, hrac: null };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const cen = JSON.parse(await readFile(path.join(R, 'data/cennik.json'), 'utf8')), stare = existsSync(ZOZ) && existsSync(HAROK('r')) && existsSync(HAROK('v')) ? JSON.parse(await readFile(ZOZ, 'utf8')) : { r: [], v: [] };
const V = [...Object.keys(cen.r).map((id) => ['r', id]), ...Object.keys(cen.v).map((id) => ['v', id])], mam = (k, id) => stare[k].includes(id), nove = V.filter(([k, id]) => (co === 'vsetko' ? true : co ? co.split(',').includes(id) || !mam(k, id) : !mam(k, id)));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1200, height: 600 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(async ([W, H, ST, V, stare]) => {
  window.requestAnimationFrame = () => 0; const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); if (d.pesi) d.pesi.on = false;
  const HR = window.harky = {}; for (const k of ['r', 'v']) { const Z = V.filter((q) => q[0] === k), S = document.createElement('canvas'); S.width = W * ST; S.height = H * Math.ceil(Z.length / ST); HR[k] = S; const s = S.getContext('2d'), L = stare[k]; if (!L.length) continue; const o = new Image(); o.src = `/assets/nahlady-${k}.webp`; await o.decode(); Z.forEach(([, id], i) => { const j = L.indexOf(id); if (j >= 0) s.drawImage(o, j % ST * W, Math.floor(j / ST) * H, W, H, i % ST * W, Math.floor(i / ST) * H, W, H); }); }
  window.fot = (k, id, i) => {
    const r = k === 'r'; d.vystav(r ? { r: 1, id } : { r: 0, id }); d.krok(0.016); d.kresli(); const c = d.h.cam, Q = d.h.renderer, N = r ? [d.L.body, ...d.L.bogies] : d.vlak.voz.flatMap((w) => [w.G, ...w.B]), moje = new Set(), hore = new Set(); for (const n of N) { n.visible = true; n.traverse((q) => moje.add(q)); for (let p = n.parent; p; p = p.parent) hore.add(p); }
    const skry = []; d.scene.traverse((q) => { if (!moje.has(q) && !hore.has(q) && !q.isLight && (q.isMesh || q.isSprite || q.isPoints || q.isLine) && q.visible) { q.visible = false; skry.push(q); } });
    // pohľad z diaľky, aby sa vozidlo neskresľovalo; najprv sa zistí jeho miesto na obraze
    const zA = (d.rozsah || [-10])[0], dl = r ? Math.min(30, d.rozsah[1] - d.rozsah[0]) : d.vlak.voz[0].z.len + 1.2, O = d.gL.position, uh = 0.85, za = zA + dl / 2, D = 70, x = O.x + Math.sin(uh) * D, z = za - Math.cos(uh) * D; c.clearViewOffset(); c.fov = Math.max(9, dl * (r ? 0.44 : 0.56) + 2); c.aspect = 2; c.near = 1; c.far = 400; c.position.set(x, 15, z); c.lookAt(O.x, 2, za); c.updateProjectionMatrix(); c.updateMatrixWorld();
    const T = Q.domElement, foto = (farba) => { Q.setClearColor(farba, 1); Q.clear(); Q.render(d.scene, c); const e = document.createElement('canvas'); e.width = T.width; e.height = T.height; const q = e.getContext('2d', { willReadFrequently: true }); q.drawImage(T, 0, 0); return [e, q, q.getImageData(0, 0, e.width, e.height)]; };
    const poz = d.scene.background, hm = d.scene.fog; d.scene.background = null; d.scene.fog = null; Q.shadowMap.enabled = false; foto(0); const A = foto(0x000000), B = foto(0xffffff), a = A[2].data, w = B[2].data, X = A[0].width, Y = A[0].height; let x0 = X, x1 = 0, y0 = Y, y1 = 0;
    for (let j = 0, p = 0; j < Y; j++) for (let l = 0; l < X; l++, p += 4) { const al = 255 - Math.max(0, w[p + 1] - a[p + 1]); if (al < 8) { a[p + 3] = 0; continue; } const m = 255 / al; a[p] = Math.min(255, a[p] * m); a[p + 1] = Math.min(255, a[p + 1] * m); a[p + 2] = Math.min(255, a[p + 2] * m); a[p + 3] = al; if (al > 60) { x0 = Math.min(x0, l); x1 = Math.max(x1, l); y0 = Math.min(y0, j); y1 = Math.max(y1, j); } }
    A[1].putImageData(A[2], 0, 0); d.scene.background = poz; d.scene.fog = hm; Q.shadowMap.enabled = true; for (const q of skry) q.visible = true;
    // dlhá jednotka: len jej predná časť, dozadu sa stráca
    if (x1 - x0 > 3.4 * (y1 - y0) && r && d.rozsah[1] - d.rozsah[0] > 31) { x0 = Math.max(x0, X * 0.1 | 0); const q = A[1].createLinearGradient(x0, 0, x0 + (x1 - x0) * 0.22, 0); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); A[1].globalCompositeOperation = 'destination-out'; A[1].fillStyle = q; A[1].fillRect(0, 0, x0 + (x1 - x0) * 0.22, Y); y0 = Y; y1 = 0; for (let j = 0; j < Y; j++) for (let l = x0; l <= x1; l++) if (a[(j * X + l) * 4 + 3] > 60) { y0 = Math.min(y0, j); y1 = Math.max(y1, j); } }
    const s = HR[k].getContext('2d'), sw = x1 - x0 + 1, sh = y1 - y0 + 1, m = Math.min((W - 6) / sw, (H - 6) / sh), px = i % ST * W, py = Math.floor(i / ST) * H; s.clearRect(px, py, W, H); s.imageSmoothingQuality = 'high'; s.filter = 'brightness(1.22)'; s.drawImage(A[0], x0, y0, sw, sh, px + (W - sw * m) / 2, py + H - 3 - sh * m, sw * m, sh * m); return [sw, sh, X, Y];
  };
}, [W, H, ST, V, stare]);
for (const [k, id] of nove) { try { await g.evaluate(([k, id, i]) => window.fot(k, id, i), [k, id, Object.keys(cen[k]).indexOf(id)]); } catch (e) { chyby.push(id + ': ' + String(e).slice(0, 300)); } }
let kB = 0; for (const k of ['r', 'v']) { const u = Buffer.from(await g.evaluate((k) => window.harky[k].toDataURL('image/webp', 0.8).split(',')[1], k), 'base64'); kB += Math.round(u.length / 1024); await writeFile(HAROK(k), u); } await writeFile(ZOZ, JSON.stringify({ r: Object.keys(cen.r), v: Object.keys(cen.v) }) + '\n');
console.log(nove.length, 'nových,', V.length, 'spolu,', kB, 'kB', chyby.length ? 'CHYBY ' + [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
