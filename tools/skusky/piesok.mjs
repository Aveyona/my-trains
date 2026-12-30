// Piesok a šmyk (src/pristroje.js, prvky.js, klavesy.js): klik na skutočné miesto prepínača, hlášky, kláves, spotreba, zvuk, zrnká pri kolesách,
// kontrolky Záver a Prietok a pri akom ťahu sa kolesá šmýkajú na suchu, v daždi a na snehu.
// node tools/skusky/piesok.mjs [rušne, inak 163,131,754] [priečinok na obrázky]   (MOBIL=1 = dotykový telefón; treba zostavenú hru, balík playwright; CHROME = cesta k prehliadaču)
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(import.meta.dirname, '../..'), [ids = '163,131,754', kam = ''] = process.argv.slice(2);
const CFG = { version: 't', ...(process.env.NAOZAJ ? {} : { test: 1 }), track: '/assets/siet/', trackVer: '', okolia: {}, supravy: null, modely: {}, depoSprava: { url: '/api/model', modely: {} }, hrac: { id: 1, meno: 'Skuska', nonce: 'a', nonceUrl: '/n', sync: '/api/sync', misia: '/api/m', mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/api/farba', profil: { uroven: 1, xp: 0, peniaze: 0, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 } } };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(CFG)}</script><script src=/assets/trains.js></script>`); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ ...(process.env.MOBIL ? { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } : { viewport: { width: 1366, height: 768 } }) }), chyby = []; g.on('console', (m) => /ms$/.test(m.text()) && console.log(m.text())); g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 500)));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction('window.MYTN&&MYTN.depo', null, { timeout: 90000 });
const { mkdirSync } = await import('node:fs'); if (kam) mkdirSync(kam, { recursive: true }); let zle = 0;
await g.evaluate(() => { window.requestAnimationFrame = () => 0; });
for (const id of ids.split(',')) {
  await g.evaluate((id) => { MYTN.S.run = false; const a = document.querySelector('[data-m=rusen]'); a.value = id; a.dispatchEvent(new Event('change', { bubbles: true })); }, id); await g.waitForFunction('MYTN.S.ready', null, { timeout: 60000, polling: 100 });
  const v = await g.evaluate(async () => {
    const M = MYTN, S = M.S, X = [], O = {}, R = (k, t) => { if (!k) X.push(t); }; document.querySelector('[data-m=go]').click(); await new Promise((r) => setTimeout(r, 60)); M.start.zrus(); const h = document.querySelector('.mt-help'); if (h) h.hidden = true;
    const p = M.prist, q = M.prv, toast = () => document.querySelector('.mt-toast').textContent, f = []; const fuk = M.snd.puff; M.snd.puff = (a) => f.push(a);
    S.view = 0; S.sit = S.sit < 0 ? 0 : S.sit; M.step(0.02); M.draw(); M.scene.updateMatrixWorld(true);
    // klik presne na prvok: nájde sa ten istý, nie sused
    const V = M.cabCam.position.clone(), ids = (M.cab.prvky || []).map((k) => k.id), klik = (id) => { const w = q.miesto(id, V.clone()), c = M.cabCam.quaternion.clone(); M.cabCam.lookAt(w); M.cabCam.updateMatrixWorld(); const n = w.clone().project(M.cabCam), r = q.najdi(n.x, n.y); M.cabCam.quaternion.copy(c); M.cabCam.updateMatrixWorld(); return r; };
    for (const i of ['piesok', 'zaver', 'prietok']) if (ids.includes(i)) { const r = klik(i); O[i] = r; R(r === i, `klik na ${i} trafil ${r}`); }
    S.vzd = 8; S.v = 0; S.tract = 0; const st = []; for (let i = 0; i < 3; i++) { q.klik('piesok'); st.push(toast()); } O.klik = st; R(/sype stále/.test(st[0]) && /vypnuté/.test(st[1]) && /automaticky/.test(st[2]), 'hlášky po kliku');
    if (ids.includes('zaver')) { q.klik('zaver'); O.zaver = toast(); R(/Nestláča/.test(O.zaver), 'záver nič nepovie'); }
    // kláves
    const kl = () => dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyY', bubbles: true })) && dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyY', bubbles: true })); kl(); R(q.P.piesok === 2, 'kláves nezapol'); kl(); R(q.P.piesok === 1, 'kláves nevrátil automatiku');
    // od akého ťahu sa šmýka
    const poc = M.pocasie, A0 = poc.a, sp = M.spec(), pri = (a, v, pi) => { poc.a = { ...A0, dazd: 0, sneh: 0, ...a }; poc.mokro = a.dazd ? 1 : 0; q.P.piesok = pi; for (let t = 1; t <= 10; t++) { p.smyk = p.sype = 0; S.v = v / 3.6; S.vzd = 8; S.cyl = 0; let mx = 0; for (let i = 0; i < 400; i++) { S.tract = t / 10; const F = S.tract * Math.min(sp.force, sp.power / Math.max(2, S.v)); p.tah(F, 0.02); S.v = v / 3.6; S.vzd = 8; p.piesok = 1; const z = S.run; p.krok(0.02); S.run = z; if (i > 200) mx = Math.max(mx, p.smyk); } if (mx > 0.3) return t; } return 'nikdy'; };
    for (const [n, a] of [['sucho', {}], ['dazd', { dazd: 1 }], ['sneh', { sneh: 1 }]]) for (const v of [0, 35, 80]) O[n + v] = [0, 1, 2].map((pi) => pri(a, v, pi)).join('/'); R(O.dazd35.split('/')[0] >= 5 || O.dazd35.startsWith('nikdy'), 'v daždi pri 35 km/h sa šmýka už pri malom ťahu');
    // sype: spotreba, zvuk, rada
    poc.a = { ...A0, dazd: 1, sneh: 0 }; q.P.piesok = 2; p.piesok = 1; S.v = 10; S.vzd = 8; f.length = 0; S.view = 1; for (let i = 0; i < 100; i++) p.krok(0.02); O.zasoba = p.piesok; O.zvuk = f.slice(0, 3); R(p.piesok < 1 && f.length > 2, 'nesype'); O.zrna = Math.max(0, ...M.scene.children.filter((c) => c.isPoints && c.renderOrder === 6).map((c) => (M.step(0.01), c.geometry.drawRange.count))); R(O.zrna > 20, 'nevidno zrnká piesku');
    q.P.piesok = 0; p.sype = 0; p.tv = p.tk = 20; p.T = {}; p.smyk = 1; p.krok(0.02); O.rada = toast(); R(/uber ťah/.test(O.rada) && /piesok/i.test(O.rada), 'rada pri šmyku'); p.smyk = 0; S.view = 0;
    // kontrolky brzdy
    S.cyl = 2; p.kc = 2; S.emerg = false; for (let i = 0; i < 40; i++) p.krok(0.02); R(p.zaver && !p.prietok, 'záver nesvieti'); S.cyl = 1; p.krok(0.02); R(!p.zaver && p.prietok, 'prietok nesvieti'); S.cyl = 0; for (let i = 0; i < 400; i++) p.krok(0.02); R(!p.zaver && !p.prietok, 'kontrolky nezhasli');
    M.snd.puff = fuk; poc.a = A0; q.P.piesok = 1; return { X, O };
  });
  // skutočná myš alebo prst: prepínač v kabíne a tlačidlo Piesok na obrazovke
  const stlac = (x, y) => (process.env.MOBIL ? g.touchscreen.tap(x, y) : g.mouse.click(x, y)), P = () => g.evaluate(() => MYTN.prv.P.piesok);
  const bod = await g.evaluate(() => { const M = MYTN, S = M.S; S.view = 0; S.v = 0; S.run = true; M.prist.smyk = M.prist.sm8 = 0; M.prv.P.piesok = 1; M.look.yaw = 0; if (!(M.cab.prvky || []).some((q) => q.id === 'piesok')) return null; let n; for (const [yaw, pit] of [[0, -0.5], [0.5, -0.5], [-0.5, -0.5], [1, -0.6], [-1, -0.6], [0, -0.9], [0.8, -0.9], [-0.8, -0.9], [1.4, -0.4], [-1.4, -0.4], [0, -0.1], [0.7, 0], [-0.7, 0]]) { M.look.yaw = yaw; M.look.pitch = pit; M.step(0.001); M.cabCam.updateMatrixWorld(); n = M.prv.miesto('piesok').project(M.cabCam); if (n.z < 1 && Math.abs(n.x) < 0.45 && Math.abs(n.y) < 0.5) break; } const r = document.querySelector('.mt-cv').getBoundingClientRect(); return [r.left + (n.x + 1) / 2 * r.width, r.top + (1 - n.y) / 2 * r.height]; });
  if (bod) { await stlac(...bod); await g.waitForTimeout(80); if ((await P()) !== 2) v.X.push('klik na prepínač v kabíne piesok nezapol ' + bod.map(Math.round)); }
  await g.evaluate(() => { const M = MYTN; M.prv.P.piesok = 1; M.prist.smyk = 0.8; M.S.vzd = 8; M.prist.krok(0.02); M.prist.smyk = 0; }); const T = g.locator('.mt-piesok'); if (!(await T.isVisible())) v.X.push('tlačidlo Piesok sa pri šmyku neukázalo'); else { const o = await T.boundingBox(), c = [o.x + o.width / 2, o.y + o.height / 2]; v.O.tlacidlo = o; await stlac(...c); await g.waitForTimeout(80); if ((await P()) !== 2) v.X.push('tlačidlo Piesok nezapol'); await g.evaluate(() => { for (let i = 0; i < 600; i++) { MYTN.S.vzd = 8; MYTN.prist.krok(0.02); } }); if (!(await T.isVisible())) v.X.push('tlačidlo počas sypania zmizlo'); if (kam) await g.screenshot({ path: `${kam}/${id}-tlacidlo${process.env.MOBIL ? '-mobil' : ''}.jpg`, type: 'jpeg', quality: 88 }); await stlac(...c); await g.waitForTimeout(80); if ((await P()) !== 1) v.X.push('tlačidlo Piesok nevypol'); await g.evaluate(() => MYTN.prist.krok(0.02)); if (await T.isVisible()) v.X.push('tlačidlo ostalo aj po vypnutí'); }
  console.log(id, JSON.stringify(v.O, null, 1)); zle += v.X.length; if (v.X.length) console.log(id, 'CHYBY\n  ' + v.X.join('\n  '));
  if (kam) for (const co of ['kabina', 'vonku']) { await g.evaluate(async (co) => { const M = MYTN, S = M.S, p = M.prist, T = M.cam.position.clone(); M.renderer.lenive = false; M.setHour(co === 'kabina' ? 12 : 13); M.prv.P.piesok = 2; p.piesok = 1; S.vzd = 8; document.querySelector('.mt-toast').className = 'mt-toast'; S.emerg = false; if (co === 'kabina') { S.view = 0; S.brake = 5; S.cyl = 2; S.v = 0; } else { S.view = 1; S.brake = 0; S.cyl = 0; }
    const K = co === 'kabina' ? M.cabCam : M.cam, namier = () => { if (co === 'kabina') { const w = M.prv.miesto('piesok'); if (w) K.lookAt(w); } else { const A = M.vlak.at(0), B = M.vlak.at(6), a = M.net.at(A.e, A.s, {}), b = M.net.at(B.e, B.s, {}), y = M.net.y(A.e, A.s), l = Math.hypot(a.x - b.x, a.z - b.z), x = (a.x - b.x) / l, z = (a.z - b.z) / l; K.position.set(a.x + z * 4 + x * 5, y + 1.3, a.z - x * 4 + z * 5); K.lookAt(T.set(a.x + x, y + 0.6, a.z + z)); } K.updateMatrixWorld(); };
    for (let i = 0; i < 60; i++) { M.step(0.001); namier(); M.draw(); await new Promise((r) => setTimeout(r, 30)); if (i > 6 && !M.renderer.poslCaka) break; }
    for (let i = 0; i < 16; i++) { if (co === 'vonku') S.v = 4; M.step(0.05); } for (let i = 0; i < 40; i++) { namier(); M.draw(); await new Promise((r) => setTimeout(r, 30)); if (i > 4 && !M.renderer.poslCaka) break; } }, co); await g.screenshot({ path: `${kam}/${id}-${co}${process.env.MOBIL ? '-mobil' : ''}.jpg`, type: 'jpeg', quality: 88 }); }
}
console.log(chyby.length ? 'CHYBY ' + chyby.slice(0, 3) : 'bez chýb', zle); await b.close(); srv.close(); process.exitCode = zle || chyby.length ? 1 : 0;
