// Misie cez vysielačku v hre: každá sa ponúkne, prijme a prejde správne aj nesprávne. Vlaky oproti a rýchlik sú napodobnené, trať a krajina skutočné.
// CHROME=/opt/pw-browsers/chromium node tools/skusky/radio-misie.mjs [priečinok na obrázky]   (balík playwright a zostavená hra); K=pes,foto len niektoré, ST=stanica, kde sa začína, P=1 = ako často sa nájde skutočný vlak
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2]; if (kam) await mkdir(kam, { recursive: true });
let zle = 0; const over = (co, ok, x = '') => { if (!ok) zle++; console.log(ok ? 'ok  ' : 'ZLE ', co, x); }, T = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG={version:"t",test:1,track:"/assets/siet/",trackVer:"",okolia:{},supravy:null,modely:{},grafikon:"/assets/grafikon.json",trate:"/assets/trate.json"}</script><script src=/assets/trains.js></script>'); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 1000, height: 600 } }); g.on('pageerror', (e) => over('chyba v hre', false, String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 300 });
await g.evaluate((st) => { const M = MYTN, i = M.net.stations.findIndex((q) => q.name === st); Object.assign(M.pocasie.volba, { rok: 'leto', typ: 'jasno' }); M.pocasie.a = null; M.S.ready = false; M.sel.st = i; M.goTo(i, true); }, process.env.ST || 'Šaľa'); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 200 }); await g.evaluate(() => MYTN.go()); await g.waitForFunction('MYTN.S.run', null, { timeout: 20000 });
await g.evaluate(async () => {
  window.requestAnimationFrame = () => 0; document.querySelectorAll('.mt-help').forEach((e) => { e.hidden = true; }); const M = MYTN, U = M.udal, R = M.radioM; M.setHour(13); U.h.api = async (b) => { (window.__api = window.__api || []).push(b.akcia + ':' + b.typ); return { peniaze: 1, xp: 1, body: 1 }; }; U.h.zap = () => false; window.__huk = 0; R.h.huka = M.trat.h.huka = () => !!window.__huk; R.h.prsi = () => false;
  for (let i = 0; i < 60; i++) { M.S.v = 0; M.step(0.05); await new Promise((r) => setTimeout(r, 20)); } window.__zac = { P: M.vlak.P.map((p) => ({ ...p })), e: M.S.front.e, s: M.S.front.s, d: M.S.front.d };
  /** ide rýchlosťou v(s, u), kým udalosť neskončí; robi = čo robí rušňovodič */
  window.__jazda = async (k, v, robi, max = 900) => { const S = M.S; R.zrus(); U.reset(); window.__huk = 0; S.light = 1; const Z = window.__zac; M.vlak.zPolohy({ P: Z.P.map((p) => [p.e, p.d]), e: Z.e, s: Z.s, d: Z.d }); M.locs(); S.v = 15; S.stopped = -1; M.info(); M.step(0.05); if (!U.vyvolaj(k)) return { nic: 1 }; const pon = U.el.textContent; if (!U.volba(0)) return { nic: 2 }; let t = 0, tl = '', X = []; const txt = new Set(); while (U.u && t < max) { const u = U.u, s = u.sc; if (s && s.otazka) { tl = s.otazka.tl.join('/'); } robi && robi(s, u, U, t); if (!U.u) break; if (s && s.txt) txt.add(s.txt.replace(/\d[\d,]*/g, '#')); const cv = typeof v === 'function' ? v(s, u, t) : v; S.power = 0; S.brake = 0; S.emerg = window.__em ? true : false; S.v = cv; const dt = 0.1; if (Math.round(t * 10) % 60 === 0) M.step(dt); else { S.v = cv; M.physics(dt); M.locs(); M.info(); R.krok(dt); U.krok(dt); } S.v = cv; t += dt; if (Math.round(t * 10) % 40 === 0) await new Promise((r) => setTimeout(r, 1)); } await new Promise((r) => setTimeout(r, 5)); const w = U.vys; return { pon, t: Math.round(t), tl, tr: w && w.trieda, text: w && w.text, odm: w && w.odm, txt: [...txt] }; };
});
if (process.env.P) { // ako často sa pri skutočnom poriadku nájde vlak oproti a rýchlik na predbehnutie
  const r = await g.evaluate(async () => { const M = MYTN, R = M.radioM, N0 = Date.now, d0 = new Date(N0()); d0.setHours(5, 0, 0, 0); const graf = M.graf; if (!graf) return 'poriadok nie je načítaný'; graf.trate = graf.trate || M.ai.trate; R.h.graf = () => graf; R.h.moj = () => 0; M.S.v = 20; M.info(); let a = 0, b = 0, n = 0, naj = 0; const u = []; for (let t = 0; t < 17 * 60; t += 20) { Date.now = () => d0.getTime() + t * 60000; const t0 = performance.now(), x = R.oproti(), y = R.z_rychlik(); naj = Math.max(naj, performance.now() - t0); n++; if (x) { a++; if (u.length < 3) u.push(x.cislo); } if (y) { b++; u.push(y.t); } } Date.now = N0; return { trate: !!graf.trate, pokusov: n, oproti: a, rychlik: b, ms: Math.round(naj), u: u.slice(0, 8) }; }); console.log(JSON.stringify(r)); process.exit(); }
const kus = process.env.K ? process.env.K.split(',') : null, skus = async (k, co, f, ma, x) => { if (kus ? !kus.includes(k) : k === 'mosttest') /* most je len pri Kysaku: K=mosttest ST=Kysak */ return; const r = await g.evaluate(f, x).catch((e) => ({ err: String(e).slice(0, 400) })); over(`${k}, ${co}`, r.tr === ma, JSON.stringify(process.env.V ? r : { t: r.t, tr: r.tr, text: r.text, ...(r.nic || r.err ? r : {}) })); return r; };
for (const [k, lim] of [['trbal1', 40], ['trbal2', 30], ['trbal3', 20]]) { // Balík pre cudzieho agenta
  await skus(k, 'spomalí a zhodí v pravej chvíli', ([k, v]) => __jazda(k, (s) => (s && s.d < 400 ? v : 20), (s, u, U) => { if (s && s.otazka && s.d <= v * 0.9 + 2) U.volba(0); }), 'ok', [k, lim / 3.6]);
  await skus(k, 'nezhodí nič', ([k, v]) => __jazda(k, v), 'zle', [k, lim / 3.6]);
}
await skus('signal', 'správne odpovede', () => __jazda('signal', 20, (s, u, U) => { const o = s.otazka; if (o) U.volba(o.tl.indexOf(o.text.match(/číslo (\d\d)\.$/)[1])); }), 'ok');
await skus('signal', 'bez odpovede', () => __jazda('signal', 20), 'zle');
await skus('burka', 'správne hlásenie', () => __jazda('burka', (s) => (s.d > 900 ? 25 : 10.5), (s, u, U) => { if (s.otazka) U.volba(s.strom ? 0 : 1); }), 'ok');
await skus('burka', 'príliš rýchlo', () => __jazda('burka', 25), 'zle');
await skus('lozisko', 'drží 45 km/h', () => __jazda('lozisko', 12.5), 'ok');
await skus('lozisko', 'ide 80 km/h', () => __jazda('lozisko', 22), 'zle');
await skus('zavory', 'správne hlásenie', () => __jazda('zavory', 20, (s, u, U) => { if (s.otazka) U.volba(s.chyba ? 1 : 0); }), 'ok');
await skus('zavory', 'nesprávne hlásenie', () => __jazda('zavory', 20, (s, u, U) => { if (s.otazka) U.volba(s.chyba ? 0 : 1); }), 'zle');
await skus('pes', 'spomalí a zatrúbi', () => __jazda('pes', (s) => (s.d > 500 ? 25 : 10), (s, u, U) => { __huk = s.d < 280 && s.d > 240 ? 1 : 0; if (s.otazka) U.volba(s.kam > 0 ? 1 : 0); }), 'ok');
await skus('pes', 'bez trúbenia', () => __jazda('pes', (s) => (s.d > 500 ? 25 : 10)), 'zle');
await skus('meranie', 'krokom cez váhu', () => __jazda('meranie', (s) => (s.d > 300 ? 25 : 2.6)), 'ok');
await skus('meranie', 'príliš rýchlo', () => __jazda('meranie', 25), 'zle');
await skus('setrit', 'ťah do 6. stupňa', () => __jazda('setrit', 20, () => { MYTN.S.tract = 0.72; }), 'ok');
await skus('turteplo', 'najviac 45 km/h', () => __jazda('turteplo', 12.5), 'ok');
await skus('turteplo', 'príde rýchlo a spomalí', () => __jazda('turteplo', (s) => ((s.cas || 0) < 30 ? 27 : 12.5)), 'ok');
await skus('turteplo', '80 km/h', () => __jazda('turteplo', 22), 'zle');
await skus('setrit', 'plný ťah', () => __jazda('setrit', 20, () => { MYTN.S.tract = 1; }), 'zle');
await skus('nosnik', '38 km/h', () => __jazda('nosnik', 10.5), 'ok');
await skus('nosnik', 'príliš rýchlo', () => __jazda('nosnik', 25), 'zle');
const MOSTJ = (s, u) => { const n = s.nav || {}, c = [30, 9, 25, 46][s.f - 1] / 3.6; if (s.stoji) return 0; const d = n.n ? Math.max(0, n.d) : 999, x = d < 4 ? 0 : Math.min(c, Math.max(0.5, Math.sqrt(0.5 * d))); return n.spat ? -x : x; };
if (!kus || kus.includes('mosttest')) over('most je na ceste', kus ? await g.evaluate(async () => { const M = MYTN, S = M.S, R = M.radioM; R.zrus(); M.udal.reset(); for (let t = 0; t < 400; t++) { S.v = 15; M.step(0.4); await new Promise((r) => setTimeout(r, 8)); const m = R.kPrameni('mosttest'); if (m && m.d < 900) { window.__zac = { P: M.vlak.P.map((p) => ({ ...p })), e: S.front.e, s: S.front.s, d: S.front.d }; return true; } } return false; }) : true);
await skus('mosttest', 'tri prejazdy, vždy rýchlejšie', (f) => __jazda('mosttest', eval(f)), 'ok', String(MOSTJ));
await skus('mosttest', 'prirýchly prvý prejazd', (f) => { const v = eval(f); return __jazda('mosttest', (s, u) => (s.f === 2 && !s.stoji ? 12 : v(s, u))); }, 'zle', String(MOSTJ));
// strojársky areál v Považskej Bystrici
await g.evaluate(() => { window.__pst = (s) => { /* správna odpoveď na otázku v misiách zo strojárskeho areálu */ const o = s.otazka, x = o.text, q = s.o; let a = ''; if (s.k === 'pstpocet') { const C = [s.h, s.voz, 3], p = x.match(/pripočítaj (\d)/); a = p ? C.map((n) => n + +p[1]).join(' ') : String(C[/HALA/.test(x) ? 0 : /debien/.test(x) ? 1 : 2]); } else if (s.k === 'pstzel1') a = 'Väčšie kolesá, ' + q.f; else if (s.k === 'pstzel2') a = `${q.k}, pesnička ${q.p}`; else a = `väčšie kolesá, ${q.f}, ${q.k}`; return o.tl.indexOf(a); }; });
for (const k of ['pstzel1', 'pstzel2', 'pstlist']) { await skus(k, 'platná objednávka', (q) => __jazda(q, 20, (s, u, U) => { if (s.otazka) U.volba(__pst(s)); }), 'ok', k); await skus(k, 'stará objednávka', (q) => __jazda(q, 20, (s, u, U) => { if (s.otazka) U.volba(1 - __pst(s)); }), 'zle', k); }
// závody na západe Trnavy: kruh práčky, súčiastky, trúbiaca dodávka, opis agenta, guľôčky na koľajniciach
await g.evaluate(() => { window.__kov = (s) => { /* správna odpoveď v misiách zo závodov na západe Trnavy, -1 = teraz neodpovedá */ const o = s.otazka, x = o.text, L = o.tl; if (s.k === 'skltok') { const c = [1, 3, 5][s.pec]; return s.ot < c ? 0 : s.ot > c ? 1 : -1; } if (s.k === 'kovdiely') return L.indexOf(s.L[s.i][1]); if (s.k === 'sklopis') return /Prvý je [^.]*oboch rukách/.test(x) ? 0 : 1; if (/Kto to poslal/.test(x)) return L.indexOf(/modrej/.test(x) ? 'Majster z lakovne' : /priepustky/.test(x) ? 'Vrátnik' : 'Kuchárka z jedálne'); return L.indexOf([30, 60, 90][s.h[/^Prvé/.test(x) ? 0 : /^Druhé/.test(x) ? 1 : 2]] + ' stupňov'); }; });
await skus('kovkruh', 'správne poradie', () => __jazda('kovkruh', 20, (s, u, U) => { if (s.otazka) U.volba(__kov(s)); }), 'ok');
await skus('kovkruh', 'zlé otočenie', () => __jazda('kovkruh', 20, (s, u, U) => { if (s.otazka) U.volba(1 - __kov(s)); }), 'zle');
await skus('kovdiely', 'správne súčiastky', () => __jazda('kovdiely', 20, (s, u, U) => { if (s.otazka) U.volba(__kov(s)); }), 'ok');
await skus('kovdiely', 'zlé súčiastky', () => __jazda('kovdiely', 20, (s, u, U) => { if (s.otazka) U.volba(1 - __kov(s)); }), 'zle');
await skus('kovtrub', 'odpoveď húkačkou', () => __jazda('kovtrub', 20, (s, u, U, t) => { window.__huk = s.zneje && s.pocet < s.x && Math.round(t * 10) % 8 < 3 ? 1 : 0; }), 'ok');
await skus('kovtrub', 'trúbi priveľa', () => __jazda('kovtrub', 20, (s, u, U, t) => { window.__huk = s.zneje && Math.round(t * 10) % 8 < 3 ? 1 : 0; }), 'zle');
await skus('kovtrub', 'bez odpovede', () => __jazda('kovtrub', 20), 'zle');
await skus('sklopis', 'správny človek', () => __jazda('sklopis', 20, (s, u, U) => { if (s.otazka) U.volba(__kov(s)); }), 'ok');
await skus('sklopis', 'len komár', () => __jazda('sklopis', 20, (s, u, U) => { if (s.otazka) U.volba(1 - __kov(s)); }), 'zle');
await skus('sklklz', 'pomaly bez šmyku', () => { MYTN.radioM.h.smyk = () => 0; return __jazda('sklklz', 10); }, 'ok');
await skus('sklklz', 'kolesá sa točia naprázdno', () => { MYTN.radioM.h.smyk = () => 0.8; return __jazda('sklklz', 10); }, 'zle');
await skus('pstrych1', 'rovnomerná rýchlosť', () => __jazda('pstrych1', 15), 'ok');
await skus('pstrych1', 'prirýchlo', () => __jazda('pstrych1', 24), 'zle');
await skus('pstrych2', 'teplé ložisko, pomaly', () => { MYTN.radioM.volby = { xpst32: 1 }; return __jazda('pstrych2', 10.5); }, 'ok');
await skus('pstrych2', 'teplé ložisko, prirýchlo', () => { MYTN.radioM.volby = { xpst32: 1 }; return __jazda('pstrych2', 16); }, 'zle');
// Veľké Kostoľany: minúta prejazdu a záznamy zvuku, podrobne bez prehliadača tools/skusky/vkostolany.mjs
await skus('vkom1', 'presne v minúte', () => __jazda('vkom1', (s) => { MYTN.S.t += 0.1; const x = /asi (\d+)/.exec((s && s.txt) || ''); return x ? +x[1] / 3.6 : 14; }), 'ok'); await skus('vkom2', 'prirýchlo', () => { MYTN.radioM.vkoSt = -1; return __jazda('vkom2', () => { MYTN.S.t += 0.1; return 30; }); }, 'zle');
await skus('vkon1', 'zatrúbi na znamenie', () => __jazda('vkon1', 15, (s) => { __huk = s.teraz ? 1 : 0; }), 'ok'); await skus('vkon2', 'bez motora', () => __jazda('vkon2', 15), 'ok'); await skus('vkon3', 'zastaví potichu', () => __jazda('vkon3', (s, u, t) => { if (!s || !s.f) return 15; s.vt = Math.max(0, (s.vt ?? 15) - 0.04); return s.vt; }), 'ok');
await skus('pstsvetlo', 'tri bliknutia', () => { let n = 0; return __jazda('pstsvetlo', 20, (s) => { if (/hotovo \d z/.test(s.txt) && ++n % 12 === 0) MYTN.S.light = MYTN.S.light ? 0 : 1; }); }, 'ok');
await skus('pstsvetlo', 'priveľa bliknutí', () => { let n = 0; return __jazda('pstsvetlo', 20, (s) => { if (++n % 8 === 0 && s.d < 850) MYTN.S.light = MYTN.S.light ? 0 : 1; }); }, 'zle');
await skus('dvojca', 'správny kontajner', () => __jazda('dvojca', 20, (s, u, U) => { if (s.otazka) U.volba(s.ok < s.zle ? 1 : 0); }), 'ok');
await skus('dvojca', 'pravý kontajner', () => __jazda('dvojca', 20, (s, u, U) => { if (s.otazka) U.volba(s.ok < s.zle ? 0 : 1); }), 'zle');
await skus('nenapad', 'ako vždy', () => __jazda('nenapad', 25), 'ok');
await skus('nenapad', 'trúbi', () => { MYTN.radioM.priecestie = () => false; return __jazda('nenapad', 25, (s, u, U, t) => { __huk = Math.floor(t) % 4 === 0 ? 1 : 0; }); }, 'zle');
await skus('nenapad', 'stojí', () => __jazda('nenapad', (s, u, t) => (t > 60 ? 0 : 25)), 'zle');
await skus('kacky', 'zľahka', () => __jazda('kacky', 25), 'ok');
await skus('kacky', 'jedno prudké brzdenie', () => __jazda('kacky', 25, (s, u, U, t) => { window.__em = t > 60 && t < 63; if (t > 70 && !s.K) U.volba(9); }), 'ok');
await skus('kacky', 'stále prudko', () => __jazda('kacky', 25, (s, u, U, t) => { window.__em = Math.floor(t) % 6 < 2; }), 'zle'); await g.evaluate(() => { window.__em = false; });
// automobilka pri Trnave
await skus('tafoto', 'správny počet', () => __jazda('tafoto', 25, (s, u, U) => { if (s.otazka) U.volba(s.n - 2); }), 'ok');
await skus('tafoto', 'iný počet', () => __jazda('tafoto', 25, (s, u, U) => { if (s.otazka) U.volba((s.n - 1) % 4); }), 'zle');
await g.evaluate(() => { window.__nav = (dobre) => { let b = -1; MYTN.radioM.priecestie = () => false; return [(s) => { const q = s.q && s.L[s.i]; return q && q.co === 'rych' && dobre ? 10 : 20; }, (s, u, U, t) => { const q = s.q && s.L[s.i], ide = q && (dobre ? q.plati : !q.plati) && MYTN.radioM.T - s.tq > 1.5; __huk = ide && q.co === 'huk' ? 1 : 0; if (ide && q.co === 'svetla' && b !== s.i) { b = s.i; MYTN.S.light = MYTN.S.light ? 0 : 1; } }]; }; });
for (const k of ['tanavi1', 'tanavi2']) { await skus(k, 'len výpravca', (q) => __jazda(q, ...__nav(true)), 'ok', k); await skus(k, 'len navigácie', (q) => __jazda(q, ...__nav(false)), 'zle', k); }
for (const i of [0, 1, 2]) await skus('takrup', 'podľa hlásení ' + i, () => __jazda('takrup', (s) => [22, 30, 9, 0, 22][s.po || 0], null, 1500), 'ok');
await skus('takrup', 'hlásenia si nevšíma', () => __jazda('takrup', 22), 'zle');
await skus('tavyh1', 'včas', () => __jazda('tavyh1', (s) => (s.d > 300 ? 25 : 10), (s, u, U) => { if (s.tl && MYTN.S.dist - s.m > s.L + 30) U.volba(0); }), 'ok');
await skus('tavyh1', 'priskoro', () => __jazda('tavyh1', (s) => (s.d > 300 ? 25 : 10), (s, u, U) => { if (s.tl) U.volba(0); }), 'zle');
await skus('tavyh1', 'bez hlásenia', () => __jazda('tavyh1', (s) => (s.d > 300 ? 25 : 10)), 'zle');
await skus('tavyh1', 'prirýchlo', () => __jazda('tavyh1', 25), 'zle');
// liehovar v Zlatovciach (ST='Nové Mesto nad Váhom'): okolo stráže len v hluku, pena na cisterne, otočenie kotla pred úzkym miestom
const HLUK = (za) => { const R = MYTN.radioM; R.hlukTrate = () => { const t = R.T % 200; return za ? { tu: t > 60 && t < 130 ? 1 : 0, za: t < 60 ? 60 - t : t < 130 ? 0 : 260 - t, cislo: 'Os 5' } : { tu: 0, za: Infinity }; }; }, TICHY = (s) => (s.nav && s.nav.stoj ? 0 : s.d > 500 ? 20 : s.d > 190 ? 6 : s.hl > 0 ? 6 : 0);
const PRED = `const R = MYTN.radioM, k0 = R.kPrameni; R.kPrameni = function (k) { if (k !== 'skltok') return k0.call(R, k); const q = MYTN.net.ahead(R.trat ? R.trat.h.celo(1).l : R.h.trat.h.celo(1).l, 1, 1800).find((x) => x.d0 + x.len > 400), m = 400 - q.d0; return { e: q.e, s: q.from + q.sign * m, sm: q.sign, d: 400 }; };`; // kábel v sklárni 400 m pred vlakom
await skus('skltok', 'správne otáčky', (P) => { new Function(P)(); return __jazda('skltok', (s) => (s && s.d < 12 ? 0 : 8), (s, u, U, t) => { if (s.otazka && Math.round(t * 10) % 15 === 0) { const n = __kov(s); if (n >= 0) U.volba(n); } }); }, 'ok', PRED);
await skus('skltok', 'vodič nič nerobí', (P) => { new Function(P)(); return __jazda('skltok', (s) => (s && s.d < 12 ? 0 : 8)); }, 'zle', PRED);
await skus('tichy', 'len v hluku vlakov z poriadku', (f) => { const [h, v] = f.map((x) => eval(x)); h(1); return __jazda('tichy', v); }, 'ok', [String(HLUK), String(TICHY)]);
await skus('tichy', 'v hluku búrky', (f) => { const [h, v] = f.map((x) => eval(x)); h(0); return __jazda('tichy', v); }, 'ok', [String(HLUK), String(TICHY)]);
await skus('tichy', 'v tichu', (f) => { eval(f)(1); MYTN.radioM.hlukTrate = () => ({ tu: 0, za: 100, cislo: 'Os 5' }); return __jazda('tichy', 6); }, 'zle', String(HLUK));
await skus('pena', 'svižná jazda', () => __jazda('pena', 18), 'ok');
await skus('pena', 'krokom', () => __jazda('pena', 2), 'zle');
await skus('pena', 'dlhé státie s poliatím', () => __jazda('pena', (s, u, t) => (t > 20 && t < 160 ? 0 : 18), (s, u, U) => { if (s.otazka) U.volba(0); }), 'ok');
// sklad hnojív v Trenčianskych Bohuslaviciach (ST='Nové Mesto nad Váhom'): pašerák, kotúľajúca sa tekvica, chladnúce hnojivo
await skus('bohticho', 'ako vždy', () => __jazda('bohticho', 25), 'ok');
await skus('bohticho', 'trúbi', () => { MYTN.radioM.priecestie = () => false; return __jazda('bohticho', 25, (s, u, U, t) => { __huk = Math.floor(t) % 4 === 0 ? 1 : 0; }); }, 'zle');
await skus('kotula', 'zľahka', () => __jazda('kotula', 20), 'ok');
await skus('kotula', 'jedno prudké brzdenie a priviazanie', () => __jazda('kotula', (s, u, t) => (s.volna ? 0 : !s.n && t > 60 ? 20 - (t - 60) * 1.3 : 20), (s, u, U) => { if (s.otazka) U.volba(0); }), 'ok');
await skus('kotula', 'stále prudko', () => __jazda('kotula', (s, u, t) => (s.volna ? 0 : 20 - (t % 16) * 1.3), (s, u, U) => { if (s.otazka) U.volba(0); }), 'zle');
await skus('mraz', 'svižná jazda', () => __jazda('mraz', 20), 'ok');
await skus('mraz', 'krokom', () => __jazda('mraz', 5), 'zle');
const KOTOLJ = (s) => (s.stoji ? 0 : s.f ? 5 : s.d > 300 ? 20 : s.d > 80 ? 5 : 0);
for (const k of ['kotol1', 'kotol2']) await skus(k, 'zastaví, otočí a prejde', ([f, k]) => __jazda(k, eval(f)), 'ok', [String(KOTOLJ), k]);
await skus('kotol1', 'bez zastavenia', () => __jazda('kotol1', 15), 'zle');
await skus('foto', '40 km/h', () => __jazda('foto', (s) => (s.d > 300 ? 25 : 11.1)), 'ok');
await skus('foto', 'príliš rýchlo', () => __jazda('foto', 25), 'zle');
const zac0 = await g.evaluate(() => window.__zac); if (!kus || kus.includes('klud')) over('obec je na ceste', await g.evaluate(async () => { /* popojde, kým je najbližšia stanica v dohľade úlohy */ const M = MYTN, S = M.S, R = M.radioM, Z = __zac, h = R.h.hod; R.zrus(); M.udal.reset(); M.vlak.zPolohy({ P: Z.P.map((p) => [p.e, p.d]), e: Z.e, s: Z.s, d: Z.d }); M.locs(); R.h.hod = () => 23; let je = false; for (let t = 0; t < 900 && !je; t++) { S.v = 15; S.brake = 0; M.step(0.4); await new Promise((r) => setTimeout(r, 8)); je = !!R.z_klud(); } R.h.hod = h; if (je) window.__zac = { P: M.vlak.P.map((p) => ({ ...p })), e: S.front.e, s: S.front.s, d: S.front.d }; return je; }));
await g.evaluate(() => MYTN.setHour(23)); await skus('klud', 'potichu', () => { MYTN.radioM.h.hod = () => 23; return __jazda('klud', (s) => (s.d > 1000 ? 25 : 15)); }, 'ok');
await skus('klud', 'húkanie', () => { MYTN.radioM.h.hod = () => 23; MYTN.radioM.priecestie = () => false; return __jazda('klud', (s) => (s.d > 1000 ? 25 : 15), (s, u, U, t) => { __huk = Math.floor(t) % 4 === 0 ? 1 : 0; }); }, 'zle'); await g.evaluate((z) => { window.__zac = z; MYTN.setHour(13); }, zac0);
// protiidúci vlak: ide po ceste hráča proti nemu
const oproti = () => { const M = MYTN, R = M.radioM, S = M.S, D0 = S.dist, O = [], P = {}; window.__op = (D, v) => { const zac = performance.now(); void zac; let x = D, z = S.dist, tb = M.radioM.T; const L = { x: 0, y: 0, z: 0 }, W = { x: 0, y: 0, z: 0 }, konc = { visible: true }, g = { ok: true, vrak: 0, L: { body: { position: L } }, V: { voz: [{ G: { position: W }, konc }] } }; window.__konc = konc; R.oproti = () => ({ T: { id: 7, cislo: 'R 123' }, d: 0, cislo: 'R 123' }); R.h.ai = { V: { get: () => { const c = R.celo(), t = R.T - tb; const u = D - v * t - (S.dist - z); L.x = c.x + c.dx * u - c.dz * 4; L.z = c.z + c.dz * u + c.dx * 4; W.x = c.x + c.dx * (u + 150) - c.dz * 4; W.z = c.z + c.dz * (u + 150) + c.dx * 4; return g; } }, O: [] }; }; void D0; void O; void P; };
await g.evaluate(oproti);
for (const i of [0, 1, 2]) await skus('koncove', 'správne hlásenie ' + i, () => { __op(5000, 25); return __jazda('koncove', 20, (s, u, U) => { if (s.otazka) U.volba(__konc.visible ? 0 : 1); }); }, 'ok'); await skus('koncove', 'nesprávne hlásenie', () => { __op(5000, 25); return __jazda('koncove', 20, (s, u, U) => { if (s.otazka) U.volba(__konc.visible ? 1 : 0); }); }, 'zle'); over('koncové svetlá sa po misii vrátia', kus && !kus.includes('koncove') ? true : await g.evaluate(() => { MYTN.radioM.zrus(); return __konc.visible; }));
await skus('bezradia', 'svetlá a húkačka', () => { __op(5000, 25); return __jazda('bezradia', 20, (s) => { const q = MYTN.radioM.vlak(s); if (q.pred < 1200 && q.pred > 700) { const t = Math.floor(MYTN.radioM.T * 2) % 2; MYTN.S.light = t; __huk = q.pred < 1000 ? 1 : 0; } else MYTN.S.light = 1; }); }, 'ok');
await skus('bezradia', 'bez výstrahy', () => { __op(5000, 25); return __jazda('bezradia', 20); }, 'zle');
// prednosť rýchliku: skutočná vedľajšia koľaj, rýchlik je napodobnený
await skus('rychlik', 'odbočí, zastaví a počká', () => { const M = MYTN, R = M.radioM; R.z_rychlik = function () { const { net, I } = R.h, r = R.vedlajsia(net, I.path, 900, R.h.dlzka(), () => false); if (!r) return null; return { T: { id: 7, cislo: 'R 600' }, cislo: 'R 600', Q: r, stn: 'X', t: 'x' }; }; R.vlak = function (s) { return s.stoji && R.T - s.stoji > 60 ? { pred: 300, zad: 100, bok: 4, vidno: 1 } : { pred: -900, zad: -1000, bok: 4, vidno: 1 }; }; R.h.vyhybka = (k, e) => { const i = M.net.links.get(k).findIndex((q) => q >> 1 === e); if (i >= 0) M.net.state.set(k, i); }; R.h.ai = M.ai; return __jazda('rychlik', (s) => (s.txt.startsWith('Celý') || s.stoji ? 0 : 12)); }, 'ok');
for (const [co, v, ma] of [['dovezie načas', 25, 'ok'], ['mešká', 4, 'zle']]) await skus('kolega', co, (v) => { let s = 0; const S = MYTN.S; window.__K = 0; return __jazda('kolega', (q, u) => { if (MYTN.radioM.K) __K = 1; if (u.st < 0) return 20; const n = MYTN.net.stations[u.st], c = MYTN.center, r = Math.hypot(n.x - c.x, n.z - c.z); if (u.faza === 'stoji' || r < 90) { S.stopped = u.st; return 0; } S.stopped = -1; return u.druha ? v : 25; }, null, 1500).then((r) => ({ ...r, tr: __K ? r.tr : 'postava chýba' })); }, ma, v);
if (kam) for (const [k, o] of [['burka', [-22, 0.5, 3]], ['meranie', [-14, 1.5, 4]], ['pes', [-16, -1, 2.4]], ['foto', [-16, 0.5, 3]], ['mosttest', [-22, -1.2, 3.2]]].filter((x) => !process.env.O || process.env.O === x[0])) { const u = await g.evaluate(async ([k, o]) => { const M = MYTN, R = M.radioM, U = M.udal, S = M.S, Z = __zac; R.zrus(); U.reset(); M.vlak.zPolohy({ P: Z.P.map((p) => [p.e, p.d]), e: Z.e, s: Z.s, d: Z.d }); M.locs(); S.v = 15; M.info(); M.step(0.05); if (!U.vyvolaj(k)) return ''; U.volba(0); const s = R.s; if (k === 'burka') s.strom = true; let n = 0; while (s.d > 60 && n++ < 4000) { S.v = s.d > 700 ? 25 : 10.5; M.step(0.1); if (n % 20 === 0) await new Promise((r) => setTimeout(r, 5)); } for (let i = 0; i < 60; i++) { S.v = 0; M.step(0.05); await new Promise((r) => setTimeout(r, 20)); } const c = M.cam, [x, z] = R.bod(s, o[0], o[1]), [tx, tz] = R.bod(s, 0, (s.bk || 0) * 3); let q = ''; for (let i = 0; i < 6; i++) { c.position.set(x, s.y + o[2], z); c.fov = 45; c.near = 0.2; c.updateProjectionMatrix(); c.lookAt(tx, s.y + 0.8, tz); c.updateMatrixWorld(); R.krok(0.02); M.renderer.setRenderTarget(null); M.renderer.render(M.scene, c); q = M.renderer.domElement.toDataURL('image/jpeg', 0.85); await new Promise((r) => setTimeout(r, 30)); } return q; }, [k, o]); if (u) await writeFile(path.join(kam, k + '.jpg'), Buffer.from(u.split(',')[1], 'base64')); over('obrázok ' + k, !!u); }
console.log(zle ? 'NESEDÍ' : 'Všetko sedí'); srv.close(); await b.close();
