// Vlaky z poriadku v 3D svete idú podľa času servera (src/hodiny.js), nie podľa hodín počítača. Hodiny stránky sú v skúške posunuté o 40 s dozadu.
// 1. bez prehliadača: GrafikonHra počíta polohu z času servera, src/grafikon.js (je aj v programe servera premávky) ostáva pri svojich hodinách
// 2. v hre: automatické vlaky, tabule staníc a grafikon dostávajú čas servera
// NODE_PATH=$(npm root -g) CHROME=/opt/pw-browsers/chromium node tools/skusky/hodiny-hra.mjs   (treba zostavenú hru; POKUS=1 = len prvá časť)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), POSUN = 40000, J = (n) => JSON.parse(fs.readFileSync(path.join(R, 'assets', n), 'utf8')); let zle = 0; const over = (n, ok, d = '') => { console.log(ok ? 'OK  ' : 'ZLE ', n, d === '' ? '' : JSON.stringify(d)); if (!ok) zle++; };
{
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'hodiny-')); fs.writeFileSync(path.join(TMP, 'v.js'), `export { GrafikonHra } from ${JSON.stringify(path.join(R, 'src/grafikon-hra.js'))}; export { Grafikon } from ${JSON.stringify(path.join(R, 'src/grafikon.js'))}; export * from ${JSON.stringify(path.join(R, 'src/hodiny.js'))};`);
  await build({ entryPoints: [path.join(TMP, 'v.js')], bundle: true, platform: 'node', format: 'esm', outfile: path.join(TMP, 'h.mjs'), logLevel: 'error' }); const { GrafikonHra, Grafikon, zmeraj, teraz, posunHodin } = await import(pathToFileURL(path.join(TMP, 'h.mjs'))); fs.rmSync(TMP, { recursive: true });
  const D = J('grafikon.json'), X = J('trate.json'), A = new GrafikonHra(D), B = new Grafikon(D), t = Date.parse('2027-01-04T10:00:00+01:00'), skut = Date.now, fet = globalThis.fetch; A.trate = B.trate = X; Date.now = () => t;
  const rozdiel = (f) => { const o = []; for (const T of B.dnes(t + POSUN)) { const a = f(T), b = B.poloha(T, t + POSUN); if (!a !== !b) o.push(1e6); else if (a && b && !b.stoji) o.push(Math.hypot((a.x - b.x) * 73, (a.y - b.y) * 111.2) * 1000); } o.sort((x, y) => x - y); return { vlakov: o.length, stred: Math.round(o[o.length >> 1]), najviac: Math.round(o[o.length - 1]) }; };
  B.krok(t + POSUN); A.krok(); const r0 = rozdiel((T) => A.poloha(A.vlak(T.id))); over('bez zmerania ide hra podľa hodín počítača (rozdiel oproti serveru v metroch)', posunHodin() === 0 && r0.vlakov > 50 && r0.stred > 200, r0);
  globalThis.fetch = async () => ({ headers: { get: (k) => (k === 'date' ? new Date(Math.floor((Date.now() + POSUN) / 1000) * 1000).toUTCString() : null) } }); await zmeraj('/x', 1); globalThis.fetch = fet;
  over('zmeraný rozdiel hodín', Math.abs(posunHodin() - POSUN) <= 1000 && Math.abs(teraz() - t - POSUN) <= 1000, posunHodin());
  const C = new GrafikonHra(D); C.trate = X; C.krok(); const r1 = rozdiel((T) => C.poloha(C.vlak(T.id))); over('po zmeraní sú vlaky tam, kde ich má server', r1.vlakov > 50 && r1.najviac < 40, r1);
  { const T = B.dnes(t).find((q) => { const p = B.poloha(q, t); return p && !p.stoji; }); over('src/grafikon.js sám hodiny hry nepozná (program servera premávky sa nemení)', !/hodiny\.js|teraz\(/.test(fs.readFileSync(path.join(R, 'src/grafikon.js'), 'utf8')) && JSON.stringify(B.poloha(T)) === JSON.stringify(B.poloha(T, t))); }
  Date.now = skut;
}
if (process.env.POKUS) { console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0); }
const { chromium } = createRequire(import.meta.url)('playwright');
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', garaz: { vozidla: [], supravy: [], ceny: null }, profil: { uroven: 1, xp: 0, peniaze: 100000, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><html lang=sk><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await fs.promises.readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(q.method === 'HEAD' ? undefined : x); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), chyby = [], g = await b.newPage({ viewport: { width: 960, height: 540 } }); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300)));
await g.addInitScript((p) => { const d = Date.now.bind(Date); Date.now = () => d() - p; window.__skut = d; }, POSUN); // hodiny počítača meškajú 40 s
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000 });
const v = await g.evaluate(async (P) => {
  const M = MYTN, O = M.online, cak = (t) => new Promise((r) => setTimeout(r, t)), i = M.net.stations.findIndex((q) => q.name === 'Žilina osobná stanica'); M.S.ready = false; M.sel.st = i; M.goTo(i, true); while (!M.S.ready) await cak(300); M.go(); await cak(1500);
  const G = O.graf, o = { pred: O.hodiny().posun }; await O.hodinyZmeraj(1); o.posun = O.hodiny().posun; o.teraz = O.hodiny().teraz - window.__skut();
  const casy = [], pol = G.poloha.bind(G), dn = G.dnes.bind(G), kr = G.krok.bind(G); G.poloha = (T, n) => { if (n !== undefined) casy.push(n - window.__skut()); return pol(T, n); }; G.dnes = (n) => { if (n !== undefined) casy.push(n - window.__skut()); return dn(n); }; G.krok = (n) => { if (n !== undefined) casy.push(n - window.__skut()); return kr(n); };
  for (let k = 0; k < 120; k++) { M.S.v = 0; M.step(0.1); if (k % 10 === 0) await cak(30); } await cak(1500); delete G.poloha; delete G.dnes; delete G.krok;
  casy.sort((a, b) => a - b); o.volani = casy.length; o.od = Math.round(casy[0]); o.po = Math.round(casy[casy.length - 1]); o.ai = M.ai.V.size; const T = G.dnes().find((q) => { const p = G.poloha(q); return p && !p.stoji && p.v > 15; }); if (T) { const d = (t) => { const a = G.poloha(T), c = G.poloha(T, t); return Math.hypot((a.x - c.x) * 73, (a.y - c.y) * 111.2) * 1000; }; o.predvolene = [Math.round(d(window.__skut())), Math.round(d(window.__skut() - P))]; } return o; }, POSUN);
over('v skúške sa hodiny samy nemerajú', v.pred === 0); over('hra zmerala, že hodiny počítača meškajú', Math.abs(v.posun - POSUN) <= 1500 && Math.abs(v.teraz) <= 1500, { posun: v.posun, odServera: v.teraz });
over('automatické vlaky a tabule dostávajú čas servera, nie počítača (ms od času servera)', v.volani > 100 && v.od > -8000 && v.po < 1500, { volani: v.volani, od: v.od, po: v.po, vlakovVoSvete: v.ai }); over('grafikon bez zadaného času ráta s časom servera (metre od polohy podľa servera a podľa počítača)', !!v.predvolene && v.predvolene[0] < 45 && v.predvolene[1] > v.predvolene[0] + 50, v.predvolene);
over('bez chýb v hre', !chyby.length, chyby.slice(0, 2).join(' | ')); console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); await b.close(); srv.close(); process.exit(zle ? 1 : 0);
