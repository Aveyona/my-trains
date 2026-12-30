// Koľajový plán stanice: hra v prehliadači s napodobeným serverom premávky (skutočná trieda Kolajisko), snímky na počítači a mobile.
// CHROME=… node tools/skusky/plan.mjs "Ružomberok" [HH:MM:SS]   (treba zostavenú hru; snímky idú do VYSTUP, predvolene /tmp/skusky)
import http from 'node:http';
import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [, , ST = 'Ružomberok', CAS = '08:58:00'] = process.argv, V = process.env.VYSTUP || '/tmp/skusky'; mkdirSync(V, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 9, xp: 6000, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 1280, height: 720 }, hasTouch: true }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate&&MYTN.online&&MYTN.online.m', null, { timeout: 120000 });
await g.evaluate(async ([ST, CAS]) => {
  const t0 = Date.parse('2026-12-30T' + CAS + '+01:00'), p0 = performance.now(); Date.now = () => t0 + performance.now() - p0; window.requestAnimationFrame = () => 0; MYTN.stop = true;
  const { Kolajisko } = await import('/server/premavka/kolajisko.mjs'), O = MYTN.online, st = O.st.findIndex((s) => s.name === ST); if (st < 0) throw new Error('niet stanice ' + ST);
  const K = new Kolajisko([], { stoji: () => 0, posli: () => 0, posliDis: (d) => O.kol.sprava(d), vsetkym: (d) => O.kol.sprava(JSON.parse(JSON.stringify(d))) }); K.vypravca(1); window.K = K; window.poslane = [];
  O.h.spojenie = () => ({ prihl: 1, posli: (d) => { window.poslane.push(d); if (d.k === 'vyp') K.prikaz(1, d); return true; } }); O.h.riadZam = () => ''; O.sync = async () => 0; O.zapis = () => 0; O.graf.zmena = true; O.graf.dnes(); O.dispecer = { id: 1, meno: 'Skuska', ur: 9 }; O.map.hidden = false; O.prepni(true); O.vyberStan(st); await O.plan.otvor(st); O.plan.kresli();
}, [ST, CAS]);
const snim = async (n) => { await g.waitForTimeout(300); await g.screenshot({ path: `${V}/plan-${n}.png`, timeout: 60000 }); };
await snim('pocitac'); await g.setViewportSize({ width: 390, height: 780 }); await g.evaluate(() => MYTN.online.kresli()); await snim('mobil');
if (process.env.KROKY) { const { default: kroky } = await import(path.resolve(process.env.KROKY)); await g.setViewportSize({ width: 1280, height: 720 }); await g.evaluate(() => MYTN.online.kresli()); await kroky(g, snim); }
console.log(await g.evaluate(() => { const D = MYTN.online.plan.D; return D && { kolaje: D.K.length, vyhybky: D.V.length }; }), chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); if (chyby.length) process.exitCode = 1;
