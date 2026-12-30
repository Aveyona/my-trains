// Vlak prejde všetky stanice bez zastavenia: hláška, že k ďalšej stanici nevedie cesta, sa smie ukázať, len keď tade cesta naozaj nevedie.
// Používa sady misií ako karci-jazda.mjs (SADA, VOZIDLO, STANICA).
// node tools/skusky/presla-stanica.mjs hkarci1 [variácia]   RYCH=km/h
// OB=lahka jazda bez náhodných prekážok, SADA, VOZIDLO, STANICA, VSETKO=1 celý návod, LAD=sekundy priebežný výpis, ZAC=stanica bližšie k cieľu (kratšia jazda, overí koniec dlhej misie)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id = 'hkarci1', va = '0', kam = ''] = process.argv.slice(2), D = JSON.parse(await readFile(`${R}/data/misie-${process.env.SADA || 'karci'}.json`, 'utf8'));
if (process.env.ZAC) { D.hlavne[id].zac = process.env.ZAC; for (const q of D.hlavne[id].var || []) q.zac = ''; }
const misie = { hlavne: [{ id, ...D.hlavne[id] }], bocne: D.bocne, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 }, posl: {} };
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, misie, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; process.env.LAD && g.on('console', (m) => m.text().startsWith('LAD ') && console.error(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready', null, { timeout: 90000 });
const v = await g.evaluate(async ([id, va, voz, st0, LAD, OB, TYP, RYCH]) => {
  window.requestAnimationFrame = () => 0; const M = MYTN, S = M.S, O = M.online, A = M.act, v = { kroky: [], ulohy: [] }, cak = (ms) => new Promise((r) => setTimeout(r, ms)), hod = performance.now.bind(performance), h0 = hod(); await O.mapaP; await O.grafP; O.sync = async () => {}; const posl = [];
  let termin = 0; O.api = async (q) => { if (q.akcia === 'prijat') { termin = q.plan; v.prijate = { rus: q.rus, jazda: Math.round((q.plan - Date.now()) / 60000) + ' min' }; } if (q.akcia === 'hotovo') v.poTermine = Math.round((Date.now() - termin) / 60000) + ' min'; posl.push(q.akcia + (q.typ || q.co ? ' ' + (q.typ || q.co) : '')); return q.akcia === 'prijat' ? { id: 9, peniaze: 3000, xp: 300, ob: 'normalna' } : q.akcia === 'udalost' ? { peniaze: 0, xp: 60, body: 15 } : q.akcia === 'zrazka' ? { vina: 0, body: 0, eur: 0, xp: 0, L: [] } : q.akcia === 'hotovo' ? new Promise(() => {}) : {}; };
  if (voz) { const i = O.st.findIndex((x) => x.name === st0); O.h.sel.st = i; await O.h.dostan(i); O.h.rusenAko(voz); } v.predtym = O.h.rusen(); const card = O.h.karta(); await O.vstup(card); if (O.vyKarta !== card) O.vyKresli(card); if (TYP) card.querySelector(`[data-typ=${TYP}]`).click(); const B = [...card.querySelectorAll('[data-inde]')]; v.vPonuke = B.map((x) => x.innerText.replace(/\n+/g, ' | ')); if (!B[0]) return { ...v, chyba: 'misia nie je v ponuke iných staníc' }; B[0].click();
  let q = null; for (let i = 0; i < 60 && !q; i++) { O.vy.V = null; O.vy.M = null; O.vyKresli(card); q = O.vy.V.tu.find((x) => x.vl.id === id && (x.vl.va || 0) === +va); } if (!q) return { ...v, chyba: 'variácia sa nevylosovala' }; v.trasa = q.p.map((x) => O.meno(x.k >> 1)); v.rus = q.rus; v.km = +(q.d / 1000).toFixed(1); v.karta = card.innerText.split('\n').filter((x) => /elektr|Trvanie|min/i.test(x)).slice(0, 4);
  await O.vyStart(document.createElement('button'), { ...q, zac: O.vy.st, pridel: 1 }); for (let i = 0; i < 200 && !(O.cp && S.run && S.online); i++) await cak(100); if (!O.cp) return { ...v, chyba: 'jazda sa nezačala' }; if (OB && O.cp.misia) O.cp.misia.ob = OB; if (S.start) M.start.zrus(); M.start.preskoc(); v.model = O.h.rusen(); v.vozne = O.h.vlak.voz.length; v.rozchod = [M.spec().rozchod, M.net.edges[S.front.e].rz];
  M.skBrzdy.h.zap = () => false; let t = performance.now(), d = Date.now(), y0 = '', zas = 0, u0 = null, huk = 0; const d0 = d; performance.now = () => t; Date.now = () => d; const sek = () => Math.round((d - d0) / 1000);
  v.zmeny = []; let z0 = '';
  { const p = O.h.celo, i0 = O.cp.i, w = M.net.state; const st = new Map(w); O.h.celo = (x) => { const q = p(x); return { ...q, l: { ...q.l, d: -q.l.d } }; }; O.od2 = 0; for (let i = 0; i < 12; i++) O.vyhybky(O.cp, d += 3000); v.opacnymSmerom = O.cestaOk === false ? 'hláška je, správne' : 'CHYBA, hláška chýba'; O.h.celo = p; O.cp.i = i0; O.cestaOk = undefined; O.cestaZle = 0; w.clear(); for (const [k, x] of st) w.set(k, x); O.od2 = 0; }
  for (let i = 0; i < 90000 && O.cp && !O.cp.hotovo && !O.cp.preslo; i++) {
    t += 100; d += 100; S.over = 0; for (const q of O.cp.body) q.povol = 1; S.brake = 0; S.power = 0; S.v = RYCH / 3.6; M.step(0.1); if (i % 50 === 0) { M.net.load(M.center.x, M.center.z, 6000, () => 0).catch(() => {}); await cak(3); if (hod() - h0 > (+LAD || 500) * 1000) { v.cas = 'nestihlo sa'; break; } } const c = O.cp; if (!c || i % 5) continue;
    const b = c.body[c.i]; if (!b) break; const s = O.st[b.st], n = O.navodHtml().replace(/<[^>]+>/g, ' ').trim(), z = [O.meno(b.st), O.cestaOk === false, /nedostaneš|mení smer/.test(n)].join(); if (z !== z0) { z0 = z; v.zmeny.push(`${sek()}s ďalej ${O.meno(b.st)} ${b.zast ? 'zast' : 'cez'} ${Math.round(Math.hypot(s.x - M.center.x, s.z - M.center.z))} m, najbližšie ${Math.round(O.minD ?? -1)}, cesta ${O.cestaOk === false ? 'NIE' : 'áno'}: ${n}`); }
  }
  for (let i = 0; i < 40 && O.cp && O.cp.preslo; i++) { t += 100; d += 100; S.brake = 0; S.v = RYCH / 3.6; M.step(0.1); } v.zaCielom = O.cp && O.cp.preslo ? (O.cestaOk === false ? 'hláška je, správne' : 'CHYBA, hláška chýba') : '';
  v.preslo = !!(O.cp && O.cp.preslo); v.hotovo = !!(O.cp && O.cp.hotovo); v.trvalo = sek(); return v;
}, [id, va, process.env.VOZIDLO || '', process.env.STANICA || 'Vyšné Hágy', process.env.LAD, process.env.OB || '', { naklad: 'nakladny', servis: 'servis', rusen: 'nakladny' }[D.hlavne[id].druh], +process.env.RYCH || 40]).catch((e) => ({ chyba: String(e).slice(0, 600) }));
console.log(JSON.stringify(v, null, 1)); console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb v kóde'); await b.close(); srv.close();
