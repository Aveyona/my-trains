// Misie zlatej bane v prehliadači: robot ich hrá podľa návodu (riadok Teraz a tlačidlá panela), vo dvojici dve stránky naraz. Server je napodobnený, pravý skúša bana-misie.php.
// node tools/skusky/bana-misie.mjs [fara|voda|proti] [priečinok na obrázky]   dlhé rovné úseky preskočí, celá misia trvá asi minútu; OBT = lahka, normalna
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), ID = process.argv[2] || 'fara', kam = process.argv[3], OBT = process.env.OBT || ''; if (kam) await mkdir(kam, { recursive: true });
const J = async (f) => JSON.parse(await readFile(path.join(R, f), 'utf8')), PAR = ID === 'voda' || ID === 'proti', KR = { fara: 5, voda: 4, proti: 5 };
const prof = { uroven: 9, xp: 9000, peniaze: 1000, odznaky: [], misie: 0, km: 0, dalej: 100, od: 0 }, garaz = { vozidla: [], pozicane: [], supravy: [], ceny: {}, vykup: 0.7, zadarmo: [] };
const m = (id, n, eur, a, b = a) => ({ id, n, t: '', eur, xp: 100, hraci: [a, b], ok: 0, zam: '' }), bm = { ma: 1, st: 'Kremnica, baňa', m: [m('fara', 'Prvá fára', 6000, 1), m('voda', 'Voda na koľaji', 12000, 2), m('proti', 'Protivlak', 14000, 2)] };
const cfg = async (id) => ({ version: 't', test: 1, track: '/assets/siet/', trackVer: '', napatie: '/assets/napatie.json', zastavenia: '/assets/zastavenia.json', okolia: {}, supravy: null, modely: {}, cennik: await J('data/cennik.json'), cenyUprav: {}, vzhladUrl: '/x/v', farmy: {}, misie: { hlavne: [], bocne: {}, druhy: {}, bm }, hrac: { id, meno: 'Hráč ' + id, nonce: 'x', garazUrl: '/x/g', kartaUrl: '/x/k', profil: prof, garaz, nonceUrl: '/x/n', sync: '/x/s', misia: '/x/m' + id, mapa: '/assets/mapa-sr.json', farby: {}, farbaUrl: '/x/f' } });
let T = 1e12, G = null; const D = { 1: null, 2: null };
const pre = (u) => { const o = 3 - u, q = D[u], e = D[o]; return { id: G.id, z: G.z, now: T, vedie: u === 1 ? 1 : 0, ob: OBT, k: G.k, k2: G.k2 || 0, pok: G.pok, ev: G.ev.map(([t, d, h, k]) => [t, d, h, k === u ? 1 : 0]), ...(PAR ? { druhy: { meno: 'Hráč ' + o, poz: e && e.poz, vek: e ? T - e.t : -1 } } : {}) }; };
const bmr = (u, b) => { if (b.akcia === 'bmcfg') return { bm }; if (b.akcia === 'bmzac') { if (u === 1) G = { id: b.id, z: T, k: 0, ev: [], pok: 0, hot: {} }; return { bana: pre(u) }; } if (b.akcia === 'bmkoniec') return {}; if (G.hot[u]) return { hotovo: G.hot[u] }; if (b.akcia === 'bmstav') { D[u] = { poz: b.poz, t: T }; for (const e of b.ev || []) G.ev.push([T, e[0], e[1], u]); if (b.pok) G.pok = 1; return { bana: pre(u) }; } if (b.k === G.k + 1) { G.k++; if (G.k === 2) G.k2 = T; } if (G.k === KR[ID]) { G.hot[1] = G.hot[2] = { eur: 100, xp: 1, pok: G.pok, profil: prof, bm }; return { hotovo: G.hot[u] }; } return { bana: pre(u) }; };
const srv = http.createServer(async (q, o) => {
  const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/1' || u === '/2') { o.setHeader('Content-Type', 'text/html'); return o.end(`<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><style>body{margin:0}#mytn-app{position:fixed;inset:0}</style><div id=mytn-app></div><script>window.MYTN_CONFIG=${JSON.stringify(await cfg(+u[1]))}</script><script type=module src=/assets/trains.js></script>`); }
  if (u.startsWith('/x/')) { let t = ''; for await (const c of q) t += c; o.setHeader('Content-Type', 'application/json'); let b = {}; try { b = JSON.parse(t); } catch { /* prázdne telo */ } return o.end(JSON.stringify(/m\d$/.test(u) && /^bm/.test(b.akcia || '') ? bmr(+u.at(-1), b) : {})); }
  const f = path.join(R, u); if (!f.startsWith(R + path.sep)) { o.statusCode = 403; return o.end(); }
  try { const b = await readFile(f); o.setHeader('Content-Type', { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }[path.extname(f)] || 'application/octet-stream'); o.end(b); } catch { o.statusCode = 404; o.end(); }
}).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), chyby = [], S = []; for (const i of PAR ? [1, 2] : [1]) {
  const g = await (await b.newContext({ viewport: { width: 960, height: 540 } })).newPage(); g.setDefaultTimeout(90000); g.on('pageerror', (e) => chyby.push(i + ': ' + String(e.stack || e).slice(0, 600))); g.on('console', (c) => { if (c.type() === 'error' && !/404|Failed to load/.test(c.text())) chyby.push(c.text().slice(0, 300)); }); await g.addInitScript(() => { document.hasFocus = () => false; });
  await g.goto(`http://127.0.0.1:${srv.address().port}/${i}`); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready&&MYTN.online'); await g.evaluate((o) => { window.requestAnimationFrame = () => 0; if (o) MYTN.online.obt = () => o; }, OBT); S.push(g);
}
const foto = async (g, n, view) => { if (!kam) return; await g.evaluate(async (v) => { const M = MYTN; if (v !== undefined) M.S.view = v; for (let i = 0; i < 25; i++) { M.step(0.001); M.draw(); await new Promise((r) => setTimeout(r, 20)); } }, view); await g.screenshot({ path: `${kam}/${ID}-${n}.png` }); };
for (const g of S) { await g.evaluate((id) => MYTN.banaM.start(id), ID); const t = await g.evaluate(() => MYTN.banaM.on); if (!t) { console.log('ZLE  misia sa nezačala', chyby, await g.evaluate(() => document.querySelector('.mt-toast')?.textContent)); process.exit(1); } }
// robot: jedna sekunda hry; ide podľa stavu misie, tlačidlá stláča tak, ako ich panel ponúkne
const sek = (g, T, fast) => g.evaluate(async ([T, fast]) => {
  const M = MYTN, B = M.banaM, S = M.S; if (!B.on) return { koniec: 1, t: document.querySelector('.mt-card h2')?.textContent }; B.cas0 = () => T; if (M.start.preskoc && S.start) M.start.preskoc(); const O = B.O, p = M.peso;
  for (let i = 0; i < 10 && B.on; i++) {
    const n = B.navod() || {}, d = M.vlak.H.d; let v = 9.4; const t = (n.t || '').replace(/<[^>]+>/g, '');
    const V = (n.v || []).filter((x) => x[2] !== 0 && (!/čerpadlo/.test(x[0]) || t.includes(x[0].replace('úť', 'i')))) ; if (V.length && !window.__kl) { window.__kl = 15; V[0][1](); } if (window.__kl) window.__kl--;
    if (p.on) { // chôdza v osi chodby
      let c = null; if (B.id === 'fara') c = B.f ? B.u : B.uL; else if (B.id === 'voda') { const m = /(?:Vypni|Zapni) čerpadlo (\d)/.exec(t); c = m ? B.voda && O.U[5] - [440, 340, 240][m[1] - 1] : null; }
      if (c !== null && B.uP !== undefined) { const u = B.uP + Math.max(-0.35, Math.min(0.35, c - B.uP)), q = O.bod(u, Math.abs(u - B.u) < 40 && B.id === 'fara' ? -0.9 : 0.5); p.x = q.x; p.z = q.z; p.y = q.y; }
    } else {
      if (/^(Stoj|Zastav|Počkaj|Zavolaj|Vozíky sú hore|Stojíš|Si späť|Všetky)/.test(t) || (n.v || []).some((x) => /hore/.test(x[0]))) v = 0; if (/násypkou/.test(t)) v = 1.6; if (/Spomaľ a zastav/.test(t)) v = Math.min(9, 1 + (O.vytah - B.u) / 6); if (/Popoď ešte/.test(t)) v = 4; if (/najviac 5/.test(t) || /na 5 km/.test(t)) v = 5; if (/Vyskúšaj brzdu/.test(t)) v = -1;
      const bk = /Prehoď výhybku na bočnú|na druhú koľaj/.test(t); if (bk || /Prehoď výhybku na hlavnú/.test(t)) O.prehod(3, d > 0 ? 0 : 1, bk); if (/obsadenú/.test(t)) O.prehod(3, d > 0 ? 0 : 1, !O.naBok(3, d > 0 ? 0 : 1)); if (/cúvaj/.test(t)) window.__cuv = 1;
      const k = Math.abs(S.v) * 3.6; S.rev = 1; S.brake = v < 0 ? 6 : k > v + 0.5 ? 5 : v === 0 ? 8 : 0; S.power = v > 0 && k < v - 0.3 ? (v < 3 ? 2 : 8) : 0;
    }
    M.step(0.1);
  }
  await new Promise((r) => setTimeout(r, 8)); if (!B.on) return { koniec: 1 }; const n = B.navod() || {}; // preskočenie dlhých rovných úsekov
  const u = B.u, d = M.vlak.H.d, L = [O.vyh[0] - 60, O.vyh[1] + 60, O.L - 60, O.nakl + 60]; if (fast && !p.on && !B.vyt && Math.abs(S.v) > 2) for (const [a, b] of [[210, O.vyh[0] - 70], [O.vyh[1] + 40, B.id === 'voda' ? O.U[5] - 520 : O.U[5] - 60]]) if (d > 0 ? u > a && u < b - 40 : u < b && u > a + 40) { const w = S.v; const x = d > 0 ? b : a, nl = [...B.nal]; M.vlak.zPolohy(O.poloha(x, d)); S.v = w; break; }
  return { u: Math.round(B.u), v: Math.round(S.v * 36) / 10, w: p.on ? Math.round(B.uP) : null, f: B.id === 'fara' ? B.f : B.leg, k: B.k, n: B.plnych, pok: B.pok, vH: B.vH && B.vH.map(Math.round), t: `${n.t || ''} [${(n.v || []).map((x) => x[0]).join('; ')}]`, s: n.s };
}, [T, fast]);
if (process.env.MIESTA) { // len obrázky miest: lampáreň, telefón, voda s čerpadlom, protiidúci vlak, výťah
  const g = S[0], z = async (n, f) => { await g.evaluate(f); await g.evaluate(async () => { const M = MYTN; for (const e of document.querySelectorAll('#mytn-app > *')) if (!e.querySelector('canvas') && e.tagName !== 'CANVAS') e.style.visibility = 'hidden'; for (let i = 0; i < 25; i++) { M.step(0.02); window.__cam && window.__cam(); M.renderer.render(M.scene, M.cam); await new Promise((r) => setTimeout(r, 10)); } }); await g.screenshot({ path: `${kam}/m-${ID}-${n}.png` }); };
  const cam = (u, o, h, u2, o2, h2) => `window.__cam = () => { const O = MYTN.banaM.O, a = O.bod(${u}, ${o}), b = O.bod(${u2}, ${o2}), c = MYTN.cam; c.position.set(a.x, a.y + ${h}, a.z); c.lookAt(b.x, b.y + ${h2}, b.z); c.updateMatrixWorld(); }`;
  if (ID === 'fara') { await z('lampar', cam(90.2, -1.0, 1.6, 87.5, 1.7, 1.1)); await z('ondrej', cam(90, -0.6, 1.6, 94, 1.4, 1.2)); await z('vlak', `MYTN.banaM.f = 7; MYTN.banaM.dz = { u: 160, t: 0, d: -1, v: 0 }; MYTN.vlak.zPolohy(MYTN.banaM.O.poloha(150, 1)); ${cam(140, 0.9, 1.7, 156, 0, 0.8)}`); }
  else { await z('voda', `MYTN.banaM.ev = [[1, 'cerp', 1, 1]]; ${cam(1420, 0.6, 1.6, 1413.5, -1, 0.4)}`); await z('voda2', cam(1400, 0.2, 1.5, 1420, 0, 0.2)); }
  console.log(chyby.join('\n') || 'bez chýb'); await b.close(); srv.close(); process.exit(0);
}
let posl = ['', ''], kon = [0, 0], i = 0; const t0 = Date.now(), FO = new Set(); for (; i < 4000 && Date.now() - t0 < 100000 && !kon.every((x, k) => x || k >= S.length); i++) {
  T += 1000; const Q = await Promise.all(S.map((g, k) => (kon[k] ? null : sek(g, T, 1)))); for (const [k, q] of Q.entries()) { if (!q) continue; if (q.koniec) { kon[k] = 1; console.log(`${k + 1} KONIEC v ${i}. sekunde`, await S[k].evaluate(() => [...document.querySelectorAll('.mt-card')].map((x) => x.innerText.replace(/\n+/g, ' ')).find((x) => /€/.test(x) && x.length < 400))); continue; }
    const z = q.t.replace(/\d+/g, '#'); if (z !== posl[k]) { posl[k] = z; console.log(`${k + 1} ${String(i).padStart(4)} s  u ${q.u} v ${q.v}${q.w !== null ? ' peši ' + q.w : ''} f${q.f} k${q.k} n${q.n}${q.pok ? ' ZNÍŽENÉ' : ''}${q.vH ? ' voda ' + q.vH : ''} | ${q.t}`); if (kam && !FO.has(k + z) && FO.size < 40) { FO.add(k + z); await foto(S[k], `${k + 1}-${String(i).padStart(4, '0')}`); } } }
}
console.log(chyby.length ? 'CHYBY ' + [...new Set(chyby)].slice(0, 4).join('\n') : 'bez chýb', `${i} s hry za ${Math.round((Date.now() - t0) / 1000)} s`); await b.close(); srv.close(); process.exitCode = kon.slice(0, S.length).every(Boolean) && !chyby.length ? 0 : 1;
