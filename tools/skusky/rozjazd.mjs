// Nápoveda k rozjazdu (src/rozjazd.js): pokazí naraz všetko, čo môže vlak držať, a len podľa nápovedy ho rozbehne. Overí aj, kedy sa nápoveda ukázať nesmie.
// node tools/skusky/rozjazd.mjs [rušne] [priečinok na obrázky]   (MOBIL=1 = dotykový telefón; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '69muv,350', kam = '/tmp/rozjazd'] = process.argv.slice(2);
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
for (const id of ids.split(',')) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 }); await g.evaluate(() => document.querySelector('[data-m=go]').click());
  const v = await g.evaluate(async () => {
    const M = MYTN, S = M.S, st = M.start, N = st.nap, v = {}, E = st.el, P = M.prv.P, T = (s) => { for (let i = 0; i < s * 10; i++) M.step(0.1); }, vid = () => !E.hidden && getComputedStyle(E).display !== 'none' && E.isConnected, txt = () => (vid() ? E.querySelector('[data-n]').textContent : ''); const h = document.querySelector('.mt-pom'); if (h) h.parentNode.hidden = true;
    const cp = (ob, od = Date.now() - 1000) => ({ cislo: 'Os 1', i: 1, ciel: 1, body: [{ od, st: S.stopped, povol: od < Date.now() ? 1 : 0 }, { pr: od + 9e6, od: od + 9e6, st: 1 }], misia: { id: 7, ob } });
    v.postup = [vid(), !!S.start]; st.preskoc(); M.vlak.set([], M.spec()); /* bez vozňov, inak začne skúška brzdy s vlastným oknom */ M.online.api = async () => ({}); M.online.cpPanel = () => {}; M.online.poriadokBezi = () => {}; S.plne = 1; v.poPreskoceni = txt();
    // 1. nový hráč nerobí nič
    T(8); v.po8s = txt(); T(6); v.po14s = txt(); if (!v.po14s) v.preco = { mozno: N.mozno(), zamer: N.zamer(), stoj: N.stoj, t: N.t, cin: N.cin, v: S.v, vysiel: N.vysiel, okna: [...document.querySelectorAll('.mt-ud')].filter((e) => !e.hidden).map((e) => e.className + ' ' + e.textContent.slice(0, 60)) }; v.krizok = !st.r.hidden; const A = []; for (let i = 0; i < 12 && Math.abs(S.v) < 0.3; i++) { const t = txt(); if (t && A[A.length - 1] !== t) A.push(t); if (t) st.urob(); T(1.5); } v.necinny = A.join(' > '); v.ide = S.v > 0.1; T(3); v.zmizla = !vid();
    // 2. motor zhasne počas jazdy; jedno tlačidlo
    S.hv = false; S.power = 3; T(0.5); v.zaJazdy = txt(); st.urob(); T(1); v.motorBezi = S.hv; v.poStarte = txt();
    // 3. všetko pokazené naraz
    S.v = 0; S.power = 0; S.tract = 0; S.brake = 8; S.rev = 0; S.rucka = 1; S.pb = 5; S.vzd = 4; P.kompresor = 0; S.hv = false; if (M.spec().electric) { S.zb = 0; S.zbv = 0; } else P.cerpadlo = 0; T(1); v.zastavil = txt(); S.brake = 7; T(1); const B = []; for (let i = 0; i < 80 && Math.abs(S.v) < 0.3; i++) { const t = txt(); if (t && B[B.length - 1] !== t) B.push(t); st.urob(); T(1); } v.vsetko = B.join(' > '); v.rozbehol = Math.abs(S.v) > 0.1; if (!v.rozbehol) v.preco2 = [N.mozno(), S.vzd, S.pb, S.brake, S.power, S.tract, S.cyl, S.hv, M.prist.komp, M.prist.h.ot(), txt()];
    // 4. zámerné státie: čas odchodu ešte nenastal, po príchode do stanice hráč nič nerobí
    S.online = true; M.online.cp = cp('normalna', Date.now() + 6e5); S.v = 0; S.power = 0; S.brake = 5; M.online.cp.body[0].st = S.stopped = 0; N.nova(); T(25); v.predOdchodom = txt(); M.online.cp = cp('normalna'); N.nova(); N.vysiel = true; T(60); v.stojiZamerne = txt();
    // 5. náročná: radí, ale neurobí to za hráča; zavretie
    M.online.cp = cp('narocna'); S.hv = false; S.power = 1; T(2); v.narocna = [txt(), E.querySelector('[data-u]').hidden]; st.urob(); T(1); v.narocnaMotor = S.hv; E.querySelector('[data-x]').click(); T(2); v.poZavreti = txt(); S.online = false; M.online.cp = null;
    // 6. obrázok
    S.hv = false; S.zb = 1; S.zbv = 1; S.power = 0; S.brake = 0; S.v = 0; N.nova(); S.brake = 2; T(0.2); S.brake = 0; S.power = 2; T(1.5); M.draw(); return v;
  }); console.log(id, JSON.stringify(v, null, 1)); const { mkdirSync } = await import('node:fs'); mkdirSync(kam, { recursive: true }); await g.evaluate(async () => { const M = MYTN; for (let i = 0; i < 60; i++) { M.step(0.01); M.draw(); await new Promise((r) => setTimeout(r, 200)); if (i > 5 && !M.renderer.poslCaka) break; } }); await g.screenshot({ path: `${kam}/${id}${process.env.MOBIL ? '-mobil' : ''}.png` });
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb'); await b.close(); srv.close();
