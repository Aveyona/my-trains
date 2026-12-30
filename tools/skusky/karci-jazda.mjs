// Celá Karčiho misia v hre: ponuka v inej stanici, požičaná elektráreň, tri úlohy, svetlo a návrat vlastného rušňa. Robot robí len to, čo píše návod.
// SADA=tatry VOZIDLO=425 skúša misie z data/misie-tatry.json, SADA=mikulas VOZIDLO=361 STANICA=Vrútky opravárske misie.
// node tools/skusky/karci-jazda.mjs hkarci1 [variácia 0–2] [priečinok na obrázok]   (treba zostavenú hru a playwright, asi 2 až 4 minúty)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [id = 'hkarci1', va = '0', kam = ''] = process.argv.slice(2), D = JSON.parse(await readFile(`${R}/data/misie-${process.env.SADA || 'karci'}.json`, 'utf8'));
const misie = { hlavne: [{ id, ...D.hlavne[id] }], bocne: D.bocne, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 }, posl: {} };
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, misie, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready', null, { timeout: 90000 });
const v = await g.evaluate(async ([id, va, voz, st0]) => {
  window.requestAnimationFrame = () => 0; const M = MYTN, S = M.S, O = M.online, A = M.act, v = { kroky: [], ulohy: [] }, cak = (ms) => new Promise((r) => setTimeout(r, ms)), hod = performance.now.bind(performance), h0 = hod(); await O.mapaP; await O.grafP; O.sync = async () => {}; const posl = [];
  O.api = async (q) => { posl.push(q.akcia + (q.typ ? ' ' + q.typ : '')); return q.akcia === 'prijat' ? { id: 9, peniaze: 3000, xp: 300, ob: 'normalna' } : q.akcia === 'udalost' ? { peniaze: 0, xp: 60, body: 15 } : q.akcia === 'hotovo' ? new Promise(() => {}) : {}; };
  if (voz) { const i = O.st.findIndex((x) => x.name === st0); O.h.sel.st = i; await O.h.dostan(i); O.h.rusenAko(voz); } v.predtym = O.h.rusen(); const card = O.h.karta(); await O.vstup(card); if (O.vyKarta !== card) O.vyKresli(card); const B = [...card.querySelectorAll('[data-inde]')]; v.vPonuke = B.map((x) => x.innerText.replace(/\n+/g, ' | ')); if (!B[0]) return { ...v, chyba: 'misia nie je v ponuke iných staníc' }; B[0].click();
  let q = null; for (let i = 0; i < 60 && !q; i++) { O.vy.V = null; O.vy.M = null; O.vyKresli(card); q = O.vy.V.tu.find((x) => x.vl.id === id && (x.vl.va || 0) === +va); } if (!q) return { ...v, chyba: 'variácia sa nevylosovala' }; v.trasa = q.p.map((x) => O.meno(x.k >> 1)); v.rus = q.rus; v.km = +(q.d / 1000).toFixed(1); v.karta = card.innerText.split('\n').filter((x) => /elektr|Trvanie|min/i.test(x)).slice(0, 4);
  await O.vyStart(document.createElement('button'), { ...q, zac: O.vy.st, pridel: 1 }); for (let i = 0; i < 200 && !(O.cp && S.run && S.online); i++) await cak(100); if (!O.cp) return { ...v, chyba: 'jazda sa nezačala' }; if (S.start) M.start.zrus(); M.start.preskoc(); v.model = O.h.rusen(); v.vozne = O.h.vlak.voz.length; v.rozchod = [M.spec().rozchod, M.net.edges[S.front.e].rz];
  M.skBrzdy.h.zap = () => false; let t = performance.now(), d = Date.now(), y0 = '', zas = 0, u0 = null; const d0 = d; performance.now = () => t; Date.now = () => d; const sek = () => Math.round((d - d0) / 1000);
  for (let i = 0; i < 40000 && O.cp && !(O.cp.misia && O.cp.misia.koniec); i++) {
    t += 100; d += 100; M.step(0.1); if (i % 50 === 0) { M.net.load(M.center.x, M.center.z, 6000, () => 0).catch(() => {}); await cak(3); } if (i % 50 === 0 || (O.cp.hotovo && i % 5 === 0)) { await cak(1); if (hod() - h0 > 380000) { v.cas = 'skúška sa nestihla dokončiť'; break; } }
    const U = M.udal, u = U.u; v.max = Math.max(v.max || 0, Math.round(Math.abs(S.v) * 3.6)); if (u && u !== u0) v.ulohy.push(`${sek()} s: ${u.k} ${u.kam}, o ${Math.round(u.d)} m, vlak ${Math.round(Math.abs(S.v) * 3.6)} km/h`); if (!u && u0 && U.vys) v.ulohy.push(`${sek()} s: ${U.vys.trieda} ${U.vys.text}`); u0 = u;
    if (i % 5) continue; O.tNv = 0; O.navodKresli(); const E = O.panel.querySelector('[data-nv] .teraz'), x = E ? E.innerText : '', y = x.replace(/[\d,:]+( k?m)?/g, '#'); if (y !== y0) { y0 = y; v.kroky.push(`${sek()}s ${Math.round(Math.abs(S.v) * 3.6)} km/h: ${x}`); }
    const k = Math.abs(S.v) * 3.6, lim = +(x.match(/ajviac (\d+)/) || [0, 0])[1]; if (/Prepni smer/.test(x)) A.rev(); else if (/\(X\)/.test(x)) A.emerg(); else if (/\(S\)/.test(x)) { if (i % 10 === 0 && (S.power || S.brake < 6)) A.down(); if (S.power) S.power = Math.max(0, S.power - 3); } else if (/\(W\)/.test(x)) { if (i % 10 === 0) A.up(); } else if (lim) { if (S.brake > 0.5) A.up(); else if (k < lim * 0.75 && S.power < 8 && i % 10 === 0) A.up(); else if (k > lim - 1 && S.power) A.down(); }
    zas = k < 0.2 ? zas + 1 : 0; if (zas > 1000) { v.zaseknuty = x; break; }
  }
  v.trvalo = sek(); v.hotovo = !O.cp || !!O.cp.hotovo; v.stavy = O.cp && O.cp.misia.kroky.L.map((q) => q.k + ' ' + q.s); for (let i = 0; i < 100; i++) { t += 100; d += 100; M.step(0.1); M.prud(t); } v.svetlo = M.prud && M.prud(); v.volania = posl.join(', '); M.snimka && M.snimka();
  O.stop(); O.h.koniecJazdy(); O.h.openMenu(); for (let i = 0; i < 100 && !S.ready; i++) await cak(100); v.potom = O.h.rusen(); return v;
}, [id, va, process.env.VOZIDLO || '', process.env.STANICA || 'Vyšné Hágy']).catch((e) => ({ chyba: String(e).slice(0, 600) }));
if (kam) { await g.screenshot({ path: `${kam}/${id}.png` }); await writeFile(`${kam}/${id}-${va}.json`, JSON.stringify(v, null, 1)); }
const ok = v.hotovo && v.stavy && v.stavy.every((q) => / ok$/.test(q)) && v.potom === v.predtym && !chyby.length; console.log(JSON.stringify({ ...v, kroky: v.kroky && v.kroky.length > 14 ? [...v.kroky.slice(0, 10), '…', ...v.kroky.slice(-4)] : v.kroky }, null, 1)); console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : ok ? 'v poriadku' : 'ZLE'); await b.close(); srv.close(); process.exitCode = ok ? 0 : 1;
