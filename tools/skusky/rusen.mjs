// Obrázky rušňa v depe zvonku aj z kabíny; so slovom „stierace“ najprv odmeria roviny stieračov (to isté čo tools/stierace.py) a zapíše data/stierace.json.
// node tools/skusky/rusen.mjs 730 /tmp/obr "e:9,3.4,-9,0,2,-1;k:0.6,3.2,0.5,0,-0.2" [stierace]
//   Namiesto pohľadov slovo „jazda“: krátky rozbeh a brzdenie na trati, s OBRAZ=1 aj obrázok z kabíny, s POHLAD=1 zvonku zblízka, HODINA=12 = denná doba (o minútu dlhšie).
//   VOZ=KOB,KOZ = za rušeň pripojí vozne, krytým otvorí dvere na pravej strane.
//   e: kamera x,y,z a bod, na ktorý sa pozerá (vlastné súradnice rušňa); k: postoj v kabíne x,y,z, otočenie, sklon. Treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču.
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id, kam, pohlady = '', st] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const KUP = ['elektraren', '3202', '4751', 'u37', 't47'].includes(id); if (KUP) CFG.hrac.garaz = { vozidla: [{ kod: id + 'q1', typ: id, rusen: 1, cena: 99000, op: Array(11).fill(0), casti: [], oprava: 0, d: {} }], pozicane: [], supravy: [], ceny: {}, vykup: 0.7 }; // v ponuke je len pre toho, kto ju má
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: +process.env.DPR || 1 }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
if (st) {
  const py = await readFile(path.join(R, 'tools/stierace.py'), 'utf8'), kod = py.match(/MERAJ = """([\s\S]*?)"""/)[1], P = path.join(R, 'data/stierace.json'), D = JSON.parse(await readFile(P, 'utf8')), r = await g.evaluate(`(${kod})(${JSON.stringify(id)})`);
  console.log('stierace', JSON.stringify(r)); if (r && r[0].r[0]) { D[id] = r[0]; await writeFile(P, '{\n' + Object.keys(D).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(D[k])}`).join(',\n') + '\n}\n'); }
}
if (pohlady === 'jazda') {
  await g.evaluate((id) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); if (a.value !== id) throw new Error('v ponuke nie je ' + id); document.querySelector('[data-m=go]').click(); }, KUP ? id + 'q1' : id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 });
  if (!(await g.evaluate('MYTN.S.run'))) { await g.waitForTimeout(1500); await g.evaluate(() => document.querySelector('[data-m=go]').click()); await g.waitForFunction('MYTN.S.run&&MYTN.S.ready', null, { timeout: 60000, polling: 200 }); } // úzkorozchodný rušeň sa najprv presunie na svoju trať
  console.log(JSON.stringify(await g.evaluate(() => { const M = MYTN, S = M.S, c = M.depo.h.cab(), n = (k) => { for (let i = 0; i < k; i++) M.step(0.05); }, o = { model: M.depo.h.model().id, kroky: M.depo.h.model().start.length }; M.start.preskoc(); S.brake = 0; S.rev = 1; S.power = 6; n(600); o.rozbeh30s = +(S.v * 3.6).toFixed(1); o.paky = ['pTah', 'pSmer', 'pBrzda'].filter((k) => c.scene.getObjectByName(k)).join(' '); S.power = 0; S.brake = 8; n(600); o.poBrzdeni = +(S.v * 3.6).toFixed(1); if ((c.prvky || []).some((q) => q.id === 'dynamo')) { M.prv.klik('dynamo'); o.dynamo = M.prv.popis('dynamo')[1]; } return o; })));
  if (process.env.OBRAZ) { for (const [k, pohlad] of [[1, +(process.env.POHLAD || 0)]]) { await g.evaluate(([v, h]) => { const M = MYTN; M.S.view = v; M.S.brake = 0; M.S.power = 6; if (v && M.look) { M.look.dist = 7; M.look.op = 0.12; M.look.oy = 0.9; } document.querySelector('.mt-help').hidden = true; if (h) M.setHour(+h); for (let i = 0; i < 90; i++) { M.step(0.05); if (i % 9 === 0) M.draw(); } }, [pohlad, process.env.HODINA]); await g.evaluate(async () => { const M = MYTN, r = M.depo.h.renderer; for (let i = 0; i < 60; i++) { M.step(0.05); M.draw(); await new Promise((q) => setTimeout(q, 80)); if (i > 25 && !r.poslCaka) break; } }); await g.screenshot({ path: `${kam}-jazda${k}.jpg`, type: 'jpeg', quality: 90 }); } }
} else if (pohlady) {
  await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo, t = (n, f) => { const a = performance.now(); f(); console.log(n, Math.round(performance.now() - a), 'ms'); }; t('hala', () => { if (!d.scene) d.postav(); }); t('otvoriť', () => d.otvor()); if (d.pesi) d.pesi.on = false; }); // priamo, bez obrazovky načítania, ktorá chybu len oznámi v hre
  await g.evaluate(([id, voz]) => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; d.vystav(voz ? { voz: voz.split(','), rus: id } : { r: 1, id }); d.krok(0.016); if (voz) for (const w of d.vlak.voz) if (w.kr) d.vlak.constructor.kryt(w, { s: 1, z: 0 }, 1e9); d.kresli(); }, [KUP ? id + 'q1' : id, process.env.VOZ || '']);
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
