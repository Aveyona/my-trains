// Skúšky častí náročnej misie na rozbehnutej hre: kontrolka bdelosti, štart kľúčom a poruchy podľa stavu.
// node tools/skusky/narocna.mjs 350 /tmp/obr bdelost    (alebo: start, poruchy, misia, kroky; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id, kam = '/tmp/narocna', co = 'bdelost'] = process.argv.slice(2);
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
{ const o = { hlavne: [], bocne: {} }; for (const n of ['misie-zaklad', 'misie-kroky']) { const d = JSON.parse(await readFile(`${R}/data/${n}.json`, 'utf8')); o.hlavne.push(...Object.entries(d.hlavne).map(([id, m]) => ({ id, ...m }))); Object.assign(o.bocne, d.bocne); } CFG.misie = { ...o, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 } }; }
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate((id) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 });
const SKUSKY = {
  /** snímky kontrolky z pohľadu sediaceho rušňovodiča na každé tlačidlo bdelosti a na rýchlomer, klik na tlačidlo */
  bdelost() {
    const M = MYTN, S = M.S, c = M.cab, C = M.cabCam.clone(), I = [], P = c.prvky.filter((q) => /^bdel/.test(q.id) || q.id === 'rychlo'); let n = 0; M.start.preskoc(); M.act.bdelost = () => n++; for (const q of P) if (q.id !== 'rychlo') M.prv.klik(q.id); S.bdel = 1; M.prist.krok(0.01);
    const s = c.seats[0]; C.fov = 40; C.updateProjectionMatrix(); for (const q of P) { C.position.set(s.x, c.eyeSit, s.z); C.lookAt(...q.p); C.updateMatrixWorld(); M.renderer.setRenderTarget(null); M.renderer.autoClear = true; M.renderer.render(c.scene, C); I.push(document.querySelector('.mt-cv').toDataURL('image/jpeg', 0.9).split(',')[1]); }
    const G = M.prist.bd.G; S.bdel = 0; M.prist.krok(0.01); return { v: { tlacidla: P.length - 1, kliky: n, svetiel: G.children.length, poVypnuti: G.visible }, I };
  },
  /** celý postup bez preskočenia po krokoch; hodiny sú posunuté, aby sa nečakalo naozaj */
  start() {
    const M = MYTN, S = M.S, st = M.start, m = M.depo.h.model(), X = st.q('[data-x]'), v = {}; let t = 0; const D = Date.now, t0 = D(); Date.now = () => t0 + t * 1000; v.kluc = MYTN.RUSNE.filter((r) => !r.start.some((k) => k.prvok === 'kluc') || !r.start.some((k) => k.druh === 'odchod')).map((r) => r.id);
    let h = []; st.zrus(); st.zacni(m, { bezPreskoc: true, hotovo: (s) => h.push(s) }); v.tlacidloSkryte = getComputedStyle(X).display === 'none'; st.preskoc(); X.click(); v.stalePrebieha = !!st.k; st.klik('kluc'); for (let i = 0; i < 4000 && st.k && st.k.druh !== 'odchod'; i++) { t += 0.1; if (st.k.druh === 'brzda') S.brake = 6; st.odp = 1; st.urob(); S.cyl = Math.min(2.4, S.cyl + 0.05); st.krok(0.1); }
    v.poslednyKrok = st.k && st.k.druh; v.sekund = +t.toFixed(1); t += 100; v.trvalo = st.trvalo; v.hotovo = h.join(); S.power = 1; S.brake = 0; st.krok(0.1); v.koniec = !st.k; v.trvaloPo = st.trvalo; st.zacni(m); v.tlacidloSpat = getComputedStyle(X).display !== 'none'; st.preskoc(); v.preskocene = !st.k; Date.now = D; return { v };
  },
  /** celá obtiažnosť napojená na misiu: štart, bdelosť, prekážky a poruchy v ľahkej, normálnej, náročnej a bez obtiažnosti */
  async misia() {
    const M = MYTN, S = M.S, B = M.bdelost, v = {}, O = M.online, ton = []; M.snd.bdelost = (n) => ton.push(n); O.cpPanel = () => {}; O.praca.drzi = () => false; const volal = []; O.api = async (b) => { volal.push(b); return { ms: b.ms }; };
    const cp = (ob, od = Date.now()) => ({ i: 1, body: [{ od, st: 0 }, { pr: od + 6e5, od: od + 6e5, st: 1 }], misia: { id: 7, ob } });
    for (const ob of ['', 'lahka', 'normalna', 'narocna']) { if (S.start) M.start.zrus(); O.cp = cp(ob); S.online = true; S.plne = 1; M.startuj(); const x = { start: !!S.start, preskocit: !M.start.q('[data-x]').hidden && !!S.start, svetla: S.light }; if (S.start) M.start.zrus();
      S.v = 20; S.power = 4; S.brake = 0; S.emerg = false; B.reset(); B.krok(0.1); const st = []; for (let t = 0; t < 45; t++) { B.krok(1); st.push(S.bdel || 0); if (S.emerg) { x.brzdi = t; break; } } x.stupne = [st.indexOf(1), st.indexOf(2)]; if (S.emerg) { S.emerg = false; S.brake = 0; B.krok(0.1); x.drziBrzdu = S.emerg; S.v = 0; B.krok(0.1); S.emerg = false; B.krok(0.1); x.poZastaveni = S.emerg; }
      v[ob || 'bez'] = x; }
    O.cp = cp('narocna'); S.v = 20; S.emerg = false; S.power = 4; S.brake = 0; B.reset(); B.krok(0.1); const T = (n) => { for (let i = 0; i < n; i++) B.krok(1); }; T(32); v.tlacidlo = !B.el.hidden && B.el.isConnected && B.el.getBoundingClientRect().width > 0; v.text = B.el.textContent; B.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); v.poDotyku = S.bdel; T(32); dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyZ', bubbles: true })); v.poKlavese = S.bdel; T(32); S.power = 5; B.krok(0.1); v.poTahu = S.bdel; v.ton = ton.join('');
    S.v = 0; O.cp = cp('narocna', Date.now() - 1e5); await O.nastartovane(80); v.posun = Math.round((O.cp.body[1].pr - Date.now()) / 1000); await O.nastartovane(80); v.volani = JSON.stringify(volal); O.cp = cp('narocna', Date.now() + 6e4); await O.nastartovane(30); v.predCasom = volal.length; O.cp = { ...cp('narocna', Date.now() - 9e5), gvd: 5 }; await O.nastartovane(5000); v.gvdStrop = O.cp.cakal;
    O.cp = cp('narocna'); S.v = 20; S.power = 4; B.reset(); B.krok(0.1); T(34); M.act.view(0); return { v, I: [] };
  },
  /** misia s krokmi: úlohy prídu po poradí podľa prejdenej trasy, bez ponuky; jedna sa nesplní; cieľ počká na úlohu, ktorá sa v ňom rieši */
  async kroky() {
    const M = MYTN, S = M.S, U = M.udal, O = M.online, v = { poradie: [], stavy: [] }, h = U.h; M.start.preskoc(); if (S.start) M.start.zrus(); O.api = async (b) => (b.akcia === 'udalost' ? { peniaze: 1, xp: 1, body: 1 } : b.akcia === 'hotovo' ? new Promise(() => {}) : {}); const now = Date.now(), L = ['xkytica', 'xkapela', 'xtorta1'].map((k) => ({ k, n: M.UDALOSTI[k].n, s: '' }));
    O.cp = { cislo: 'Os 1', ciel: 1, i: 1, body: [{ od: now, st: 0, zast: true }, { pr: now + 6e5, od: now + 6e5, st: 1, zast: true }], misia: { id: 7, ob: 'normalna', eur: 1, xp: 1, nazov: 'Skúška', kroky: { L, d: 30000 } } }; S.online = true; S.plne = 1; O.panel.hidden = false; h.zap = () => true; U.pred = () => [{ st: 5, d: 4000 }]; U.reset(); O.cpPanel(); v.panelNaZaciatku = O.panel.querySelector('.kro').innerText; const d0 = S.dist;
    const jed = (m) => { S.v = 20; S.dist += m; for (let i = 0; i < 50; i++) U.krok(1); }; S.v = 20; for (let i = 0; i < 100; i++) U.krok(1); v.predCasom = !!U.u; let n = 0;
    for (let i = 0; i < 40 && L.some((q) => !q.s); i++) { jed(1000); if (!U.u) continue; v.poradie.push(U.u.k + ' ' + Math.round((S.dist - d0) / 1000) + ' km ' + U.u.faza); U.kresli(1); if (!n) v.okno = U.el.innerText; if (n++ === 1) U.neuspech('skúška'); else { U.u.faza = 'stoji'; U.u.g = 0; await U.uspech(); } v.stavy.push(L.map((q) => q.s).join()); for (let j = 0; j < 12; j++) U.krok(1); }
    v.panelNaKonci = O.panel.querySelector('.kro').innerText; U.vyvolaj('dieta'); U.u.faza = 'stoji'; U.u.st = 1; O.cp.hotovo = 1; await O.dokonci(); v.cakaVCieli = O.cp.caka === 1 && !O.cp.misia.koniec; U.koniec('', ''); O.poriadokBezi(); await new Promise((r) => setTimeout(r, 50)); v.poDorieseni = O.cp.misia.koniec === 1; O.cp.misia.koniec = 0; O.cp.hotovo = 0; O.cpPanel(); return { v, I: [] };
  },
  /** žreb porúch podľa stavu: 2000 jázd po 20 km pre každé opotrebenie, bez kreslenia; potom každá porucha ložiska až do konca */
  poruchy() {
    const M = MYTN, S = M.S, P = M.poruchy, Z = M.zaned, h = P.h, v = {}; M.start.preskoc(); let ob = '', K = [M.depo.h.model().id], op = {}; const zap = h.zap, zz = Z.h.zap; h.zap = Z.h.zap = () => true; h.ob = Z.h.ob = () => ob; h.kody = Z.h.kody = () => K; const zac = P.zacni, zl = Z.zacni; let c = 0, D = {};
    P.zacni = function (d, F) { c++; const k = F ? F.join() : 'nahodna'; D[k] = (D[k] || 0) + 1; return true; }; Z.zacni = function () { c++; D.zanedbane = (D.zanedbane || 0) + 1; }; S.v = 20; S.run = true;
    window.MYTN_CONFIG.hrac.garaz = { vozidla: [], pozicane: [] }; const prijmi = Z.h.prijmi, stv = (kod, rusen, o) => prijmi({ kod, typ: kod, rusen, op: o, casti: [], poz: 1 });
    const jazdy = (o, stav, voz, N = 2000, km = 20) => { ob = o; K = voz ? [K[0], 'skuska'] : [K[0]]; stv(K[0], 1, stav); if (voz) stv('skuska', 0, voz); c = 0; D = {}; let max = 0; for (let j = 0; j < N; j++) { const a = c; P.reset(); Z.dal = 6; Z.km = 0; for (let i = 0; i < km * 5; i++) { P.krok(10); Z.krok(10); } max = Math.max(max, c - a); } return { poruch: +(c / N * 100).toFixed(1) + ' %', najviacZaJazdu: max, druhy: D }; };
    const s = (a, b, m, e) => [a * 100, b * 100, m * 100, e * 100, 0, 0, 0, 0, 0, 0, 0]; v.nova = jazdy('narocna', s(0, 0, 0, 0)); v.do20 = jazdy('narocna', s(19, 20, 18, 20)); v.motor40 = jazdy('narocna', s(5, 5, 40, 5)); v.vsetko55 = jazdy('narocna', s(55, 55, 55, 55)); v.motor100 = jazdy('narocna', s(0, 0, 100, 0)); v.vozenBrzdy50 = jazdy('narocna', s(0, 0, 0, 0), s(0, 50, 0, 0)); v.lahka = jazdy('lahka', s(99, 99, 99, 99)); v.normalna = jazdy('normalna', s(99, 99, 99, 99)); v.volna400km = jazdy('', s(0, 0, 0, 0), null, 200, 400); v.volnaZanedbana = jazdy('', s(0, 0, 100, 0), null, 500);
    P.zacni = zac; Z.zacni = zl; h.zap = () => false; ob = 'narocna'; P.reset(); S.v = 20; v.zaciatok = P.zacni(null, ['lozisko'], true); v.text = P.el.querySelector('p').textContent; P.krok(0.1); S.v = 10; P.krok(0.1); for (let i = 0; i < 300; i++) P.krok(0.1); S.v = 14; P.krok(0.1); S.v = 10; for (let i = 0; i < 390; i++) P.krok(0.1); v.predcasne = !P.d; for (let i = 0; i < 20; i++) P.krok(0.1); v.vyriesene = !P.d; h.zap = zap; Z.h.zap = zz; return { v };
  },
};
const o = await g.evaluate(`(${SKUSKY[co].toString().replace(/^(async )?\w+/, '$1function')})()`); console.log(id, JSON.stringify(o.v)); let n = 0; for (const i of o.I || []) await writeFile(`${kam}-${++n}.jpg`, Buffer.from(i, 'base64'));
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length ? 1 : 0;
