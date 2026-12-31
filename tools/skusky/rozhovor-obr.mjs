// Ukážka rozhovorov s policajtom (src/policia-rozhovor.js) vo vozni, v paneli skutočnej hry. Sumy sú vymyslené, server sa nevolá.
// node tools/skusky/rozhovor-obr.mjs [priečinok na obrázky] [mobil]   (treba zostavenú hru, asi minúta)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import * as esbuild from 'esbuild';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), DO = process.argv[2] || '/tmp/rozhovor', mobil = process.argv[3] === 'mobil', CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} }; await mkdir(DO, { recursive: true });
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await (await b.newContext(mobil ? devices['Pixel 5 landscape'] : { viewport: { width: 1100, height: 640 } })).newPage(), chyby = []; g.setDefaultTimeout(60000); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x === undefined ? '' : JSON.stringify(x)); };
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo&&MYTN.S.ready', null, { timeout: 90000 });
const sup = await g.evaluate((postel) => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=supr]'), o = [...a.options].find((q) => (postel ? /noč|lôž|lež/i : /osob|rých|expres/i).test(q.textContent)) || a.options[1]; a.value = o.value; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); return o.textContent; }, process.argv[3] === 'postel');
for (let i = 0; i < 300 && !await g.evaluate('!!(MYTN.S.ready&&MYTN.S.run)'); i++) await g.waitForTimeout(300); await g.waitForTimeout(3000); console.log(mobil ? 'mobil' : 'počítač', sup);
const foto = async (n) => { for (let i = 0; i < 6; i++) { await g.evaluate(() => { MYTN.step(0.02); MYTN.draw(); }); await g.waitForTimeout(400); } await g.evaluate(() => MYTN.draw());  await g.screenshot({ path: `${DO}/${mobil ? 'm-' : ''}${n}.png`, timeout: 60000 }); };
const krok = (n = 20) => g.evaluate((n) => { for (let i = 0; i < n; i++) MYTN.step(0.05); }, n), panel = () => g.evaluate(() => { const E = document.querySelector('.mt-volby'), r = E.getBoundingClientRect(); return { vid: !E.hidden && r.width > 0, t: E.innerText.replace(/\s+/g, ' '), v: [r.left, r.top, r.right, r.bottom].map(Math.round), w: innerWidth, h: innerHeight }; });
await g.evaluate(() => { document.querySelector('.mt-help').hidden = true; MYTN.start.preskoc(); MYTN.S.v = 0; MYTN.S.brake = 8; MYTN.step(0.05); MYTN.setHour(11); MYTN.act.vlak(); }); await krok(40); if (process.argv[3] === 'postel') { await g.evaluate(() => { const M = MYTN; for (let i = 1; i <= M.vlak.voz.length; i++) if ((M.vlak.voz[i - 1].lozka || []).length) { M.vlak.vstup(i); M.S.wx = 0; M.S.wz = 0; break; } }); await krok(20); }
// vnútro vozňa sa kreslí, až keď sa pripravia materiály
for (let i = 0; i < 30; i++) { await g.evaluate(() => { MYTN.step(0.02); MYTN.draw(); }); await g.waitForTimeout(350); }
// postaví hráča k sediacemu cestujúcemu, pri ktorom je aj voľné miesto
const kde = await g.evaluate(() => { const M = MYTN, V = M.vagon, k = V.sediaci()[0], s = V.lu.sedia[k]; M.S.wx = s.x * 0.2; M.S.wz = s.z; M.look.yaw = s.x > 0 ? -Math.PI / 2 : Math.PI / 2; M.look.pitch = -0.3; return k; }); await krok(4); ok('cestujúci', kde !== undefined, kde);
const js = (await esbuild.build({ stdin: { contents: "export * from './src/rec.js'; export * from './src/policia-rozhovor.js';", resolveDir: R }, bundle: true, format: 'iife', globalName: 'PR', write: false })).outputFiles[0].text; await g.evaluate(js + ';window.PR=PR'); const klik = async (t) => { const v = await g.evaluate((t) => { const b = [...document.querySelectorAll('.mt-volby [data-i]')].find((q) => q.textContent.includes(t)); if (b) b.click(); return !!b; }, t); await g.waitForTimeout(100); if (!v) ok('možnosť ' + t, false, (await panel()).t); };
const kresli = async (n) => { const p = await panel(); ok(n, p.vid && p.v[0] >= 0 && p.v[1] >= 0 && p.v[2] <= p.w && p.v[3] <= p.h, p); await foto(n); };
await g.evaluate(() => { const rec = new PR.Rec({ volby: MYTN.volby, esc: (s) => String(s) }, 'pol'); window.REC = rec; window.VYS = undefined; PR.policajt(rec, { kto: 'cestujuci', meno: 'Cestujúci', povaha: 'drzy', ma: 0, smie: { napomen: 1, pokuta: [50, 100, 200], oddelenie: 1 } }).then((r) => { window.VYS = r; }); }); await g.waitForTimeout(100);
await kresli('1-zaciatok'); await klik('Ukážte mi'); await kresli('2-nema'); await klik('Prečo'); await klik('Dať pokutu'); await kresli('3-dovod'); await klik('Jazda bez'); await klik('100'); await kresli('4-namietka'); await klik('trvám'); await klik('Dovidenia'); ok('výsledok', await g.evaluate(() => VYS && VYS.co === 'pokuta' && VYS.eur === 100 && VYS.dovod === 'listok'), await g.evaluate(() => VYS));
await g.evaluate(() => { PR.kontrolovany(REC, { meno: 'Eva', co: 'oddelenie', dovod: 'listok', cas: 60 }).slub.then((r) => { window.VYS = r; }); }); await g.waitForTimeout(100); await kresli('5-kontrolovany'); await klik('idem s vami'); ok('ide na oddelenie', await g.evaluate(() => VYS.co === 'idem'), await g.evaluate(() => VYS));
if (chyby.length) { zle++; console.log('  CHYBY', chyby.slice(0, 3)); } await b.close(); srv.close(); process.exit(zle ? 1 : 0);
