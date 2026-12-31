// Ostrekovač čelného skla: špina z jazdy, postrek klávesom Shift + F, tlačidlom na pulte aj prstom, stierače sa pustia samy a vrátia sa, v stanici sa sklo umyje.
// node tools/skusky/ostrek.mjs 363,861,350 [/tmp/obr]   (s cestou uloží obrázky: špinavé sklo, voda, stieranie, čisté sklo; MOBIL=1 = dotykový displej)
//   Treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču.
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '363', kam] = process.argv.slice(2), MOBIL = !!process.env.MOBIL;
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage(MOBIL ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 720 } }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
let zle = 0; const over = (n, ok, x = '') => { if (!ok) zle++; console.log((ok ? 'v poriadku ' : 'CHYBA      ') + n + (x === '' ? '' : ' ' + JSON.stringify(x))); };
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
for (const id of ids.split(',')) {
  await g.evaluate((id) => { const M = MYTN; if (M.S.run) document.querySelector('[data-m=konec],[data-m=koniec]')?.click(); const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); if (a.value !== id) throw new Error('v ponuke nie je ' + id); document.querySelector('[data-m=go]').click(); }, id);
  await g.waitForFunction('MYTN.S.run&&MYTN.S.ready', null, { timeout: 60000, polling: 200 });
  const foto = async (n) => { if (!kam) return; await g.evaluate(() => { document.querySelector('.mt-help').hidden = true; MYTN.draw(); }); await g.screenshot({ path: `${kam}-${id}-${n}.jpg`, type: 'jpeg', quality: 88 }); };
  const r = await g.evaluate((id) => { const M = MYTN, S = M.S; window.krok = (t) => { for (let i = 0; i < t / 0.05; i++) M.step(0.05); }; M.start.preskoc(); S.view = 0; S.brake = 0; S.rev = 1; S.power = 5; krok(20); return { ma: M.ostrek.ma, tl: M.depo.h.cab().prvky.some((q) => q.id === 'ostrek'), pult: M.depo.h.cab().ostrek, km: +(S.v * 3.6).toFixed(0), z: M.ostrek.z }; }, id);
  console.log('---', id, JSON.stringify(r)); over('zoznam a tlačidlo na pulte sedia', r.ma === r.tl && r.ma === r.pult); over('za jazdy sa sklo špiní', r.z > 0, +r.z.toFixed(4));
  await g.evaluate(() => { const o = MYTN.ostrek; o.g = o.z = 0.75; MYTN.S.power = 0; MYTN.S.stier = 0; krok(0.1); }); if (kam) await g.evaluate(async () => { for (let i = 0; i < 40; i++) { MYTN.step(0.05); MYTN.draw(); await new Promise((q) => setTimeout(q, 60)); } }); await foto(1);
  if (MOBIL) { const v = await g.evaluate(() => { { const V = document.querySelector('.mt-dot .viac'); if (V.hidden) document.querySelector('.mt-dot .t2').click(); } const b = document.querySelector('[data-d=ostrek]'), n = !b.hidden && b.getClientRects().length > 0; return n; }); over(r.ma ? 'na mobile je tlačidlo' : 'na mobile tlačidlo nie je', v === r.ma); if (r.ma) { await foto('mobil'); await g.evaluate(() => document.querySelector('[data-d=ostrek]').click()); } else await g.evaluate(() => MYTN.ostrek.strek()); }
  else await g.keyboard.press('Shift+KeyF');
  const st = () => g.evaluate(() => { const M = MYTN, w = M.ostrek.h.stier(); return { ost: +(w.ost || 0).toFixed(2), faza: +w.faza.toFixed(2), z: +M.ostrek.z.toFixed(2), g: +M.ostrek.g.toFixed(2), stier: M.S.stier || 0 }; });
  let q = await st(); if (!r.ma) { over('nič sa nestriekne', q.ost <= 0 && q.stier === 0, q); }
  else {
    over('voda strieka, stierače ešte stoja', q.ost > 0 && q.faza === 0 && q.stier === 0, q); await g.evaluate(() => krok(0.5)); await foto(2); await g.evaluate(() => krok(0.8)); q = await st(); over('stierače sa pustili samy', q.faza > 0 && q.stier === 0, q); await foto(3);
    await g.evaluate(() => krok(6)); q = await st(); over('sklo je čisté, stierače stoja', q.z < 0.05 && q.g > 0.5 && q.faza === 0 && q.stier === 0, q); await foto(4);
    q = await g.evaluate(() => { const M = MYTN; M.S.stier = 1; M.ostrek.z = 0.7; M.prv.klik('ostrek'); krok(7); return { z: +M.ostrek.z.toFixed(2), stier: M.S.stier, ide: M.ostrek.h.stier().faza > 0 }; }); over('tlačidlo na pulte, zapnuté stierače idú ďalej', q.z < 0.05 && q.stier === 1, q);
  }
  q = await g.evaluate(() => { const M = MYTN, S = M.S; S.stier = 0; M.ostrek.g = M.ostrek.z = 0.8; S.v = 0; S.power = 0; S.brake = 10; const p = M.ostrek.stoj; for (let i = 0; i < 600; i++) { S.stopped = 0; S.v = 0; M.ostrek.krok(0.05); } return { g: M.ostrek.g, z: M.ostrek.z }; }); over('v stanici sa sklo umyje', q.g === 0 && q.z === 0, q);
  await g.evaluate(() => MYTN.act && MYTN.act.menu && MYTN.act.menu());
}
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = chyby.length || zle ? 1 : 0;
