// Hráč si počas jazdy v menu vyberie inú stanicu a hneď tam začne ako cestujúci: stanica sa musí najprv načítať.
// HRA=/tmp/nova node tools/skusky/zmena-stanice.mjs [Senec]   (treba zostavenú hru, asi pol minúty)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(process.env.HRA || path.resolve(import.meta.dirname, '../..')), kam = process.argv[2] || 'Senec';
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 9, xp: 6000, peniaze: 100, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  if (u.startsWith('/api/')) { o.setHeader('Content-Type', 'application/json'); return o.end(JSON.stringify({ od: 1, vez: [], hraci: [], dispecer: null, spravy: [], zasahy: [], havarie: [] })); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const d = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.wasm': 'application/wasm' }[path.extname(f)] || 'application/octet-stream'); o.end(d); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 800, height: 500 } });
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.online&&MYTN.online.m', null, { timeout: 180000 });
const r = await g.evaluate(async (kam) => { const M = MYTN, i = M.net.stations.findIndex((s) => s.name === kam), z = M.net.stations[M.sel.st].name; document.querySelector('.mt-menu [data-m=go]').click(); for (let k = 0; k < 40 && !M.S.run; k++) await new Promise((q) => setTimeout(q, 250)); const ide = M.S.run; M.choose(i); const t = document.querySelector('.mt-toast').textContent; try { await M.cestStart(i, 0); } catch (e) { return { z, ide, t, pad: String(e.message) }; } return { z, ide, t, x: Math.round(Math.hypot(M.peso.x - M.net.stations[i].x, M.peso.z - M.net.stations[i].z)) }; }, kam);
const ok = !r.pad && r.x < 500; console.log(ok ? 'ok  ' : 'ZLE ', JSON.stringify(r)); await b.close(); srv.close(); process.exitCode = ok ? 0 : 1;
