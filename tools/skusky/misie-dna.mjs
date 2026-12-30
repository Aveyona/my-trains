// Misie dňa vo výbere jazdy: časť „Misie dňa“ na počítači a telefóne, presun do inej stanice, údaje vo vlakovom príkaze a prijatie na začiatku trasy.
// node tools/skusky/misie-dna.mjs /tmp/obr    (treba zostavenú hru, php, balík playwright; CHROME = cesta k prehliadaču, PODUJATIA = súbor pre misie-dna.php). Posledný riadok je „bez chýb“ alebo zoznam chýb.
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2] || '/tmp/dna'; await mkdir(kam, { recursive: true });
const DNA = JSON.parse(execFileSync('php', ['tools/skusky/misie-dna.php', ...(process.env.PODUJATIA ? [process.env.PODUJATIA] : [])], { cwd: R, env: { ...process.env, JSON: '1' } }));
const profil = { uroven: 1, xp: 40, peniaze: 1200, odznaky: [], misie: 0, km: 0, do: 100, od: 0, body: 0, zamky: { dialka: '2 splnené misie', rychlik: 'úroveň 2' } };
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', depoSprava: { url: '/api/model', modely: {} }, misie: { hlavne: DNA, bocne: {}, druhy: {}, obt: { lahka: 1, normalna: 2, narocna: 5 } }, hrac: { id: 1, meno: 'Skúška', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/api/sync') { o.setHeader('Content-Type', 'application/json'); return o.end(JSON.stringify({ od: 1, hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [] })); }
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG).replace(/</g, '\\u003c')}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), zle = [], over = (ok, t) => { if (!ok) zle.push(t); console.log(ok ? 'ok  ' : 'ZLE ', t); };
for (const [n, v] of [['pc', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }], ['tel', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }]]) {
  const g = await b.newPage(v); g.on('pageerror', (e) => over(0, n + ': ' + String(e.stack || e).slice(0, 400))); await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo&&MYTN.S.ready&&MYTN.graf&&MYTN.online.m', null, { timeout: 120000, polling: 300 });
  await g.evaluate(async () => { window.requestAnimationFrame = () => 0; const O = MYTN.online, s = O.st.findIndex((q) => q.name === 'Liptovská Teplá'); O.vy = { typ: 'nakladny', ako: 'misia', rus: '', supr: {} }; MYTN.sel.st = s; await O.vstup(O.h.karta()); O.vy.st = s; O.vyKresli(O.vyKarta); await new Promise((r) => setTimeout(r, 900)); });
  const riadok = (t) => g.locator('.jz[data-v]', { hasText: t }).first();
  over((await g.locator('.jo .lab').first().textContent()) === 'Misie dňa', n + ' časť Misie dňa je prvá'); await g.screenshot({ path: `${kam}/${n}-zoznam.png` });
  let hra = 0; for (const [i, m] of DNA.entries()) {
    await riadok(m.nazov).click(); await g.waitForTimeout(250); const s = await g.evaluate(() => { const J = document.querySelector('.jo'), O = MYTN.online; return { st: O.meno(O.vy.st), typ: O.vy.typ, h: J.querySelector('.jo-v h3')?.textContent, t: J.querySelector('.jo-v').textContent, dis: J.querySelector('[data-g]').disabled, a: J.querySelector('.jo-v a')?.href, zn: [...J.querySelectorAll('.jz[aria-pressed=true] .zn2')].map((q) => q.textContent).join() }; });
    over(s.st === m.zac && s.h === m.nazov && s.t.includes(m.t) && (!m.dna.info || s.t.includes(m.dna.info)) && (!m.dna.zdroj.url || s.a === m.dna.zdroj.url), `${n} ${m.nazov}: ${m.zac} – ${m.ciel}`); if (!s.dis) hra++; else console.log('     nedá sa začať:', s.zn, s.t.slice(-120));
    if (i < 2) { if (n === 'tel') await g.evaluate(() => MYTN.online.joKrok('prikaz')); await g.waitForTimeout(500); await g.screenshot({ path: `${kam}/${n}-prikaz-${i}.png` }); } if (n === 'tel') await g.evaluate(() => MYTN.online.joKrok('zoznam'));
  }
  over(hra >= DNA.length - 1, `${n} dá sa začať ${hra} z ${DNA.length}`); await g.close();
}
console.log(zle.length ? JSON.stringify(zle, null, 1) : 'bez chýb'); await b.close(); srv.close();
