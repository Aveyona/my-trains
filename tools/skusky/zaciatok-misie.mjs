// Začiatok misie v stanici, kde stojí iný vlak: blokovať ho smie len živý hráč na jedinej voľnej koľaji. Vlak iného hráča je napodobnený, server skúša stan-vlak.php.
// node tools/skusky/zaciatok-misie.mjs   (treba zostavenú hru a playwright, asi minútu). Posledný riadok je „v poriadku“ alebo počet chýb.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..');
const D = async (s) => JSON.parse(await readFile(`${R}/data/misie-${s}.json`, 'utf8')).hlavne, K = await D('karci');
const misie = { hlavne: [{ id: 'hkarci1', mim: 1, ...K.hkarci1 }], bocne: {}, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 }, posl: {} };
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, misie, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 9, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox'] }), g = await b.newPage({ viewport: { width: 1280, height: 720 } }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready&&MYTN.online', null, { timeout: 90000 });
const V = await g.evaluate(async () => {
  window.requestAnimationFrame = () => 0; const M = MYTN, S = M.S, O = M.online, von = [], cak = (ms) => new Promise((r) => setTimeout(r, ms)); await O.mapaP; await O.grafP; let H = [], posl = [], tst = ''; O.sync = async () => { O.hraci = H.map((q) => ({ ...q, t: performance.now(), vek: 1 })); }; O.h.toast = (t) => { tst = t; };
  O.api = async (q) => { posl.push(q.akcia); return q.akcia === 'prijat' ? { id: 9, peniaze: 3000, xp: 300, ob: 'normalna' } : {}; };
  const spusti = async (id, st, hr, meno) => {
    if (O.cp) { O.cp = null; } if (S.run) O.h.koniecJazdy(); O.stop(); H = []; posl = []; tst = ''; const si = O.st.findIndex((x) => x.name === st), card = O.h.karta(); await O.vstup(card); O.vy.st = si; let q = null; for (let i = 0; i < 80 && !q; i++) { O.vy.V = null; O.vy.M = null; O.vy.typ = 'specialna'; O.vyKresli(card); q = O.vy.V && O.vy.V.tu.find((x) => x.vl && x.vl.id === id); } if (!q) { O.vy.typ = 'osobny'; for (let i = 0; i < 80 && !q; i++) { O.vy.V = null; O.vy.M = null; O.vyKresli(card); q = O.vy.V && O.vy.V.tu.find((x) => x.vl && x.vl.id === id); } }
    if (!q) return von.push([meno, 'misia nie je v ponuke']); H = hr || []; await O.sync(); const obs = !O.volna(si); O.vyKarta = card; await O.vyStart(document.createElement('button'), { ...q, zac: si, pridel: 1 }); for (let i = 0; i < 80 && !(O.cp && S.run && S.online) && !tst; i++) await cak(100);
    const ide = !!(O.cp && S.run && S.online), r = { ide, obs, e: ide ? S.front.e : 0, uvolni: posl.filter((x) => x === 'stanuvolni').length, prijat: posl.includes('prijat'), t: tst }; von.push([meno, r]); return r;
  };
  const poza = () => JSON.parse(JSON.stringify({ ...O.poza(), nec: 0 })), hrac = (d, x = {}, y = {}) => [{ id: 77, meno: 'Jano', rezim: 'online', ur: 1, ...x, d: { ...d, ...y } }];
  { const id = 'hkarci1', st = 'Vydrovo - Horný tábor';
    await spusti(id, st, null, 'nikto'); const d = poza(), kol = O.st.findIndex((x) => x.name === 'Vydrovo - Koliba'), s = O.st[kol];
    await spusti(id, st, hrac(d, {}, { x: s.lon / 1e7, y: s.lat / 1e7, e: 9999999, te: 9999999, P: [[9999999, 1]] }), 'vlak pri ďalšej zastávke');
    await spusti(id, st, hrac(d), 'živý hráč'); await spusti(id, st, hrac(d, {}, { nec: 400, rob: 0 }), 'opustený vlak'); await spusti(id, st, hrac(d, { tes: 1 }), 'skúšobný účet'); await spusti(id, st, hrac(d, { rezim: 'volne' }), 'voľná jazda');
    const si = O.st.findIndex((x) => x.name === st), vse = { P: M.net.stations[si].on.map((o) => [o.e, 1]), e: 9999999, te: 9999999 }; // všetky koľaje stanice
    await spusti(id, st, hrac(d, {}, vse), 'živý na všetkých'); await spusti(id, st, hrac(d, {}, { ...vse, nec: 400, rob: 0 }), 'opustený na všetkých'); await spusti(id, st, hrac(d, { tes: 1 }, vse), 'skúšobný na všetkých');
  }
  // stanica s viacerými koľajami: misia začne vedľa
  const vr = O.st.findIndex((x) => x.name === 'Vrútky'); H = []; await O.sync(); if (S.run) O.h.koniecJazdy(); O.cp = null; O.stop(); await O.h.dostan(vr); const d2 = await (async () => { await O.h.volnyStart(['B'], true); const z = poza(); return z; })(); H = hrac(d2); await O.sync(); O.h.koniecJazdy(); O.ukaz = 1; await O.h.volnyStart(['B'], true); von.push(['Vrútky, vedľajšia koľaj', { e: S.front.e, bolo: d2.e }]);
  return von;
}).catch((e) => [['pád', String(e.stack || e)]]);
await b.close(); srv.close(); const M = Object.fromEntries(V); let zle = chyby.length; const over = (n, ok) => { if (!ok) zle++; console.log(ok ? 'ok  ' : 'ZLE ', n, JSON.stringify(M[n])); }, i = (n) => M[n] || {}; if (M['pád']) { console.log(M['pád']); zle++; }
over('nikto', i('nikto').ide); over('vlak pri ďalšej zastávke', i('vlak pri ďalšej zastávke').ide && !i('vlak pri ďalšej zastávke').uvolni && !i('vlak pri ďalšej zastávke').obs);
{ const q = i('živý hráč'); over('živý hráč', q.ide ? q.e !== i('nikto').e && !q.uvolni : /Jano/.test(q.t) && !q.prijat && !q.uvolni); }
for (const n of ['opustený vlak', 'skúšobný účet']) over(n, i(n).ide && (i(n).uvolni === 1 || i(n).e !== i('nikto').e)); over('voľná jazda', i('voľná jazda').ide && !i('voľná jazda').uvolni); { const q = i('živý na všetkých'); over('živý na všetkých', !q.ide && /Jano/.test(q.t) && !q.prijat && !q.uvolni); } for (const n of ['opustený na všetkých', 'skúšobný na všetkých']) over(n, i(n).ide && i(n).uvolni === 1); over('Vrútky, vedľajšia koľaj', i('Vrútky, vedľajšia koľaj').e !== i('Vrútky, vedľajšia koľaj').bolo && i('Vrútky, vedľajšia koľaj').e > 0);
if (chyby.length) console.log(chyby.join('\n')); console.log(zle ? 'chýb ' + zle : 'v poriadku'); process.exitCode = zle ? 1 : 0;
