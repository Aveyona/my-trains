// Misia Odtiahnutie vozňov od ponuky po odmenu: prehliadač, skutočný PHP kód servera (odtiahni-server.php) a rušeň, ktorý ide podľa pokynov hry.
// node tools/skusky/odtiahni.mjs [stanica]   (treba zostavenú hru; predvolene Vrútky; snímky do VYSTUP, RYCHLO=1 bez snímok, MOBIL=1 telefón, UKAZ=1 vypíše pokyny, BEZNEHODY=1 bez nehody)
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createInterface } from 'node:readline';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), V = process.env.VYSTUP || '/tmp/odtiahni', rych = !!process.env.RYCHLO; mkdirSync(V, { recursive: true });
const php = spawn('php', [path.join(import.meta.dirname, 'odtiahni-server.php')], { stdio: ['pipe', 'pipe', 'inherit'] }), caka = new Map(); let cis = 0; createInterface({ input: php.stdout }).on('line', (l) => { try { const j = JSON.parse(l); caka.get(j.n)(j.o); caka.delete(j.n); } catch { if (l !== 'ide') console.log('PHP:', l.slice(0, 300)); } });
const pyt = (uid, b) => new Promise((r) => { const n = ++cis; caka.set(n, r); php.stdin.write(JSON.stringify({ n, uid, b }) + '\n'); });
const INFO = await pyt(1, { sk: 'info' });
const cfg = (id) => ({ version: 't', test: 1, track: '/assets/siet/', trackVer: INFO.ver, grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/x', modely: {} }, hrac: { id, meno: id === 1 ? 'Jana' : 'Peter', nonce: 'a', nonceUrl: '/n', sync: `/api/${id}/sync`, misia: `/api/${id}/m`, mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/x', profil: { uroven: 9, xp: 6000, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } });
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]), h = /^\/hrac(\d)$/.exec(u), a = /^\/api\/(\d)\//.exec(u); if (h) { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(cfg(+h[1]))}</script><script src=/assets/trains.js></script>`); }
  if (u.startsWith('/api/')) { let t = ''; for await (const c of q) t += c; const r = a ? await pyt(+a[1], JSON.parse(t || '{}')) : {}; o.setHeader('Content-Type', 'application/json'); if (r.zle) o.statusCode = 409; return o.end(JSON.stringify(r)); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x === undefined ? '' : JSON.stringify(x).slice(0, 500)); };
const otvor = async (id, mob) => { const c = await b.newContext({ viewport: mob ? { width: 390, height: 780 } : { width: 1280, height: 720 }, hasTouch: !!mob, isMobile: !!mob, deviceScaleFactor: rych ? 1 : 2 }), g = await c.newPage(); g.on('pageerror', (e) => { zle++; console.log('  CHYBA hráč', id, String(e.stack || e).slice(0, 600)); }); await g.goto(`http://127.0.0.1:${srv.address().port}/hrac${id}`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; MYTN.stop = true; }); return g; };
const J = await otvor(1, process.env.MOBIL), snim = async (n) => { if (rych) return; await J.evaluate(() => { const n = document.getElementById('mytn-nac'); if (n) n.style.display = 'none'; }); await J.screenshot({ path: `${V}/${process.env.MOBIL ? 'm-' : ''}${n}.png` }); };
const pockaj = async (f, t = 30000) => { const T = Date.now(); while (Date.now() - T < t) { if (await J.evaluate(f)) return true; await J.waitForTimeout(150); } return false; };
const ST = process.argv[2] || 'Vrútky';
// vozne hráča Petra na koľaji s premávkou v stanici, nehoda o kus ďalej
const D = await J.evaluate(async ([ST, trat]) => {
  const M = MYTN, O = M.online, i = O.st.findIndex((s) => s.name === ST), T = new Set(trat); await O.h.dostan(i); for (let k = 0; k < 200 && !M.S.ready; k++) await new Promise((r) => setTimeout(r, 100));
  const net = M.net, st = net.stations[i], G = (p) => [+(net.raw.lon + p.x / net.raw.kx).toFixed(5), +(net.raw.lat - p.z / net.raw.ky).toFixed(5)], L = []; net.edges.forEach((E, e) => { if (!E || !T.has(e) || E.len < 110) return; const p = net.at(e, E.len / 2); L.push({ e, len: E.len, d: Math.hypot(p.x - st.x, p.z - st.z), g: G(p) }); });
  L.sort((a, b) => a.d - b.d); const q = L[0]; return { i, voz: { e: q.e, s: q.len / 2 + 25, d: 1, x: q.g[0], y: q.g[1], P: [[q.e, 1]], voz: ['EAS', 'EAS', 'EAS'] }, hav: { x: O.st[i].lon / 1e7 + 0.03, y: O.st[i].lat / 1e7 + 0.004, stanica: i, typ: 'zozadu', sila: 0.6 }, d: q.d };
}, [ST, INFO.trat]); console.log('vozne', JSON.stringify(D.voz), 'od stanice', Math.round(D.d), 'm');
if (!process.env.BEZNEHODY) await pyt(1, { sk: 'nehoda', d: D.hav }); await pyt(1, { sk: 'vozne', d: D.voz });
ok('ponuka prišla zo servera', await pockaj(async () => { await MYTN.online.sync(); return MYTN.online.odtahy().length === 1; }, 30000));
const vstup = (typ, ako) => J.evaluate(async ([t, a, i]) => { const O = MYTN.online; O.vy = { typ: t, ako: a, rus: '', supr: {} }; MYTN.sel.st = i; await O.vstup(O.h.karta()); await new Promise((r) => setTimeout(r, 900)); return document.querySelector('.jo').innerText; }, [typ, ako, D.i]);
{ const t = await vstup('osobny', 'misia'); ok('pás vo výbere ponúka servis', /Odstrániť nehodu|Odtiahnuť vozne/.test(t)); await snim('1-vyber-pas'); }
{ const t = await vstup('servis', 'misia'); ok('v zozname je odtiahnutie za 1 450 €', /Odtiahnutie vozňov/.test(t) && /1\s450\s€/.test(t), t.slice(0, 200)); if (!process.env.BEZNEHODY) ok('v zozname je nehoda do 2 750 €', /do 2\s750\s€/.test(t)); if (process.env.MOBIL) await snim('2-servis-zoznam'); await J.evaluate(() => document.querySelector('.jz[data-v="1500"]').click()); await J.waitForTimeout(900); ok('príkaz má postup', /Zastav tesne pri nich/.test(await J.evaluate(() => document.querySelector('.jo').innerText))); await snim('2-servis-vozne'); }
await J.evaluate(async () => { document.getElementById('mytn-app'); MYTN.online.h.karta().parentNode.hidden = true; await MYTN.online.otvor(); MYTN.online.zoznam(true); }); await J.waitForTimeout(1500); ok('na Mape je tlačidlo', await J.evaluate(() => !!document.querySelector('[data-a="odt"]'))); await snim('3-mapa');
await J.evaluate(() => { [...document.querySelectorAll('[data-a="odt"]')].find((b) => b.offsetParent || 1).click(); });
ok('rušeň je pripravený a misia beží', await pockaj(() => { if (MYTN.S.run) MYTN.step(0.05); return MYTN.S.run && !!MYTN.posunU.odt; }, 90000), await J.evaluate(() => (document.querySelector('.mt-toast') || {}).innerText));
await J.evaluate(() => { document.querySelector('.mt-help').hidden = true; if (MYTN.start && MYTN.start.preskoc) MYTN.start.preskoc(); window.posli = setInterval(() => MYTN.online.sync(), 1500); });
let posl = '', kon = '', pred = 0; const T0 = Date.now(); while (Date.now() - T0 < 100000) {
  const s = await J.evaluate(() => { const M = MYTN, U = M.posunU, S = M.S; for (let n = 0; n < 120; n++) {
    if (!U.u) return { kon: 'misia sa zrušila: ' + (document.querySelector('.mt-toast') || {}).innerText }; if (U.u.hotovo) return { kon: document.querySelector('.mt-pos').innerText };
    const t = (document.querySelector('.mt-pos .teraz') || {}).innerText || ''; let c = 0; if (/^Pripoj vozne/.test(t) && !M.vlak.voz.length) { S.v = 0; M.spr.prepni(); S.v = 0; M.step(0.05); return { t, v: 0, cak: 1 }; } if (/^Odpoj vozne/.test(t) && M.vlak.voz.length) { S.v = 0; M.spr.prepni(); return { t, v: 0, cak: 1 }; }
    const r = U.r; if (/^Zastav:/.test(t)) U.t = 0; else if (r && !/^(Stoj|Odpoj|Pripoj|Zastav tu)/.test(t) && t) { const ku = !M.vlak.voz.length && !r.obrat; c = r.sg * (ku ? (r.d > 25 ? Math.min(6.8, r.d / 6) : 1.1) : Math.min(6.8, Math.max(0.4, r.d / 4))); if (!ku && r.d < 0.3) c = 0; }
    S.rev = c < 0 ? -1 : c > 0 ? 1 : S.rev; S.v = c; S.brake = 0; S.emerg = false; M.step(0.05); if (n % 16 === 15) U.t = 0; }
    const w = document.querySelector('.mt-pos'); return { t: w.innerText.replace(/\n/g, ' | '), d: U.r && [U.r.sg, Math.round(U.r.d), U.r.obrat], voz: M.vlak.voz.length }; });
  if (s.kon) { kon = s.kon; break; } const h = s.t.replace(/\d+ m\b/g, ''); if (h !== posl) { posl = h; if (process.env.UKAZ) console.log('   ', s.t, JSON.stringify(s.d)); } if (s.voz && !pred) { pred = 1; await J.evaluate(() => { for (let i = 0; i < 6; i++) { MYTN.step(0.02); MYTN.draw(); } }); await snim('4-vezie-vozne'); } await J.waitForTimeout(s.cak ? 400 : 5);
}
ok('odmena na karte', /Odmena/.test(kon) && /1\s450\s€/.test(kon), kon); await J.evaluate(() => MYTN.draw()); await snim('5-hotovo'); const z = await pyt(1, { sk: 'stav' }), T = new Set(INFO.trat);
ok('vozne ostali Petrovi na bočnej koľaji', z.vozne.length === 1 && z.vozne[0][0] === 2 && !z.vozne[0][1].P.some((p) => T.has(p[0])), z.vozne); ok('peniaze a oznam majiteľovi', z.eur >= 1450 && z.oznam.length === 1, [z.eur, z.oznam]);
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); await b.close(); srv.close(); php.kill(); process.exit(zle ? 1 : 0);
