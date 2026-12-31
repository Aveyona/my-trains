// Zatvára a otvára všetky priecestia okolo zadaných staníc a počíta autá, ktoré vojdú na koľaje, keď je priecestie už dlhšie zatvorené.
// Nepozorný vodič (asi 3 zo 100 pri priecestí bez závor) je zámer a ráta sa zvlášť. node tools/skusky/priecestia.mjs [minút 30] [hodina 15] [stanica…]   (treba zostavenú hru)
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), kam = '', TEL = !!process.env.TELEFON; if (kam) await mkdir(kam, { recursive: true });
const CFG = { version: 't', test: 1, track: '/assets/siet/', trackVer: '', grafikon: '/assets/grafikon.json', trate: '/assets/trate.json', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); } try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] }), g = await b.newPage({ viewport: { width: 1100, height: 620 }, hasTouch: TEL, isMobile: TEL }), chyby = []; g.setDefaultTimeout(240000); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 700)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.ai.trate', null, { timeout: 180000 });
const [, , MIN = '30', HOD = '15', ...ST] = process.argv; if (!ST.length) ST.push('Svrčinovec', 'Čierne pri Čadci'); let vsetko = 0; g.on('console', (m) => m.text().startsWith('VJAZD ') && console.log('  ' + m.text()));
for (const st of ST) {
  const r = await g.evaluate(async ([st, MIN, HOD]) => {
    const M = MYTN, { S, net } = M, cak = (ms) => new Promise((q) => setTimeout(q, ms)); if (!window.W) { window.requestAnimationFrame = () => 0; M.stop = true; const W = (window.W = { d: +new Date('2026-12-30T14:00:00Z'), t: performance.now(), n: 0 }); Date.now = () => W.d; performance.now = () => W.t; M.ai.max = 0; M.odvol.ukaz = () => {}; }
    const W = window.W, i = net.stations.findIndex((s) => s.name === st); if (i < 0) return { st, chyba: 'stanica sa nenašla' }; await M.goTo(i, true); S.run = true; S.havaria = null; M.setHour(HOD); const C = M.zrazkyV.h.cars, H = new Map(), T = new Map(), bol = new Set(), mimo = new Set(), o = { st, mimo: 0, aut: 0, nepozorni: 0, zle: 0 };
    const krok = async (dt) => { W.d += dt * 1000; W.t += dt * 1000; S.v = 0; M.step(dt); if (++W.n % 25 === 0) await cak(2); }; for (let k = 0; k < 600; k++) await krok(0.1);
    o.priecestia = C.groups.filter((g) => C.lines.some((l) => l.x.some((x) => x.G === g))).map((g) => [Math.round(g.x), Math.round(g.z), g.bar ? 'závory' : g.bez ? 'kríž' : 'svetlá', C.lines.filter((l) => l.x.some((x) => x.G === g)).length]); o.vsetkych = C.groups.length;
    for (let k = 0; k < MIN * 600; k++) {
      const zav = Math.floor(W.t / 45000) % 2; for (const g of C.groups) { g.rucne = zav ? 2 : 1; } await krok(0.1); const LX = C.cars; o.aut = Math.max(o.aut, LX.length);
      if (k % 5 === 0) for (const c of LX) { if (c.x === undefined || c.zr || mimo.has(c)) continue; const n = net.near(c.x, c.z, 6); if (n > 1.4 || C.groups.some((g) => Math.hypot(g.x - c.x, g.z - c.z) < 30)) continue; const y = net.yNear(c.x, c.z, 6); if (y === null || y === undefined || Math.abs(y - c.y) > 2.6) continue; mimo.add(c); o.mimo++; console.log('VJAZD mimo priecestia ' + JSON.stringify({ xz: [Math.round(c.x), Math.round(c.z)], vyska: +(c.y - y).toFixed(1), v: +c.v.toFixed(1), k: c.k, cesta: [c.l.c, c.l.f.b || '', Math.round(c.l.len), Math.round(c.s), c.d], najblizsie: Math.round(Math.min(...C.groups.map((g) => Math.hypot(g.x - c.x, g.z - c.z)))) })); }
      for (const g of C.groups) { if (!g.closed) { T.delete(g); continue; } const t = T.get(g) || 0; T.set(g, t + 0.1);
        for (const c of LX) { if (c.x === undefined || c.zr) continue; const D = Math.hypot(c.x - g.x, c.z - g.z); if (D > 60) continue; const kl = c, n = net.near(c.x, c.z, 12); let h = H.get(c); if (!h) H.set(c, (h = [])); if (k % 5 === 0) { h.push([+t.toFixed(0), c.l.id, Math.round(D), +c.v.toFixed(1), +(+(c.gapX ?? 0)).toFixed(0)]); if (h.length > 14) h.shift(); }
          if (t > 6 && n < 1.6 && !bol.has(kl)) { bol.add(kl); const x = c.l.x.find((q) => q.G === g); if (c.nep) o.nepozorni++; else { o.zle++; console.log('VJAZD ' + JSON.stringify({ g: [Math.round(g.x), Math.round(g.z), g.bar ? 'závory' : g.bez ? 'kríž' : 'svetlá'], t: +t.toFixed(0), k: c.k, v: +c.v.toFixed(1), D: Math.round(D), cesta: [c.l.c, c.l.f.b || '', Math.round(c.l.len), Math.round(c.s), c.d], maPriecestie: x ? Math.round((x.s - c.s) * c.d) : 'nie', tr: c.tr ? c.tr.length : 0, h })); } } } }
      if (k % 600 === 0) for (const c of bol) if (!LX.includes(c)) bol.delete(c);
    } return o;
  }, [st, +MIN, +HOD]); vsetko += r.zle || 0; console.log(JSON.stringify(r));
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3).join(' | ') : 'na zatvorené priecestie vošlo ' + vsetko + ' pozorných vodičov'); await b.close(); srv.close(); process.exitCode = chyby.length || vsetko ? 1 : 0;
