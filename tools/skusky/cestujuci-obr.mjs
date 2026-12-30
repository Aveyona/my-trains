// Obrázky cestujúcich vo vozni v skutočnej hre a kontrola podrobnejších ľudí v stupni Ultra.
// node tools/skusky/cestujuci-obr.mjs <priečinok na obrázky> [low|mid|high|full|ultra]   (treba zostavenú hru, asi minúta)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), DO = process.argv[2] || '/tmp/cestujuci', Q = process.argv[3] || 'high', CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} }; await mkdir(DO, { recursive: true });
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await (await b.newContext({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 2 })).newPage(), chyby = []; g.setDefaultTimeout(90000);
g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400))); g.on('console', (m) => { if (/shader|WebGLProgram|not iterable/i.test(m.text())) chyby.push(m.text().slice(0, 600)); });
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo&&MYTN.S.ready', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; const a = document.querySelector('[data-m=supr]'), o = [...a.options].find((q) => /rých|expres/i.test(q.textContent)) || a.options[1]; a.value = o.value; a.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('[data-m=go]').click(); });
for (let i = 0; i < 300 && !await g.evaluate('!!(MYTN.S.ready&&MYTN.S.run)'); i++) await g.waitForTimeout(300); await g.waitForTimeout(3000);
await g.evaluate((q) => { document.querySelector('.mt-help').hidden = true; MYTN.start.preskoc(); MYTN.S.v = 0; MYTN.S.brake = 8; document.querySelector(`[data-m=q] [data-v=${q}]`).click(); MYTN.step(0.05); MYTN.setHour(11); MYTN.act.vlak(); MYTN.S.run = true; }, Q);
const krok = async (n) => { for (let i = 0; i < n; i++) { await g.evaluate(() => { MYTN.step(0.02); MYTN.draw(); }); await g.waitForTimeout(150); } }; await krok(20); for (let i = 0; i < 60 && !await g.evaluate('!!MYTN.vagon.W'); i++) { await g.evaluate(() => { MYTN.S.run = true; }); await krok(3); }
if (!await g.evaluate('!!MYTN.vagon.W')) console.log(await g.evaluate('JSON.stringify([MYTN.vlak.car,MYTN.S.view,MYTN.S.sit,MYTN.S.run,MYTN.vlak.voz.map((v)=>[!!v.hum,!!v.odL,!!v.I,!!v.sedia])])'));
const t = await g.evaluate(async () => { const V = MYTN.vagon; let n = 0, max = 0; while (V.jem && n++ < 3000) { const t = performance.now(); MYTN.step(0.002); max = Math.max(max, performance.now() - t); } const G = V.pov; return { krokov: n, najdlhsi: Math.round(max), jemni: !!V.jp, trojuholnikov: (G.index || G.attributes.position).count / 3, ludi: V.lu.od.length }; }); console.log(Q, JSON.stringify(t));
if ((Q === 'ultra') !== t.jemni) chyby.push('podrobní ľudia majú byť len v Ultra');
for (const [n, x, z, yaw, pitch] of [['ulicka', 0, -9.2, Math.PI, -0.22], ['blizko', 0.1, -6.6, 0.75, -0.3], ['oproti', -0.1, -3.2, -2.4, -0.32]]) { await g.evaluate(([x, z, yaw, pitch]) => { const S = MYTN.S; S.wx = x; S.wz = z; MYTN.look.yaw = yaw; MYTN.look.pitch = pitch; }, [x, z, yaw, pitch]); await krok(5); await g.addStyleTag({ content: '#mytn-app>*:not(canvas){visibility:hidden!important}' }); await g.screenshot({ path: `${DO}/${n}.png` }); }
await b.close(); srv.close(); console.log(chyby.length ? chyby.join('\n') : 'bez chýb'); process.exitCode = chyby.length ? 1 : 0;
