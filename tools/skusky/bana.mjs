// Podzemná banská železnica v Kremnici, Hodruši alebo Pezinku: ponuka vozidla, jazda s vozíkmi celou chodbou a obrázky z kabíny aj zvonku.
// node tools/skusky/bana.mjs [priečinok na obrázky]   BANA=Hodruša alebo Pezinok, inak Kremnica (treba zostavenú hru a playwright; asi pol minúty, s obrázkami minúta)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), kam = process.argv[2], ME = process.env.BANA || 'Kremnica', [KON, DO] = { Kremnica: [25175, 330], 'Hodruša': [25185, 20], Pezinok: [25195, 5] }[ME]; if (kam) await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, hrac: null };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script type=module src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), g = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: +(process.env.DSF || 1) }), chyby = [], V = [], over = (n, s, ok) => { V.push(ok); console.log(ok ? 'OK  ' : 'ZLE ', n, JSON.stringify(s)); };
g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 700)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready', null, { timeout: 40000 }).catch((e) => { console.log(chyby.join('\n')); throw e; }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const hotova = () => g.waitForFunction('MYTN.S.ready', null, { timeout: 60000 }), stav = () => g.evaluate(() => ({ rusen: document.querySelector('[data-m=rusen]').value, stanica: document.querySelector('[data-m=st]').value, supr: document.querySelector('[data-m=supr]').value }));
const stanica = async (n) => { await g.evaluate((n) => { const i = document.querySelector('[data-m=st]'); i.focus(); i.value = n; i.dispatchEvent(new Event('input', { bubbles: true })); const B = [...document.querySelectorAll('.list button[data-i]')]; (B.find((q) => q.textContent.trim().startsWith(n)) || B[0]).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); }, n); await hotova(); return stav(); };
let s = await stanica(ME + ', baňa'); over('stanica v bani', s, s.rusen === 'banik' && s.stanica === ME + ', baňa' && s.supr === 'bana');
let q = await g.evaluate(() => ({ podz: MYTN.net.podz, hrany: MYTN.net.list.map((e) => e.rz).filter((v, i, a) => a.indexOf(v) === i), pocet: MYTN.net.list.length })); over('v podzemí je len banská koľaj', q, q.podz && q.hrany.length === 1 && q.hrany[0] === 600 && q.pocet === 10);
await g.evaluate(() => document.querySelector('[data-m=go]').click());
const foto = async (n, view, kroky = 40) => { if (!kam) return; await g.evaluate(async ([v, k]) => { const M = MYTN; M.S.view = v; M.S.light = 1; M.S.brake = 10; for (let i = 0; i < k; i++) { M.step(0.001); M.draw(); await new Promise((r) => setTimeout(r, 30)); if (i > 8 && !M.renderer.poslCaka) break; } M.draw(); for (const e of document.querySelectorAll('#mytn-app > *')) if (!e.querySelector('canvas') && e.tagName !== 'CANVAS') e.style.visibility = 'hidden'; if (v) for (let i = 0; i < 40; i++) M.step(0.05);  M.draw(); }, [view, kroky]); await g.screenshot({ path: `${kam}/${n}.png` }); };
const jazda = (m, ms = 20000) => g.evaluate(async ([ciel, ms]) => {
  const M = MYTN, { S, net, vlak, I } = M; if (M.start.preskoc) M.start.preskoc(); S.rucka = 0; S.rev = 1; let m = 0, max = 0; const t0 = performance.now();
  for (let i = 0; i < 90000 && m < ciel && performance.now() - t0 < ms; i++) { const k = Math.abs(S.v) * 3.6, l = Math.min(10, I.lim || 10); S.brake = k > l + 0.6 ? 4 : 0; S.power = k < l - 1 ? 8 : k > l ? 0 : 3; M.step(0.1); m += Math.abs(S.v) * 0.1; max = Math.max(max, k); if (i % 50 === 0) await new Promise((r) => setTimeout(r)); if (m > 100 && k < 0.05) break; }
  S.power = 0; S.brake = 0; return { m: Math.round(m), max: Math.round(max * 10) / 10, y: Math.round(net.y(S.front.e, S.front.s) * 10) / 10, e: S.front.e, voz: vlak.voz.length, konc: S.ended, havaria: !!S.havaria, hv: S.hv };
}, [m, ms]);
await foto('1-nakladka-kabina', 0); await foto('2-nakladka-zvonku', 1);
let j = await jazda(ME === 'Pezinok' ? 330 : 500); over('rozjazd s vozíkmi', j, j.m >= 330 && j.max > 6 && j.max < 12 && j.voz === 10); await foto('3-chodba-kabina', 0); await foto('4-chodba-zvonku', 1);
j = await jazda(DO); over('do výhybne', j, j.m >= DO); await foto('5-vyhybna', 0); await foto('5b-vyhybna-zvonku', 1); j = await jazda(2000, 30000); over('na koniec pri výťahu', j, j.e === KON && !j.havaria); await foto('6-vytah', 0); await foto('7-vytah-zvonku', 1);
await g.evaluate(() => { const l = document.querySelector('[data-m=leave]'); if (l) l.click(); }); s = await stanica('Kremnica'); q = await g.evaluate(() => ({ podz: MYTN.net.podz, rz: MYTN.net.list.some((e) => e.rz === 600) })); over('späť na povrchu', { ...s, ...q }, s.rusen !== 'banik' && !q.podz && !q.rz);
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'bez chýb'); await b.close(); srv.close(); process.exitCode = V.every(Boolean) && !chyby.length ? 0 : 1;
