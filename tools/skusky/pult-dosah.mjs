// Čo sa dá na pulte každého vozidla stlačiť: funkcie, ktoré nie sú v ponuke Funkcie rušňovodiča, musia mať na pulte prvok, na ktorý hráč zo sedadla dovidí a trafí ho myšou aj prstom.
// node tools/skusky/pult-dosah.mjs [vsetky, 1/3 alebo čísla vozidiel]   (OKNO=740x340 MOBIL=1 = telefón; treba zostavenú hru a playwright)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = 'vsetky'] = process.argv.slice(2);
const CFG = { version: 't', ...(process.env.NAOZAJ ? {} : { test: 1 }), track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const [W, H] = (process.env.OKNO || (process.env.MOBIL ? '740x340' : '1366x768')).split('x').map(Number), NAJM = +process.env.NAJMENEJ || (process.env.MOBIL ? 16 : 12); // najmenší priemer miesta na obrazovke v bodoch
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: W, height: H }, ...(process.env.MOBIL ? { isMobile: true, hasTouch: true } : {}) }), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500))); let zle = 0;
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
const V = await g.evaluate(() => MYTN.RUSNE.map((r) => String(r.id))), m = /^(\d+)\/(\d+)$/.exec(ids), zoz = ids === 'vsetky' ? V : m ? V.filter((_, i) => i % +m[2] === m[1] - 1) : ids.split(',');
for (const id of zoz) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); if (![...a.options].some((o) => o.value === id)) a.add(new Option(id, id)); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 100 });
  const v = await g.evaluate(async ([W, H]) => {
    const M = MYTN, S = M.S, T = M.stierace.T; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 60)); M.start.zrus(); const h = document.querySelector('.mt-help'); if (h) h.hidden = true; S.view = 0; S.sit = 0; M.look.yaw = M.look.pitch = 0; for (let i = 0; i < 6; i++) M.step(0.05); M.pose(); M.draw();
    const C = M.cabCam, o = {}, m3 = new T.Vector3(); for (const [n, ids] of Object.entries({ svetla: ['svetla'], stierace: ['stierace'], smer: ['smer'], rychlobrzda: ['hribik'], hukacka: ['hukacka'], vysielacka: ['vysiel', 'telefon', 'mikro'], radio: ['autoradio'], zapisnik: ['zapisnik'] })) {
      let naj = -1; for (const id of ids) { const p = M.prv.miesto(id); if (!p) continue; if (M.prv.da && !M.prv.da(id)) { naj = 99; continue; } /* ostáva v ponuke */ const d = m3.copy(p).sub(C.position), c = d.length(), y = Math.max(-2.6, Math.min(2.6, Math.atan2(-d.x, -d.z))), q = Math.max(-1.1, Math.min(0.8, Math.asin(d.y / c))); C.quaternion.setFromEuler(new T.Euler(q, y, 0, 'YXZ')); C.updateMatrixWorld(); const s = p.clone().project(C), sx = (s.x + 1) / 2 * W, sy = (1 - s.y) / 2 * H;
        const N = 24, K = 3, B = []; for (let j = -N; j <= N; j++) for (let i = -N; i <= N; i++) { const x = sx + i * K, z = sy + j * K; if (x < 0 || z < 0 || x > W || z > H || s.z > 1) continue; B.push([i, j, ids.includes(M.prv.najdi(x / W * 2 - 1, 1 - z / H * 2))]); }
        let r = 0; const zl = B.filter((k) => !k[2]); for (const k of B) if (k[2]) { let q = N; for (const l of zl) q = Math.min(q, Math.hypot(l[0] - k[0], l[1] - k[1])); r = Math.max(r, q); } naj = Math.max(naj, Math.round(2 * r * K)); }
      o[n] = naj < 0 ? 99 : naj; } /* 99 = pult ho nemá alebo je primalý, ukáže ho ponuka */ return o;
  }, [W, H]);
  const zl = Object.entries(v).filter(([, d]) => d < NAJM).map(([n, d]) => (d < 0 ? n + ' chýba' : `${n} ${d} b.`)); console.log(id, zl.length ? 'CHYBA ' + zl.join(', ') : 'dobre', JSON.stringify(v)); zle += zl.length;
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb stránky', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
