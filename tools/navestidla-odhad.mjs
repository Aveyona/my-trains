// Odhadnuté návestidlá pre stanice, ktoré v mape nemajú žiadne hlavné návestidlo: node tools/navestidla-odhad.mjs [--zapis]
// Píše assets/navestidla-odhad.json { odhad: 1, st: [stanice], sg: { hrana: [[s v 1e-5 dĺžky, smer, druh, nízke, označenie], …] } }, rovnaký zápis ako sg v assets/siet.
// Pravidlá: vchodové 100 m pred prvou výhybkou, predzvesť pred ním na zábrzdnú vzdialenosť (400, 700 alebo 1000 m podľa rýchlosti), odchodové pri každej koľaji s bodom stanice
// tesne pred námedzníkom. Označenie S v smere na východ, L na západ ako inde v mape. Keď sa nájde skutočná poloha, patrí do assets/siet; stanica potom z tohto súboru sama vypadne.
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import path from 'node:path';
const R = path.resolve(import.meta.dirname, '..'), js = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8'));
const o = await build({ entryPoints: [R + '/src/net.js'], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' }), { Net } = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
const idx = js('assets/siet/index.json'), net = new Net(idx, '', ''); net.setOrigin({ lat: 487000000, lon: 194000000 }); net.pridajTocne = () => {}; const SG = new Map();
for (const [nm] of idx.c) { const d = js(`assets/siet/${nm}.json`); net.add(d); for (const q of d.sg) { if (!SG.has(q[0])) SG.set(q[0], []); SG.get(q[0]).push(q); } }
const E = net.edges, dl = (e) => E[e].c[E[e].n - 1], sus = (k) => (net.links.get(k) || []).filter((q) => E[q >> 1]), bod = (k, m) => { const e = k >> 1, p = net.at(e, net.zc(e, k & 1 ? dl(e) - m : m), {}); return [p.x, p.z]; }; // k = hrana*2+koniec, m od toho konca
const vyh = (k) => sus(k).length > 1 || (sus(k)[0] !== undefined && sus(sus(k)[0]).length > 1);
const rovno = (k) => { const u = Math.atan2(...((a, b) => [b[1] - a[1], b[0] - a[0]])(bod(k, 0), bod(k, Math.min(15, dl(k >> 1))))) + Math.PI; let b, m = 9; for (const q of sus(k)) { const v = Math.atan2(...((a, c) => [c[1] - a[1], c[0] - a[0]])(bod(q, 0), bod(q, Math.min(15, dl(q >> 1))))), d = Math.abs(Math.atan2(Math.sin(v - u), Math.cos(v - u))); if (d < m) { m = d; b = q; } } return b; };
/** retiazec hrán bez výhybky od konca k (vchádza sa ním): { H: [koniec, ktorým sa vojde], L, von: koniec, kde retiazec končí } */
const retiazec = (k) => { const H = [], bolo = new Set(); let L = 0, z = k; for (;;) { H.push(z); bolo.add(z >> 1); L += dl(z >> 1); const v = z ^ 1; if (vyh(v) || !sus(v).length || bolo.has(sus(v)[0] >> 1)) return { H, L, von: v }; z = sus(v)[0]; } };
/** miesto m metrov od začiatku retiazca a smer jazdy preč od začiatku */
const kde = (r, m) => { for (const k of r.H) { const L = dl(k >> 1); if (m <= L) return { e: k >> 1, m: k & 1 ? L - m : m, d: k & 1 ? -1 : 1 }; m -= L; } return null; };
const NAM = 3.6, namedznik = (a, b) => { const S = []; for (let m = 0; m <= Math.min(dl(b >> 1), 125); m += 3) S.push(bod(b, m)); const M = Math.min(dl(a >> 1), 120); for (let m = 6; m < M; m += 3) { const p = bod(a, m); if (Math.min(...S.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1]))) >= NAM) return m; } return M; };
const uz = (k) => { const q = net.at(k >> 1, k & 1 ? E[k >> 1].len : 0, {}); return Math.round(q.x) + ',' + Math.round(q.z); };
const UZKE = /TEŽ|OŽ$|ŠRT|^Starý Smokovec|^Štrbské Pleso|^Tatransk|zlievareň/; // úzkorozchodné a vlečky
const V = {}, S = { stanic: 0, vchodovych: 0, odchodovych: 0, predzvesti: 0 }, bez = [], hot = [], POPIS = [];
const stanicne = new Map(); for (const [i, s] of net.stations.entries()) for (const q of s.on) { if (!stanicne.has(q.e)) stanicne.set(q.e, new Set()); stanicne.get(q.e).add(i); }
for (const [st, s] of net.stations.entries()) {
  if (s.halt || !s.on.length || UZKE.test(s.name)) continue;
  // výhybky dosiahnuteľné od bodu stanice, medzi susednými najviac 900 m
  const D = new Map(), Q = []; for (const q of s.on) { const m = q.s / E[q.e].len * dl(q.e); Q.push([m, q.e * 2], [dl(q.e) - m, q.e * 2 + 1]); }
  const cesty = new Map(); while (Q.length) { Q.sort((a, b) => a[0] - b[0]); const [d, k] = Q.shift(); if (d > 1500 || D.has(k)) continue; D.set(k, d); for (const q of sus(k)) if (!D.has(q ^ 1)) Q.push([d + dl(q >> 1), q ^ 1]); }
  if ([...new Set([...D.keys()].map((k) => k >> 1).concat(s.on.map((q) => q.e)))].some((e) => (SG.get(e) || []).some((q) => q[3] === 'm' && !q[4]))) continue; // hlavné návestidlo v mape je
  const UZ = new Set([...D.keys()].filter(vyh).map(uz)); if (UZ.size < 2) { bez.push(s.name); continue; }
  // vchodové: retiazec z krajnej výhybky, ktorý vedie na trať
  const zac = new Set(); for (const k of D.keys()) if (vyh(k)) for (const q of [k, ...sus(k), ...sus(k).flatMap(sus)]) zac.add(q); const kraj = [], stan = [], bolo = new Set();
  for (const k of zac) { const r = retiazec(k), id = [k, r.von].sort().join(); if (bolo.has(id)) continue; bolo.add(id); const mojeSt = r.H.some((h) => (stanicne.get(h >> 1) || new Set()).has(st)), konci = !sus(r.von).length; if (mojeSt) stan.push({ k, r }); else if (!konci && r.L > 700 && !r.H.some((h) => stanicne.has(h >> 1) && [...stanicne.get(h >> 1)].some((x) => !net.stations[x].halt && r.L < 900))) kraj.push({ k, r }); else if (!konci && r.L > 700) kraj.push({ k, r }); }
  if (!kraj.length || !stan.length) { bez.push(s.name); continue; }
  const daj = (p, d, kind, ref) => { const v = Math.round(p.m / dl(p.e) * 1e5); (V[p.e] || (V[p.e] = [])).push([v, d, kind, 0, ref]); POPIS.push([s.name, ref, p.e, v]); }, pis = (p, d) => (net.at(p.e, net.zc(p.e, p.m), {}).tx * d >= 0 ? 'S' : 'L'), krajne = new Set(kraj.map((q) => uz(q.k))), pocet = {};
  for (const { r } of kraj) { const p = kde(r, 100), d = -p.d, z = pis(p, d), v = net.limit(p.e, net.zc(p.e, p.m)), br = v <= 60 ? 400 : v <= 100 ? 700 : 1000, n = (pocet[z] = (pocet[z] || 0) + 1), ref = (n > 1 ? n : '') + z; daj(p, d, 'm', ref); S.vchodovych++; const x = Math.min(100 + br, r.L - 150); if (x > 350) { const q = kde(r, x); daj(q, -q.d, 'd', 'Pr' + ref); S.predzvesti++; } }
  // odchodové: poradie koľají naprieč, 1 = hlavná
  const prie = (q) => { const h = q.r.H.find((h) => (stanicne.get(h >> 1) || new Set()).has(st)) >> 1, on = s.on.find((x) => x.e === h), p = net.at(h, on.s, {}); return { q, x: p.x, z: p.z, tx: p.tx, tz: p.tz, main: E[h].main, L: q.r.L }; }, T = stan.map(prie), hl = T.reduce((a, b) => (b.main > a.main || (b.main === a.main && b.L > a.L) ? b : a)), pri = T.map((t) => ({ ...t, o: (t.x - hl.x) * -hl.tz + (t.z - hl.z) * hl.tx })).sort((a, b) => a.o - b.o), h0 = pri.findIndex((t) => t.q === hl.q);
  pri.forEach((t, i) => { const c = i === h0 ? 1 : i > h0 ? (i - h0) * 2 : (h0 - i) * 2 + 1, { r } = t.q; if (r.L < 90) return;
    for (const zad of [0, 1]) { const k = zad ? r.von : r.H[0]; if (!vyh(k)) continue; // vedie táto strana na trať bez ďalšej staničnej koľaje?
      let z = k, d = 0, ok = false; for (let n = 0; n < 60 && d < 1800; n++) { const q = rovno(z); if (q === undefined) break; d += dl(q >> 1); if (kraj.some((w) => w.r.H.some((h) => h >> 1 === q >> 1))) { ok = true; break; } if (n && stan.some((w) => w !== t.q && w.r.L > 150 && w.r.H.some((h) => h >> 1 === q >> 1))) break; z = q ^ 1; } if (!ok) continue;
      let pred = 0; for (const c2 of sus(k).length ? sus(sus(k)[0]).filter((x) => x !== k) : []) pred = Math.max(pred, namedznik(k, c2)); const m = Math.min(pred + 6, r.L / 3), p = kde(r, zad ? r.L - m : m), sm = zad ? p.d : -p.d; daj(p, sm, 'm', pis(p, sm) + c); S.odchodovych++; } });
  S.stanic++; hot.push(s.name);
}
for (const l of Object.values(V)) l.sort((a, b) => a[0] - b[0]);
console.log(S, '\nbez výhybiek alebo napojenia na trať:', bez.length, bez.join(', ')); console.log(hot.join(', '));
for (const n of (process.env.STANICE || 'Kežmarok,Levoča,Krupina').split(',')) console.log(n, POPIS.filter((q) => q[0] === n).map((q) => q.slice(1).join(' ')).join(' | '));
if (process.argv.includes('--zapis')) { writeFileSync(R + '/assets/navestidla-odhad.json', JSON.stringify({ odhad: 1, v: idx.uprava || '', st: hot, sg: V })); console.log('zapísané'); }
