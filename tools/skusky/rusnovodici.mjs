// Rušňovodiči: obrázky stránky správcu a okna v hre s vymyslenými hráčmi a krátka skúška okna (žiadosť, správy, zákaz, tvrdý náraz pri posune).
// node tools/skusky/rusnovodici.mjs /tmp/obr [priečinok so štýlmi administrácie WordPressu]   (treba php a balík playwright; HRA=0 len stránka správcu, na hru treba zostavenú hru so zapojeným src/rusnovodic.js)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/rusnovodici', wp = process.argv[3]; await mkdir(kam, { recursive: true });
let zle = 0; const ok = (n, v, c = true) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const css = wp ? (await Promise.all(['common', 'forms', 'list-tables', 'buttons', 'admin-menu'].map((n) => readFile(`${wp}/${n}.css`, 'utf8')))).join('\n') : 'table{width:100%}';
const strana = (...a) => execFileSync('php', [`${R}/tools/skusky/rusnovodici-strana.php`, ...a], { encoding: 'utf8' }), POLOZKY = ['Prehľad', 'Map editor', 'Plán vývoja', 'Rušňovodiči <span class="awaiting-mod">2</span>', 'Misie', 'Modely a súpravy', 'Vozidlá hráčov'];
for (const [n, a, w] of [['zoznam', [], 1360], ['hrac', ['2'], 1360], ['zoznam-mobil', [], 420], ['hrac-mobil', ['2'], 420]]) {
  const m = w < 700, g = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 }), html = strana(...a); ok(n + ': bez chýb PHP', !/(Warning|Notice|Fatal error|SQL):/.test(html));
  await g.setContent(`<!doctype html><html lang="sk"><style>${css}
body{position:relative;height:auto;background:#f0f0f1;margin:0;font:13px/1.4 -apple-system,"Segoe UI",Roboto,sans-serif}#wpcontent{margin:0 0 0 ${m ? 0 : 160}px;padding:10px 0 30px 20px;height:auto}.lm{position:absolute;left:0;top:0;bottom:0;width:160px;background:#2c3338;color:#f0f0f1;padding-top:8px}.lm b{display:block;background:#2271b1;padding:9px 12px;font-size:14px;margin-bottom:6px}.lm span.p{display:block;padding:5px 12px}.lm .akt{font-weight:600;color:#fff}.lm .awaiting-mod{display:inline-block;background:#d63638;color:#fff;border-radius:9px;min-width:18px;text-align:center;font-size:11px;line-height:1.6}</style><body class="wp-core-ui wp-admin">${m ? '' : `<div class="lm"><b>My Trains</b>${POLOZKY.map((p) => `<span class="p${p.startsWith('Ruš') ? ' akt' : ''}">${p}</span>`).join('')}</div>`}<div id="wpcontent">${html}</div></body></html>`);
  if (m) ok(n + ': zmestí sa na šírku', await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await g.screenshot({ path: `${kam}/${n}.png`, fullPage: true }); await g.close();
}
if (process.env.HRA !== '0') {
  const T = Date.now(), den = 864e5, prof = (tresty) => ({ uroven: 8, xp: 6120, peniaze: 48200, odznaky: [], misie: 61, km: 2501, do: 6400, od: 4900, body: 4210, havarie: 1, zavinene: 1, zamky: {}, tresty });
  let tresty = { b: 12, z: 1, e: 18000, s: T + den / 2, sp: 1 }, ziadost = null, posledne = null, rv = null; const spravy = [{ id: 3, cas: T - 6e5, co: 'odmena', text: 'Odmena od správcu 2 000 €.', dovod: 'Mesiac bez nehody', kto: 'spravca' }, { id: 2, cas: T - 72e5, co: 'nehoda', text: 'Zavinená nehoda: zrážka s vlakom alebo vozňami. Pokuta 10 000 €, trestné body +6, spolu 12 z 12.', dovod: '', kto: 'hra' }];
  const CFG = () => ({ version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Rýchly Jožo', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', kartaUrl: '/api/karta', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: prof(tresty) } });
  const srv = http.createServer(async (q, o) => {
    const u = decodeURIComponent(q.url.split('?')[0]), json = (x) => { o.setHeader('Content-Type', 'application/json'); o.end(JSON.stringify(x)); };
    if (u === '/api/rusnovodic') {
      let t = ''; for await (const c of q) t += c; const i = (posledne = JSON.parse(t));
      if (i.akcia === 'posunnehoda') { tresty = { ...tresty, b: 9 }; return json({ vinny: true, peniaze: 3000, xp: 200, utek: 0, tb: { n: 3, b: 9, s: 0, d: [] }, profil: prof(tresty) }); }
      if (i.akcia === 'videl') delete (tresty = { ...tresty }).sp; if (i.akcia === 'ziadost') { ziadost = { t: T, text: i.text, stav: 'caka', odp: '' }; tresty = { ...tresty, zi: 1 }; } return json({ spravy, ziadost, profil: prof(tresty) });
    }
    if (u === '/api/sync') return json({ od: 1, hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [], ...(rv ? { rv } : {}) });
    if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG())}</script><script src=/assets/trains.js></script>`); }
    const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
    try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); }
  }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
  const g = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }), okno = g.locator('.mt-rv'), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
  await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online&&MYTN.online.m', null, { timeout: 120000, polling: 300 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await okno.waitFor({ state: 'visible', timeout: 20000 }); await okno.locator('.rv-st').first().waitFor(); ok('peniaze od správcu sa ukážu samy vo vlastnom okne', [await okno.locator('h2').innerText(), await okno.locator('.rv-st b').innerText(), await okno.locator('li').count()], ['Peniaze na účet', 'Odmena od správcu 2 000 €.', 0]); await okno.locator('[data-x]').click();
  await g.locator('[data-m=prof] [data-rv]').click(); await okno.locator('li').first().waitFor(); ok('v okne preukazu je história', await okno.locator('li').count(), 2); await g.screenshot({ path: `${kam}/hra-okno.png` });
  await okno.locator('textarea').fill('krátke'); await okno.locator('form button').click(); ok('krátky dôvod odmietne', (await okno.locator('.rv-ch').innerText()).startsWith('Napíš aspoň'));
  await okno.locator('textarea').fill('Prehliadol som <b>návesť</b>, dám si pozor.'); await okno.locator('form button').click(); await okno.getByText('Čaká na odpoveď').waitFor(); ok('žiadosť odišla a formulár zmizol', [posledne.akcia, await okno.locator('form').count(), await okno.locator('.rv-st b b').count()], ['ziadost', 0, 0]);
  await okno.locator('[data-x]').click(); ok('v profile je tlačidlo', await g.locator('[data-m=prof] [data-rv]').innerText(), 'Žiadosť čaká na odpoveď'); await g.locator('[data-m=prof]').screenshot({ path: `${kam}/hra-profil.png` });
  tresty = { b: 6, zk: { do: T + 7 * den, dovod: 'preukaz ti bol pozastavený 3-krát za 30 dní' } }; ziadost = null; rv = { sp: 0, zk: tresty.zk.do }; await g.evaluate(() => MYTN.online.sync()); await okno.waitFor({ state: 'visible' }); await okno.locator('.rv-st.zle').waitFor(); ok('zákaz príde počas hry', (await okno.locator('.rv-st b').first().innerText()).startsWith('Zákaz jazdy online')); await g.screenshot({ path: `${kam}/hra-zakaz.png` });
  await okno.locator('[data-x]').click(); await g.locator('[data-m=rezim] button').nth(1).click(); await g.locator('[data-m=go]').click(); await okno.waitFor({ state: 'visible' }); ok('jazda online sa so zákazom neotvorí', await g.locator('.jo:visible').count(), 0); await okno.locator('[data-x]').click();
  rv = null; tresty = { b: 6 }; ok('voľná jazda ide', await g.evaluate(async () => { document.querySelector('[data-m=rezim] button').click(); document.querySelector('[data-m=go]').click(); return MYTN.S.run; }));
  await g.evaluate(async () => { MYTN.posunU.u = { id: 5, nazov: 'Skúška', kroky: [{}], sady: [], i: 0 }; MYTN.tvrdo('zarážadla', 24); await new Promise((r) => setTimeout(r, 1200)); document.querySelector('.mt-odvol').classList.add('on'); /* prechod robí vypnutý requestAnimationFrame */ await new Promise((r) => setTimeout(r, 1500)); }); ok('tvrdý náraz pri posune jazdu ukončí', [posledne.akcia, posledne.kmh, await g.locator('.mt-odvol').isVisible(), await g.evaluate(() => MYTN.S.run)], ['posunnehoda', 24, true, false]); await g.screenshot({ path: `${kam}/hra-posun.png` });
  ok('bez chýb v hre', chyby, []); srv.close();
}
console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); await b.close(); process.exitCode = zle ? 1 : 0;
