// Skúšobná komisia vo Vrútkach: prihláška vo Výcviku, tlačidlo do stanice, označené jazdy v ponuke Hrať online a vchod do skúšobnej miestnosti pešo.
// node tools/skusky/skuska-vrutky.mjs [priečinok na obrázky]   (treba zostavenú hru, php s pdo_sqlite a balík playwright; asi 2 minúty)
import http from 'node:http';
import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/skuska-vrutky', stav = `${kam}/stav.json`; await mkdir(kam, { recursive: true }); await rm(stav, { force: true });
let zle = 0; const ok = (n, v, c = true) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
const php = (b) => JSON.parse(spawnSync('php', [`${R}/tools/skusky/vycvik-rest.php`, stav], { input: JSON.stringify(b), encoding: 'utf8' }).stdout);
await writeFile(stav, JSON.stringify({ 1: { mytn_vycvik: JSON.stringify({ pis: 1, ust: 1, kolok: 1, t: Object.fromEntries(php({ akcia: 'stav' }).r.kap.map((k) => [k.id, [100, 1]])) }) } }));
const prof = { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0, vycvik: { ok: 0, zam: true, j: false, jst: '' } };
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, misie: { hlavne: [], bocne: {}, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 } }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: prof } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/api/vycvik') { let t = ''; for await (const c of q) t += c; const r = php(JSON.parse(t)); o.setHeader('Content-Type', 'application/json'); if (r.chyba) o.statusCode = 409; return o.end(JSON.stringify(r.chyba ? { message: r.chyba } : r.r)); }
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [];
const g = await b.newPage({ viewport: { width: 1366, height: 768 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online', null, { timeout: 90000, polling: 200 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; MYTN.online.h.store.set('obtiaznost', 'narocna'); document.querySelector('nav [data-vycvik]').click(); });
const J = g.locator('.vy-sk li', { hasText: '4. Skúšobná jazda' }); await J.waitFor(); ok('skúška je vedená vo Vrútkach', [/zo stanice Vrútky/.test(await J.innerText()), /komisia rušňovodičov sídli v stanici Vrútky/.test(await g.locator('.vy-sku').innerText())], [true, true]);
await J.locator('[data-v=jazda]').click(); const T = g.locator('[data-v=naskusku]'); await T.waitFor(); await T.scrollIntoViewIfNeeded(); await g.screenshot({ path: `${kam}/1-prihlaska.png` });
await T.click(); await g.waitForFunction(() => document.querySelector('.jo .jz'), null, { timeout: 60000, polling: 200 }); await g.waitForTimeout(1500); const Z = await g.evaluate(() => ({ st: MYTN.online.meno(MYTN.online.vy.st), typ: MYTN.online.vy.typ, zn: [...document.querySelectorAll('.jo .jz')].filter((q) => /uzná sa ako skúšobná jazda/.test(q.textContent)).length, kniha: document.querySelector('.mt-vyc').hidden })); ok('tlačidlo otvorí osobné vlaky z Vrútok a vhodné jazdy sú označené', [Z.st, Z.typ, Z.zn > 0, Z.kniha], ['Vrútky', 'osobny', true, true]); await g.screenshot({ path: `${kam}/2-ponuka.png` });
ok('v inej stanici označené nie sú', await g.evaluate(async () => { const O = MYTN.online; O.vyStanica(O.st.findIndex((s) => s.name === 'Ružomberok')); await new Promise((r) => setTimeout(r, 800)); return /uzná sa ako skúšobná jazda/.test(document.querySelector('.jo').textContent); }), false);
const D = await g.evaluate(async () => { const M = MYTN, O = M.online, i = O.st.findIndex((s) => s.name === 'Vrútky'); document.querySelector('.jo [data-z]').click(); await O.h.dostan(i); for (let k = 0; k < 300 && !M.S.ready; k++) await new Promise((r) => setTimeout(r, 200)); const p = M.vchody.pred('VS'), d = M.vchody.pri(p.x, p.z); return [d && d.b.meno, M.vchody.pri(p.x + 12, p.z + 12)]; }); ok('vchod do skúšobnej miestnosti je pri staničnej budove', D, ['Skúšobná komisia rušňovodičov, Vrútky', null]);
const P = await g.evaluate(async () => { const M = MYTN, p = M.vchody.pred('VS'); const Q = M.peso; const b = Q.h.budova(p.x, p.z); if (!b) return 'dvere nenašiel'; b.vojdi(); await new Promise((r) => setTimeout(r, 1500)); return [document.querySelector('.mt-vyc').hidden, /4\. Skúšobná jazda/.test(document.querySelector('.mt-vyc').innerText)]; }); ok('dvere otvoria Výcvik so skúškami', P, [false, true]); await g.screenshot({ path: `${kam}/3-dvere.png` });
ok('bez chýb', chyby, []); console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); srv.close(); process.exit(zle ? 1 : 0);
