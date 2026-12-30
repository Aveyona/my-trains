// Koncové svetlá: posledný vozeň každého druhu odzadu (prehľadový obrázok) a či je svetlo na skrini, v správnej výške a len na konci vlaku.
// node tools/skusky/koncovky.mjs [začiatok názvu obrázkov] [druhy vozňov alebo vsetky, vozne, rusne] [1 = noc, 0 = deň]   (treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [kam = '/tmp/koncovky', ids = 'vsetky', noc = '1'] = process.argv.slice(2);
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
const { build } = createRequire(R + '/')('esbuild'), tmp = path.join((await import('node:os')).tmpdir(), `vagony-${process.pid}.mjs`); await build({ entryPoints: [path.join(R, 'src/modely/vagony/index.js')], bundle: true, format: 'esm', outfile: tmp, logLevel: 'error' });
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => ({ addColorStop() {}, data: [], width: 0 }), set: () => true }) }) }; const VAG = Object.keys((await import(tmp)).VAGONY); (await import('node:fs')).rmSync(tmp);
const L = await g.evaluate(([ids, VAG]) => (ids === 'vsetky' ? VAG.concat(MYTN.RUSNE.map((r) => 'R' + r.id)) : ids === 'vozne' ? VAG : ids === 'rusne' ? MYTN.RUSNE.map((r) => 'R' + r.id) : ids.split(',')), [ids, VAG]); let zle = 0;
for (let s = 0; s * 24 < L.length; s++) {
  const v = await g.evaluate(async ([L, noc]) => {
    const M = MYTN; M.setHour(noc ? 1 : 12); M.step(0.01); const T = M.stierace.T, C = document.createElement('canvas'), W = 340, H = 300; C.width = W * 6; C.height = H * 4; const q = C.getContext('2d'), R = [], r = M.renderer, st = r.lenive; r.lenive = false; const sz = r.getSize(new T.Vector2()), rt = r.getPixelRatio(); r.setPixelRatio(1); r.setSize(W, H, false);
    for (const [i, id] of L.entries()) {
      const S = new T.Scene(); S.background = new T.Color(noc ? 0x0b0e14 : 0x9fb0bd); S.add(new T.HemisphereLight(0xffffff, 0x667066, noc ? 0.25 : 2.2)); const V = new M.Vlak(S, M.net); V.spolu = true; let e = '', info = {};
      try { V.set([id], M.spec()); const w = V.voz[0]; w.G.position.set(0, 0, 0); w.G.rotation.set(0, 0, 0); w.B.forEach((b, k) => { b.position.set(0, 0, (k ? 1 : -1) * w.z.bogie); b.rotation.set(0, 0, 0); }); const c = new T.PerspectiveCamera(38, W / H, 0.1, 200); c.position.set(2.4, 2.3, w.z.len / 2 + 6.2); c.lookAt(0, 1.7, w.z.len / 2 - 0.5); r.setRenderTarget(null); r.render(S, c); r.render(S, c); q.drawImage(r.domElement, i % 6 * W, (i / 6 | 0) * H); info = w.konc ? w.konc.userData.miesto : w.lampy || w.zad ? 'vlastné' : 'ŽIADNE'; } catch (x) { e = String(x).slice(0, 90); }
      q.fillStyle = '#ff0'; q.font = '16px sans-serif'; q.fillText(id + ' ' + e, i % 6 * W + 6, (i / 6 | 0) * H + 18); R.push([id, info, e]); try { V.set([], M.spec()); } catch (x) { /* nič */ }
    } r.setPixelRatio(rt); r.setSize(sz.x, sz.y, false); r.lenive = st; return { R, d: C.toDataURL('image/jpeg', 0.9).split(',')[1] };
  }, [L.slice(s * 24, s * 24 + 24), +noc]);
  await writeFile(`${kam}-${s}.jpg`, Buffer.from(v.d, 'base64')); for (const [id, m, e] of v.R) { const z = e || m === 'ŽIADNE' || (Array.isArray(m) && m[3]); if (z) zle++; console.log(id, JSON.stringify(m), z ? 'CHYBA ' + e : ''); }
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
