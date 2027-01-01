// Kvapky dažďa na sklách: či plochy s kvapkami (src/stierace.js, cab.celo) sedia s otvormi okien na oboch stanovištiach každého vozidla. Hľadá steny hneď za kvapkami.
// node tools/skusky/kvapky.mjs [350,363] [/tmp/obr]   bez zoznamu všetky; s cestou uloží snímku s kvapkami; DIEL=0/3 len každé tretie vozidlo; PRAH=0.2 podiel kvapiek na stene, od ktorého je to chyba
//   Treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '', kam] = process.argv.slice(2), KUPA = ['elektraren', '3202', '4751', 'u37', 't47', 'banik', 'drezina'];
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
CFG.hrac.garaz = { vozidla: KUPA.map((id) => ({ kod: id + 'q1', typ: id, rusen: 1, cena: 1, op: Array(11).fill(0), casti: [], oprava: 0, d: {} })), pozicane: [], supravy: [], ceny: {}, vykup: 0.7 };
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });

const vsetky = await g.evaluate(() => { window.requestAnimationFrame = () => 0; const d = MYTN.depo; if (!d.scene) d.postav(); d.otvor(); if (d.pesi) d.pesi.on = false; return MYTN.RUSNE.map((r) => r.id); });
const [dI, dN] = (process.env.DIEL || '0/1').split('/').map(Number), PRAH = +(process.env.PRAH || 0.2); let zle = 0, spolu = 0;
for (const id of ids ? ids.split(',') : vsetky.filter((x, i) => i % dN === dI)) {
  const konce = await g.evaluate(([id, K]) => { const d = MYTN.depo; d.vystav({ r: 1, id: K.includes(id) ? id + 'q1' : id }); d.krok(0.016); d.vstup('rusen'); return d.h.cab().seats.length > 1 ? 2 : 1; }, [id, KUPA]);
  for (let e = 0; e < konce; e++) {
    const o = await g.evaluate(([e, snim]) => {
      const d = MYTN.depo, T = MYTN.stierace.T, c = d.h.cab(); if (e) d.druhe(); const s = c.seats[e] || c.seats[0], E = c.eyeStand; c.eyeStand = c.eyeSit; d.kresli(); Object.assign(d.K, { x: s.x, z: s.z, yaw: s.yaw, pitch: 0 }); d.kresli(); c.eyeStand = E; if (!c.__sk) c.__sk = new MYTN.stier.constructor(c); c.scene.updateMatrixWorld(true);
      const oko = d.h.cabCam.getWorldPosition(new T.Vector3()), M = [], P = []; c.scene.traverseVisible((m) => { if (!m.isMesh || !m.geometry.attributes.position) return; if (m.geometry.attributes.sw) return P.push(m); const q = [m.material].flat()[0]; if (!q.isShaderMaterial && !q.transparent) M.push(m); });
      const f = new T.Vector3(-Math.sin(s.yaw), 0, -Math.cos(s.yaw)), ray = new T.Raycaster(), L = [], a = new T.Vector3(), b = new T.Vector3(), p = new T.Vector3(), tr = M.map((m) => { m.updateMatrixWorld(); if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); return m; });
      for (const m of P) { const po = m.geometry.attributes.position, V = [0, 1, 2, 3].map((i) => new T.Vector3().fromBufferAttribute(po, i).applyMatrix4(m.matrixWorld)), st = V[0].clone().add(V[2]).multiplyScalar(0.5); if (st.clone().sub(oko).dot(f) < 0.05) continue; /* sklo za chrbtom */ let n = 0, stena = 0, pred = 0, N = 9, D = [], mapa = ''; for (let j = N - 1; j >= 0; j--) { for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, v = (j + 0.5) / N; a.lerpVectors(V[0], V[1], u); b.lerpVectors(V[3], V[2], u); p.lerpVectors(a, b, v); const l = p.distanceTo(oko); ray.set(oko, p.clone().sub(oko).normalize()); ray.near = 0.02; ray.far = l + 0.9; const h = ray.intersectObjects(tr, false)[0]; n++; if (!h) mapa += '.'; else if (h.distance < l - 0.004) { pred++; mapa += '-'; } else { stena++; mapa += '#'; D.push(h.distance - l); } } mapa += '/'; } L.push({ x: [V[0].x, V[1].x].map((q) => +q.toFixed(2)), z: +st.z.toFixed(2), y: +st.y.toFixed(2), stena: stena / n, pred: pred / n, d: D.length ? +D.sort((q, w) => q - w)[D.length >> 1].toFixed(3) : 0, mapa }); }
      if (snim) { for (let i = 0; i < 40; i++) c.__sk.update(0.5, 0, 1, 0, 1, new T.Color(1, 1, 1)); c.eyeStand = c.eyeSit; d.kresli(); c.eyeStand = E; }
      return L;
    }, [e, !!kam]);
    if (kam) await g.screenshot({ path: path.join(kam, `${id}-${e + 1}.jpg`), type: 'jpeg', quality: 80 });
    const V = o.filter((q) => q.stena >= PRAH && !(id === '3202' && !e)) /* pred oknom 320.2 je hneď pancier kotla */; spolu++; if (V.length) zle++; console.log(`${V.length ? '✗' : '✓'} ${id} stanovište ${e + 1}: ${o.map((q) => `sklo x ${q.x.join(' až ')} z ${q.z}: na stene ${Math.round(q.stena * 100)} % (${q.d} m), zakryté ${Math.round(q.pred * 100)} %`).join('; ') || 'bez skla'}`); if (process.env.MAPA) for (const q of o) console.log('    ' + q.mapa.split('/').join('\n    '));
  }
}
console.log(chyby.length ? 'CHYBY ' + [...new Set(chyby)].slice(0, 3).join(' | ') : 'bez chýb'); console.log(`${spolu} stanovíšť, ${zle} zle`); await b.close(); srv.close(); process.exit(zle || chyby.length ? 1 : 0);
