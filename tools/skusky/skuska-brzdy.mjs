// Skúška brzdy: či je jej stav vidno, či nezačne uprostred nakládky, či prejde celá a čo robí v troch obtiažnostiach.
// node tools/skusky/skuska-brzdy.mjs [rušne] [priečinok na obrázky]   (MOBIL=1 = dotykový telefón; VOZNE=ES,BPZ = iná súprava; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '163', kam = '/tmp/brzda'] = process.argv.slice(2);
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
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const { mkdirSync } = await import('node:fs'); mkdirSync(kam, { recursive: true }); let zle = 0;
for (const id of ids.split(',')) for (const ob of ['narocna', 'normalna', 'lahka']) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 100 });
  const v = await g.evaluate(async ({ ob, voz }) => {
    const M = MYTN, S = M.S, st = M.start, B = M.skBrzdy, E = B.el, P = [], T = (s) => { for (let i = 0; i < s * 10; i++) M.step(0.1); }, vid = (e) => !e.hidden && e.isConnected && getComputedStyle(e).display !== 'none'; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 60));
    M.online.api = async () => ({}); M.online.cpPanel = () => {}; M.online.poriadokBezi = () => {}; const Z = M.online.krok; M.online.krok = () => {}; M.online.praca.krok = () => {}; if (M.online.praca.nk) M.online.praca.nk.krok = () => {};
    B.reset(); M.vlak.set(voz, M.spec()); M.vlak.place(S.front); T(0.5); const pr = { typ: 'nakladka', stav: 0 };
    M.online.cp = { cislo: 'Pn 1', i: 1, ciel: 1, prace: [pr], body: [{ od: Date.now() + 6e6, st: S.stopped, povol: 0 }, { pr: Date.now() + 9e6, od: Date.now() + 9e6, st: 1 }], misia: { id: 7, ob } }; S.online = true; S.plne = true;
    // vlak pri nakládke, spustený rušeň čaká na rozjazd: presne tu bolo okno skúšky skryté
    st.zrus(); S.v = 0; S.power = 0; S.brake = 6; if (ob === 'narocna') { st.zacni(M.RUSNE.find((r) => r.id === M.depo.h.model().id), { bezPreskoc: true }); if (st.K.some((k) => /^(brzda|odchod|navestidlo|vysielacka)$/.test(k.druh))) P.push('počas nakládky má postup aj kroky na odchod'); let n = 0; while (st.k && n++ < 900) { if (!st.bezi) st.nap.k ? 0 : M.prv.klik(st.k.prvok); T(0.2); } if (st.k) P.push('spustenie viselo na ' + st.k.nazov); }
    B.treba(); S.brake = 6; T(12); if (B.f) P.push('skúška začala uprostred nakládky'); pr.stav = 1; T(0.3); const druha = !!st.k; if (ob === 'narocna') { if (!druha) P.push('po nakládke nezačala druhá časť'); let n = 0; while (st.k && st.k.druh !== 'odchod' && n++ < 900) { if (st.k.druh === "vysielacka" && st.bezi) st.odp = 1; if (!st.bezi) { if (st.k.druh === "brzda") S.brake = 6; else if (st.k.prvok) M.prv.klik(st.k.prvok); } T(0.2); } if (!st.k || st.k.druh !== 'odchod') P.push('druhá časť viselo na ' + (st.k && st.k.nazov)); }
    S.brake = 0; T(5); return { P, f: B.f, vid: vid(E), txt: E.innerText, postup: vid(st.el), startuje: M.S.start ? 1 : 0, tl: E.querySelectorAll('button').length, ruc: !st.r.hidden };
  }, { ob, voz: process.env.VOZNE ? process.env.VOZNE.split(',') : Array(11).fill('EAS') });
  if (ob === 'lahka') { if (v.f) v.P.push('v ľahkej skúška začala'); }
  else {
    if (v.f !== 'zabrzdi' || !v.vid) v.P.push('okno skúšky nevidno, fáza ' + v.f); if ((ob === 'narocna') === v.tl > 0) v.P.push('tlačidlá nesedia: ' + v.tl); if (v.postup) v.P.push('naraz vidno aj okno postupu');
    const foto = async (n) => { if (ob !== 'narocna') return; await g.evaluate(async () => { const M = MYTN; if (M.renderer) M.renderer.lenive = false; for (let i = 0; i < 4; i++) { M.step(0.01); M.draw(); await new Promise((r) => setTimeout(r, 30)); } }); await g.screenshot({ path: `${kam}/${id}-${n}${process.env.MOBIL ? '-mobil' : ''}.jpg`, type: 'jpeg', quality: 85 }); };
    await foto('1zabrzdi'); v.fazy = await g.evaluate(async (nar) => {
      const M = MYTN, S = M.S, B = M.skBrzdy, F = []; let t = 0, bol = 'zabrzdi', n = 0; if (nar) { S.power = 3; M.step(0.1); if (S.power) F.push('ťah počas skúšky nie je zablokovaný'); M.start.urob(); if (S.brake > 0) F.push('N zabrzdilo za hráča'); S.brake = 6; } else M.start.urob(); if (S.brake < 4) F.push('nezabrzdené');
      window.krokS = (kon) => { for (n = 0; n < 6000 && B.f && B.f !== kon; n++) { M.step(0.1); t += 0.1; if (B.f !== bol) { F.push(`${bol} ${t.toFixed(0)} s`); bol = B.f; t = 0; if (bol === 'odbrzdi') { if (nar) S.brake = 0; else M.start.urob(); } } } return F; }; window.stranaB = B.s; krokS('k1'); for (let i = 0; i < 250; i++) M.step(0.1); return 0; }, ob === 'narocna');
    await foto('2kontrola'); await g.evaluate(() => { krokS('k2'); for (let i = 0; i < 60; i++) MYTN.step(0.1); }); await foto('3spat'); v.fazy = await g.evaluate(() => krokS('dobre')); await foto('4dobre'); v.kon = await g.evaluate(() => MYTN.skBrzdy.el.innerText); v.fazy.push(await g.evaluate(() => (MYTN.skBrzdy.s === stranaB ? 'späť po tej istej strane' : 'späť po druhej strane'))+ ', 0 s'); if (!/V PORIADKU/i.test(v.kon)) v.P.push('skúška neskončila: ' + v.kon); if (v.fazy.some((q) => !/ s$/.test(q))) v.P.push(v.fazy.join(', '));
  }
  zle += v.P.length; console.log(id, ob, v.P.length ? 'CHYBY\n  ' + v.P.join('\n  ') : 'dobre', (v.fazy || []).join(', ')); if (v.P.length) console.log(JSON.stringify(v)); await g.evaluate(() => { MYTN.skBrzdy.reset(); MYTN.online.cp = null; MYTN.S.online = false; MYTN.start.zrus(); });
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb'); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
