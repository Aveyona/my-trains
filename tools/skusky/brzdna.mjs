// Rada „brzdi“ podľa skutočného vlaku: každý vlak začne brzdiť presne tam, kde to povie návod, a musí zastať pred miestom. Brzdí po stupňoch na šiesty stupeň, ako opatrný hráč.
// node tools/skusky/brzdna.mjs [vsetko]   (treba zostavenú hru a balík playwright; trvá asi minútu)   SKLON=-0.01 = klesanie 10 promile
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { brzdna } from '../../src/brzdna.js';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..');
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {} };
const srv = http.createServer(async (q, o) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const x = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(x); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), g = await b.newPage(), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
const SADY = [['754', 'BDT,BDT,BDT'], ['750', 'EAS,EAS,EAS,EAS,EAS,EAS,EAS,EAS,EAS'], ['350', 'BDT,BDT,BDT,BDT,BDT,BDT,BDT,BDT,BDT'], ['742', 'EAS,EAS,EAS'], ['350', ''], ['754', 'PV,PV,PR'], ['350', 'BMZ,BMZ,BMZ,BDG,WRM,BMP,BMP,AMP'], ['742', Array(18).fill('EAS').join()], ['750', Array(12).fill('RIS').join()], ['812', 'PRI']]; await g.addInitScript((s) => { window.SADY = s; }, SADY);
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 300 });
// zábrzdná dráha podľa fyziky hry; vlak pritom stojí na mieste, len sa ráta dráha, aby skúška nezávisela od trate
const V = await g.evaluate(async (sklon) => {
  const M = MYTN; M.go(); for (let i = 0; i < 300 && !M.S.run; i++) await new Promise((r) => setTimeout(r, 100)); window.requestAnimationFrame = () => 0; if (M.S.start) M.start.zrus(); const { S, vlak, jazda1 } = M, P = M.spec(), bol = { mass: P.mass, bv: P.bv }, L = []; vlak.move = (x) => Math.abs(x);
  const sady = [['3202', 'HTU,HGU,HTA,HTA,HDE,HTY'], ...window.SADY]; for (const [rus, voz] of sady) { const q = M.RUSNE[rus] || Object.values(M.RUSNE).find((x) => x.id === rus); if (!q) { L.push({ rus, voz, chyba: 'rušeň nie je' }); continue; } const sp = q.spec; P.mass = sp.mass; P.bv = sp.bv; vlak.set(voz ? voz.split(',') : [], P);
    for (const kmh of [30, 50, 80, 100].filter((x) => x <= sp.vmax)) { Object.assign(S, { v: kmh / 3.6, power: 0, tract: 0, brake: 0, cyl: 0, emerg: false, rev: 1, havaria: null, ended: false }); jazda1.nova(); vlak.sklon = 0; S.dist = 0; jazda1.brzda(0.01, 0); S.grade = Math.sin(sklon); const b = jazda1.brzdenie(); let t = 0; while (S.v > 0.05 && t < 400) { S.pitch = sklon * (vlak.voz.length + 2) / 2; S.brake = Math.min(6 + (kmh > 40 ? Math.min(2, Math.round(-sklon * 100)) : 0), Math.floor(t / 0.5) + 1); S.power = 0; M.physics(0.05); t += 0.05; } L.push({ rus, voz, kmh, b, draha: S.dist, t, nakl: !vlak.vezie && vlak.voz.length > 3 }); }
  } Object.assign(P, bol); return L;
}, +(process.env.SKLON || 0)).catch((e) => [{ chyba: String(e).slice(0, 900) }]);
let zle = 0; for (const q of V) { if (q.chyba) { zle++; console.log('ZLE', q.rus || '', q.chyba); continue; } const v = q.kmh / 3.6, m = (n, b) => Math.round(brzdna(v, 0, n, b)), rady = [m(q.nakl, q.b), m(false, q.b)] /* druhá = misia s ľuďmi, tam návod berie menšiu rezervu */, ok = q.draha <= Math.min(...rady) + 5; if (!ok) zle++; console.log(ok ? 'OK ' : 'ZLE', q.rus.padEnd(5), (q.voz || 'bez vozňov').slice(0, 27).padEnd(28), `${q.kmh} km/h: rada ${rady.join(' / ')} m, doteraz ${m(q.nakl)} / ${m(false)} m, zastal po ${Math.round(q.draha)} m, ${q.b.a.toFixed(2)} m/s²`); }
console.log(chyby.length || zle ? `CHYBY ${zle} ${chyby.join(' | ')}` : 'všetko sedí'); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
