// Koľajový plán stanice: hra v prehliadači s napodobeným serverom premávky (skutočná trieda Kolajisko), snímky na počítači a mobile.
// CHROME=… node tools/skusky/plan.mjs "Ružomberok" [HH:MM:SS]   (treba zostavenú hru; snímky idú do VYSTUP, predvolene /tmp/skusky)
import http from 'node:http';
import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [, , ST = 'Ružomberok', CAS = '08:58:00'] = process.argv, V = process.env.VYSTUP || '/tmp/skusky'; mkdirSync(V, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 9, xp: 6000, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 1280, height: 720 }, hasTouch: true }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
await g.evaluate(async ([ST, CAS]) => {
  const t0 = Date.parse('2026-12-30T' + CAS + '+01:00'), p0 = performance.now(); Date.now = () => t0 + performance.now() - p0; window.requestAnimationFrame = () => 0; MYTN.stop = true;
  const { Kolajisko } = await import('/server/premavka/kolajisko.mjs'), O = MYTN.online, st = O.st.findIndex((s) => s.name === ST); if (st < 0) throw new Error('niet stanice ' + ST);
  const K = new Kolajisko([], { stoji: () => 0, posli: () => 0, posliDis: (d) => O.kol.sprava(d), vsetkym: (d) => O.kol.sprava(JSON.parse(JSON.stringify(d))) }); K.vypravca(1); window.K = K; window.poslane = [];
  O.h.spojenie = () => ({ prihl: 1, posli: (d) => { window.poslane.push(d); if (d.k === 'vyp') K.prikaz(1, d); return true; } }); O.h.riadZam = () => ''; O.sync = async () => 0; O.zapis = () => 0; O.graf.trate = MYTN.ai.trate; O.graf.zmena = true; O.graf.dnes(); O.dispecer = { id: 1, meno: 'Skuska', ur: 9 }; O.map.hidden = false; O.prepni(true); O.vyberStan(st); await O.plan.otvor(st); O.plan.kresli();
}, [ST, CAS]);
const snim = async (n) => { await g.waitForTimeout(300); await g.screenshot({ path: `${V}/plan-${n}.png`, timeout: 60000 }); }, chyba = (ok, t) => { console.log((ok ? 'OK  ' : 'ZLE ') + t); if (!ok) chyby.push(t); };
await snim('pocitac');
if (ST === 'Ružomberok') { // celá cesta ťuknutím, zámky a návrat k automatike
  const koniec = (ref) => g.evaluate((ref) => { const P = MYTN.online.plan, q = P.D.G.find((x) => x.ref === ref), k = P.D.K.find((x) => x.e === q.e), r = P.cv.getBoundingClientRect(), b = k.P.filter(Boolean).map((x) => P.px(x)).filter(([x]) => x > 20 && x < r.width - 20), m = b[b.length >> 1]; return [m[0] + r.left, m[1] + r.top]; }, ref), tuk = async (ref) => { const [x, y] = await koniec(ref); await g.mouse.click(x, y); };
  const st = () => g.evaluate(() => { const p = MYTN.online.plan; return { C: p.cesty.C.map((c) => ({ V: c.V, z: c.z })), nav: p.nav && { zle: p.nav.zle, popis: p.nav.popis }, K: [...K.V].map(([k, v]) => [k, v[0]]) }; });
  await g.evaluate(() => { MYTN.online.graf.poloha = () => null; MYTN.online.plan.vC = null; }); // bez automatických vlakov, aby výsledok nezávisel od času
  await tuk('S6'); await tuk('1L'); let s = await st(); chyba(s.nav && !s.nav.zle, 'cesta zo 6. koľaje sa našla: ' + (s.nav && s.nav.popis)); await snim('vyber'); await g.click('[data-p=postav]'); await g.waitForTimeout(3500); s = await st(); const M = new Map(s.K); chyba(s.C.length === 1 && s.C[0].V.length > 1 && s.C[0].V.every(([k, c, p]) => (M.has(k) ? M.get(k) : p) === c), 'všetky výhybky cesty sú prestavené, spolu ' + (s.C[0] || { V: [] }).V.length); await snim('postavena');
  chyba(/postavenej ceste/.test(await g.evaluate(() => { const P = MYTN.online.plan, [k, c] = P.cesty.C[0].V[0], l = P.LK.get(k); return P.cesty.prehod(k, l.find((q) => q >> 1 !== c) >> 1); })), 'výhybka v postavenej ceste sa neprestaví');
  await tuk('S1'); await tuk('1L'); s = await st(); chyba(s.nav && /Križuje/.test(s.nav.zle), 'križujúca cesta sa nepostaví'); await g.click('[data-p=nic]');
  const pred = await g.evaluate(() => MYTN.online.plan.cesty.C[0].V); await g.evaluate(() => { MYTN.online.plan.cesty.C[0].do = 0; }); await g.waitForTimeout(2500); s = await st(); const N = new Map(s.K); chyba(!s.C.length && pred.every(([k, c, p]) => (N.has(k) ? N.get(k) : p) === p), 'po uplynutí času sú výhybky v pôvodnej polohe');
  await g.evaluate(() => { const P = MYTN.online.plan, e = P.D.G.find((x) => x.ref === 'S6').e; MYTN.online.kol.sprava({ k: 'drzi', H: { 7: { z: [[e, 1]], n: 1, b: null } } }); P.vC = null; });
  await tuk('1L'); await tuk('S6'); s = await st(); chyba(s.nav && /pridelenú/.test(s.nav.zle), 'na koľaj obsadenú hráčom sa cesta nepostaví: ' + (s.nav ? s.nav.zle : 'niet cesty')); await g.evaluate(() => { const P = MYTN.online.plan; P.od = P.nav = null; MYTN.online.kol.sprava({ k: 'drzi', H: { 7: null } }); });
  const po = await g.evaluate(async () => { const P = MYTN.online.plan, v = P.D.V[0], c = P.ciel(v), i = (c + 1) % v.l.length; P.vC = null; const z = P.cesty.prehod(v.key, v.l[i] >> 1); await new Promise((r) => setTimeout(r, 700)); const a = P.ciel(v); MYTN.online.zavri(false); return { z, a, i, c, spat: K.V.get(v.key)[0] === v.l[c] >> 1, tk: P.tk }; }); chyba(!po.z && po.a === po.i, 'jedna výhybka sa prestaví'); chyba(po.spat, 'po zatvorení mapy sa výhybka vráti'); await g.waitForTimeout(500); chyba(!(await g.evaluate(() => MYTN.online.plan.tk)), 'po zatvorení nič nebeží');
}
if (process.env.KROKY) await (await import(path.resolve(process.env.KROKY))).default(g, snim, chyba); // vlastné kroky navyše
await g.setViewportSize({ width: 390, height: 780 }); await g.evaluate(async (ST) => { const O = MYTN.online; O.map.hidden = false; O.prepni(true); const i = O.st.findIndex((s) => s.name === ST); O.vyberStan(i); await O.plan.otvor(i); O.kresli(); }, ST); await snim('mobil');
console.log(await g.evaluate(() => { const D = MYTN.online.plan.D; return D && { kolaje: D.K.length, vyhybky: D.V.length }; }), chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); if (chyby.length) process.exitCode = 1;
