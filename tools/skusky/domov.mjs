// Domáca stanica: štart hry, zmena na karte, návrat po jazde online, voľná jazda si stanicu nechá, úzky rozchod.
// node tools/skusky/domov.mjs /tmp/obr    (treba zostavenú hru a balík playwright). CAST=1, 2 alebo 3 spustí len časť (každá asi minútu). Posledný riadok je „bez chýb“ alebo zoznam chýb.
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/domov'; await mkdir(kam, { recursive: true });
const profil = { uroven: 1, xp: 40, peniaze: 1200, odznaky: [], misie: 0, km: 0, do: 100, od: 0, body: 0, zamky: {}, havarie: 0, zavinene: 0 }; let domov = '';
const karta = () => ({ meno: 'Skúška', foto: '', od: 0, profil, kariera: [], stat: { sek: 0, m: 0, max: 0, jazdy: 0, cheat: 0, cheatmax: 0, cheatm: 0, rus: {} }, hod: 0, druhy: {}, nacas: 0, misie: { zarobil: 0, zrusene: 0 }, trasy: [], caste: [], preteky: [] });
const CFG = () => ({ version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', depoSprava: { url: '/api/model', modely: {} }, misie: { hlavne: [], bocne: {}, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 } }, hrac: { id: 1, meno: 'Skúška', domov, nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil } });
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]), js = (v) => { o.setHeader('Content-Type', 'application/json'); o.end(JSON.stringify(v)); };
  if (u === '/api/sync') return js({ od: 1, hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [] });
  if (u === '/api/karta') { let t = ''; for await (const c of q) t += c; const d = JSON.parse(t || '{}'); if (d.domov) { domov = d.domov; return js({ domov }); } return js(d.karta ? karta() : { ok: true, op: {} }); }
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG())}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), zle = [], over = (ok, t) => { console.log(ok ? 'ok ' : 'ZLE', t); if (!ok) zle.push(t); };
const otvor = async (v) => { const g = await b.newPage(v); g.on('pageerror', (e) => over(0, String(e.stack || e).slice(0, 500))); await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo&&MYTN.S.ready&&MYTN.graf&&MYTN.online.m', null, { timeout: 180000, polling: 300 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; }); return g; };
const kde = (g) => g.evaluate(() => { const M = MYTN, S = M.online.st; return { st: S[M.sel.st].name, pole: document.querySelector('[data-m=st]').value, naSt: S[M.sel.st].on.some((o) => o.e === M.vlak.H.e) }; }), pripr = (g) => g.waitForFunction('MYTN.S.ready', null, { timeout: 120000, polling: 200 });
const zmen = async (g, t, m) => { await g.evaluate(() => document.querySelector('[data-m=karta]').click()); await g.waitForSelector('[data-domz]'); await g.click('[data-domz]'); await g.fill('.dom input', t); if (m) await g.screenshot({ path: `${kam}/${m}-hladanie.png` }); await g.press('.dom input', 'Enter'); await g.waitForSelector('[data-domz]', { timeout: 20000 }); if (m) await g.screenshot({ path: `${kam}/${m}-karta.png` }); };
const CAST = process.env.CAST || '1234'; let g, s;
if (CAST.includes('1')) {
g = await otvor({ viewport: { width: 1280, height: 800 } }); s = await kde(g); over(s.st === 'Liptovská Teplá' && s.pole === s.st, 'predvolená ' + JSON.stringify(s));
await zmen(g, 'zilina os', 'pc'); await pripr(g); s = await kde(g); const zil = s.st; over(/^Žilina/.test(zil) && domov === zil && s.pole === zil && s.naSt, 'zmena na karte presunie vlak ' + JSON.stringify([s, domov]));
await g.evaluate(() => { document.querySelector('.mt-karta [data-x]').click(); document.querySelector('nav [data-str=nast]').click(); document.querySelector('[data-kar=hra]').click(); }); over((await g.textContent('[data-m=domT]')) === zil, 'nastavenia ukazujú stanicu'); await g.screenshot({ path: `${kam}/pc-nastavenia.png` });
// voľná jazda z inej stanice: po opustení ostane zvolená
await g.evaluate(() => { const O = MYTN.online; O.h.choose(O.st.findIndex((q) => q.name === 'Vrútky')); }); await g.waitForTimeout(300); await pripr(g);
await g.evaluate(() => { document.querySelector('[data-m=rezim] [data-v=volna]').click(); document.querySelector('[data-m=go]').click(); }); over(await g.evaluate('MYTN.S.run'), 'voľná jazda beží'); await g.evaluate(() => document.querySelector('[data-m=leave]').click()); await pripr(g); s = await kde(g); over(s.st === 'Vrútky', 'po voľnej jazde ostáva zvolená stanica ' + s.st);
// Jazda online: ponuka z domácej
await g.evaluate(() => { document.querySelector('[data-m=rezim] [data-v=online]').click(); document.querySelector('[data-m=go]').click(); }); await g.waitForSelector('.jo .jz', { timeout: 60000 }); await pripr(g); s = await kde(g); over(s.st === zil && (await g.evaluate('MYTN.online.st[MYTN.online.vy.st].name')) === zil && s.naSt, 'Jazda online ponúka z domácej ' + JSON.stringify(s)); await g.screenshot({ path: `${kam}/pc-online.png` });
// jazda z inej stanice a návrat domov
await g.evaluate(async () => { const h = MYTN.online.h; document.querySelector('.mt-on').hidden = true; await h.dostan(MYTN.online.st.findIndex((q) => q.name === 'Vrútky')); await h.volnyStart([], true); }); s = await kde(g); over(s.st === 'Vrútky' && (await g.evaluate('MYTN.S.run')), 'online jazda z inej stanice ' + s.st);
await g.evaluate(() => MYTN.online.h.openMenu()); s = await kde(g); over(s.st === 'Vrútky', 'menu počas jazdy vlakom nehýbe');
await g.evaluate(() => document.querySelector('[data-m=leave]').click()); await pripr(g); s = await kde(g); over(s.st === zil && s.naSt && !(await g.evaluate('MYTN.S.run')), 'po online jazde je vlak doma ' + JSON.stringify(s)); over(domov === zil, 'domáca sa jazdou nezmenila');
await g.close(); }
// iný rozchod a telefón
if (CAST.includes('2')) {
domov = 'Starý Smokovec'; g = await otvor({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); s = await kde(g); const roz = await g.evaluate(() => [MYTN.online.st[MYTN.sel.st].rz, document.querySelector('[data-m=rusen]').value]); over(s.st === domov && s.naSt && roz[0] === 1000, 'úzkorozchodná domáca ' + JSON.stringify([s, roz]));
await zmen(g, 'cierny balog', 'tel'); await pripr(g); { s = await kde(g); const t = await g.textContent('.dom p'); over(s.st !== domov && s.naSt && t.includes(s.st) && domov === 'Čierny Balog', 'bez vozidla na úzke koľaje stojí vlak v najbližšej stanici ' + JSON.stringify([s, t])); } over(await g.evaluate(() => { const k = document.querySelector('.mt-karta .mt-card'); return k.scrollWidth <= k.clientWidth + 1; }), 'karta sa na telefón zmestí');
await g.close(); }
if (CAST.includes('3')) { domov = 'Zrušená stanica'; g = await otvor({ viewport: { width: 1280, height: 800 } }); s = await kde(g); over(s.st === 'Liptovská Teplá', 'neznáma stanica = predvolená'); }
// výjazd z depa (src/vyjazd.js) a domáca stanica: z depa sa začne v depe, jazda online potom ponúka znova z domácej
if (CAST.includes('4')) {
domov = 'Vrútky'; g = await otvor({ viewport: { width: 1280, height: 800 } }); await g.evaluate(async () => { const h = MYTN.online.h; await h.dostan(MYTN.online.st.findIndex((q) => q.name === 'Kraľovany')); await h.volnyStart([], true); }); await g.evaluate(() => { MYTN.online.h.openMenu(); document.querySelector('[data-m=leave]').click(); }); await pripr(g); s = await kde(g); over(s.st === 'Vrútky', 'pred depom je vlak doma ' + s.st);
await g.evaluate(() => MYTN.depo.h.vyraz({})); await pripr(g); await g.waitForTimeout(500); const D = () => g.evaluate(() => ({ depo: MYTN.vyj.volba && MYTN.vyj.depo && MYTN.vyj.depo.meno, dst: MYTN.vyj.depo && MYTN.online.st[MYTN.vyj.depo.st].name, st: MYTN.online.st[MYTN.sel.st].name })); let d = await D(); over(d.depo && d.dst === d.st, 'vlak je pri depe ' + JSON.stringify(d));
await g.evaluate(() => document.querySelector('[data-m=go]').click()); d = await g.evaluate(() => ({ ide: MYTN.S.run, st: MYTN.online.st[MYTN.sel.st].name, vedie: !!MYTN.vyj.vedie, hala: !!MYTN.vyj.vHale })); over(d.ide && d.hala, 'jazda začala v hale ' + JSON.stringify(d)); await g.evaluate(() => { MYTN.online.h.openMenu(); }); d = await g.evaluate(() => MYTN.online.st[MYTN.sel.st].name); await g.evaluate(() => document.querySelector('[data-m=leave]').click()); await pripr(g); s = await kde(g); over(s.st === d, 'po voľnej jazde z depa sa domov neskáče ' + s.st);
await g.evaluate(() => { document.querySelector('[data-m=rezim] [data-v=online]').click(); document.querySelector('[data-m=go]').click(); }); await g.waitForSelector('.jo .jz', { timeout: 60000 }); await pripr(g); s = await kde(g); over(s.st === 'Vrútky' && s.naSt && !(await g.evaluate(() => MYTN.vyj.volba)), 'Jazda online potom ponúka z domácej ' + JSON.stringify(s)); await g.close(); }
console.log(zle.length ? JSON.stringify(zle, null, 1) : 'bez chýb'); await b.close(); srv.close();
