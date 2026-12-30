// Sedí označenie prvkov v postupoch s kabínou? Pre každé vozidlo a obe stanovištia: má každý krok svoj prvok, trafí ho klik do stredu krúžku a splní krok?
// Nakreslí aj výrezy kabíny s krúžkom, aby sa dalo okom skontrolovať, že na tom mieste prvok naozaj je.
// node tools/skusky/oznacenie.mjs [350,383 alebo vsetky] /tmp/obr   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču, FOV = priblíženie, DIEL = veľkosť výrezu)
// PRVOK=piesok = namiesto štartu overí len tento prvok na každom rušni
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = 'vsetky', kam = ''] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 480, height: 480 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const vs = await g.evaluate(() => MYTN.RUSNE.map((r) => r.id)), Z = ids === 'vsetky' ? vs : ids.split(','); let zle = 0;
for (const id of Z) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); if (![...a.options].some((o) => o.value === id)) a.add(new Option(id, id)); /* aj vozidlá, ktoré sa dajú len získať */ a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 100 });
  const v = await g.evaluate(async ([id, obr, fovv, W, prv]) => {
    const M = MYTN; if (!M.S.run) document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 30)); const S = M.S, c = M.cab, C = M.cabCam, st = M.start, m = M.RUSNE.find((r) => r.id === id), P = [], O = document.createElement('canvas'), K = prv ? [{ nazov: prv, prvok: prv, druh: 'len' }] : m.start || []; S.view = 0; S.run = true;
    if (M.depo.h.model().id !== id) return { P: ['rušeň sa nevymenil'] }; O.width = W * K.length || 1; O.height = W; const o = O.getContext('2d'), v3 = M.stierace.T.Vector3, al = (q) => (q === 'mikro' || q === 'telefon' ? 'vysiel' : q);
    if (obr && c.panel) try { c.panel({ v: 0, lim: 80, km: Math.random() * 90, ciel: 900, kv: 3, hv: true, vk: 1, osv: 2, sed: 0, i1: 0, ia: 0, ib: 0, kn: 0, pipe: 5, cyl: 1.6, vzd: 8.6, ot: 600, voda: 70, olej: 4, olejt: 60, palivo: 0.8, time: '12:00', dir: 'VPRED', st: 'Liptovská Teplá', sd: '1,2 km', nl: '', sw: '', gr: '', over: false }, 0); } catch (e) { P.push('panel ' + e.message); } const fov = C.fov; for (const sit of c.seats.length > 1 ? [0, 1] : [0]) { S.sit = sit; S.flip = sit ? -1 : 1; const s = c.seats[sit]; if (c.dvojity && c.nastavSek) c.nastavSek(sit); c.scene.updateMatrixWorld(true);
      st.zrus(); st.zacni(m); for (let i = 0; i < K.length; i++) { const k = K[i], pr = k.druh === 'odchod' ? 'tah' : k.prvok; if (!pr) { if (!/^(navestidlo|cakaj)$/.test(k.druh)) P.push(`${sit} ${k.nazov}: krok bez prvku`); continue; } const p = M.prv.miesto(pr, new v3()); if (!p) { P.push(`${sit} ${k.nazov}: kabína nemá prvok ${pr}`); continue; }
        C.fov = +fovv; C.aspect = 1; C.updateProjectionMatrix(); C.position.set(s.x, c.eyeSit, s.z); C.lookAt(p); C.updateMatrixWorld(true); const id2 = M.prv.najdi(0, 0), d = C.position.distanceTo(p); if (al(id2) !== al(pr)) P.push(`${sit} ${k.nazov}: v krúžku je ${id2}, má byť ${pr}`); if (d > 2.3) P.push(`${sit} ${k.nazov}: ďaleko ${d.toFixed(2)} m`);
        st.i = i; st.bezi = false; st.t = 0; if (!prv && k.druh !== 'odchod') { const br = S.brake; M.prv.klik(id2 || pr); if (!(st.bezi || st.i > i || (k.druh === 'brzda' && S.brake > br))) P.push(`${sit} ${k.nazov}: klik na ${id2} krok nespustí`); S.brake = 4; }
        if (obr && !sit) { c.hemi.intensity = 6; M.renderer.lenive = false; M.renderer.setRenderTarget(null); M.renderer.autoClear = true; M.renderer.render(c.scene, C); o.drawImage(M.renderer.domElement, i * W, 0, W - 2, W - 2); o.strokeStyle = '#ffb02a'; o.lineWidth = 2; o.beginPath(); o.arc(i * W + W / 2 - 1, W / 2 - 1, 22, 0, 7); o.stroke(); o.fillStyle = '#000a'; o.fillRect(i * W, 0, W - 2, 16); o.fillStyle = '#fff'; o.font = '12px sans-serif'; o.fillText(`${id} ${pr}: ${k.nazov}`, i * W + 3, 12); }
      } }
    C.fov = fov; C.updateProjectionMatrix(); st.zrus(); S.sit = 0;
    // celý postup len klikmi na prvky, so skutočnou fyzikou: neostane niektorý krok visieť?
    S.v = 0; st.zacni(m, { bezPreskoc: true }); let bol = -1, tk = 0, T = 0; for (let n = 0; n < 9000 && st.k; n++) { if (st.i !== bol) { bol = st.i; tk = 0; } const k = st.k, pr = k.prvok; if (tk > 60) { P.push(`krok „${k.nazov}“ ostal visieť`); break; } if (n % 10 === 0) { if (k.druh === 'odchod') { if (S.brake > 0) M.prv.klik('brzda', -1); else if (S.power < 4) M.prv.klik('tah'); } else if (!st.bezi && pr && !(k.druh === 'brzda' && S.brake >= 6)) M.prv.klik(pr); if (k.druh === 'vysielacka' && st.bezi) st.odp = 1; } M.physics(0.05); st.krok(0.05); M.prist.krok(0.05); tk += 0.05; T += 0.05; } const trva = Math.round(T); S.power = 0; S.v = 0; S.brake = 10; S.flip = 1; S.flip = 1; if (c.dvojity && c.nastavSek) c.nastavSek(0); c.scene.updateMatrixWorld(true); const posun = Object.entries(c.paky || { brzda: [1.05, 2.62, -7.42], tah: [0.682, 2.6, -7.28], smer: [0.207, 2.6, -7.305] }).map(([k, q]) => k + ' ' + Math.round(new v3(...q).distanceTo(M.prv.miesto(k, new v3())) * 100)).join(', '); const ma = (q) => !!M.prv.miesto(q), el = m.spec.electric; return { P, trva, posun, rozjazd: [...(el ? ['zberac', 'hvzap'] : ['cerpadlo', 'motorzap']), 'rucka', 'kompresor', 'pbrzda'].filter((q) => !ma(q)), I: obr ? O.toDataURL('image/jpeg', 0.85).split(',')[1] : '' };
  }, [id, !!kam, process.env.FOV || 26, +(process.env.DIEL || 190), process.env.PRVOK || '']);
  if (v.I) await writeFile(`${kam}-${id}.jpg`, Buffer.from(v.I, 'base64')); zle += v.P.length; console.log(id, v.P.length ? 'CHYBY\n  ' + v.P.join('\n  ') : 'dobre', (v.rozjazd || []).length ? '(v kabíne nie je: ' + v.rozjazd.join(', ') + ')' : '', 'stred páky od miesta zapísaného v modeli v cm: ' + v.posun + '; celý postup klikmi ' + v.trva + ' s');
}
console.log(chyby.length ? 'CHYBY JS ' + [...new Set(chyby)].join('\n') : 'bez chýb JS', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
