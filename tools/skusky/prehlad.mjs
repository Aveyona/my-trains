// Prehľad vozidiel na jednom obrázku: každé zvonku a z kabíny (vozne zvonku a zvnútra), tak ako stoja v depe.
// node tools/skusky/prehlad.mjs [350,363 alebo časť 1/4, vozne:1/4, vozne:B,BDS] /tmp/obr   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [co = '1/1', kam = '/tmp/prehlad'] = process.argv.slice(2);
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
await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); if (d.pesi) d.pesi.on = false; });
const voz = co.startsWith('vozne:'), q = voz ? co.slice(6) : co, m = /^(\d+)\/(\d+)$/.exec(q), V = voz ? [...(await readFile(path.join(R, 'src/modely/vagony/index.js'), 'utf8')).match(/SUBORY = \{([\s\S]*?)\}/)[1].matchAll(/(\w+): '/g)].map((x) => x[1]) : await g.evaluate(() => MYTN.RUSNE.map((r) => String(r.id))), Z = m ? V.filter((_, i) => i % +m[2] === m[1] - 1) : q.split(',');
for (const id of Z) {
  const u = await g.evaluate(([id, voz]) => {
    const d = MYTN.depo, foto = () => { d.kresli(); d.kresli(); return document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.9).split(',')[1]; }; if (d.vnutri) d.von();
    d.vystav(voz ? { r: 0, id } : { r: 1, id }); d.krok(0.016); d.kresli(); const O = d.zO.position, zA = (d.rozsah || [-10])[0] - O.z, A = [5.2, 2.7, zA - 6.2], B = [0, 2.0, zA + 4.2], w = A.map((x, i) => x - B[i]); if (d.pesi) d.pesi.on = false; Object.assign(d.P, { x: O.x + A[0], y: O.y + A[1], z: O.z + A[2], yaw: Math.atan2(w[0], w[2]), pitch: -Math.atan2(w[1], Math.hypot(w[0], w[2])) }); const von = foto();
    let dnu = null; if (!voz) { d.vstup('rusen'); const c = d.h.cab(), s = c.seats[0]; Object.assign(d.K, { x: s.x, z: s.z + 0.25, yaw: 0, pitch: -0.45 }); const E = c.eyeStand; c.eyeStand = c.eyeSit + 0.12; dnu = foto(); c.eyeStand = E; } return [von, dnu];
  }, [id, voz]);
  await writeFile(`${kam}-${id}-von.jpg`, Buffer.from(u[0], 'base64')); if (u[1]) await writeFile(`${kam}-${id}-dnu.jpg`, Buffer.from(u[1], 'base64')); console.log(id);
}
console.log(chyby.length ? 'CHYBY ' + [...new Set(chyby)].join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
