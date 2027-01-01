// Šetrné rozdávanie živých polôh (server/premavka/zive.mjs, hra verzie 2) a lietadlá, autá a chodci cez server premávky. Bez siete, do sekundy.
// node tools/skusky/zive-v2.mjs
import { Zive } from '../../server/premavka/zive.mjs';
let zle = 0, cas = 1e12; Date.now = () => cas; const ok = (p, t) => { console.log((p ? 'OK    ' : 'ZLE   ') + t); if (!p) zle++; };
const S = { rozdaj2: Zive.prototype.rozdaj2, O: new Map(), H: new Map(), W: new Set(), hlas: { uprac() {}, sprava: () => false }, K: { H: new Map() } };
const hrac = (id, v2, mapa) => { const w = { readyState: 1, bufferedAmount: 0, M: [], send(t) { this.M.push(JSON.parse(t)); }, h: { id, plati: cas + 3e7 }, dal: new Map() }; S.W.add(w); if (v2) Zive.prototype.sprava.call(S, w, { k: 'v', v: 2, m: mapa ? 1 : 0 }); return w; };
const posli = (w, d) => Zive.prototype.sprava.call(S, w, d), takt = (ms = 250) => { cas += ms; Zive.prototype.rozdaj.call(S); };
const vlak = (x, y, s, v = 10) => ({ e: 5, d: 1, f: 1, te: 4, s, ts: 1, v, x, y, a: 1, st: 1, stoji: -1, gi: 0, vs: 0, por: 0, rob: 0, hk: 0, zv: 0, lim: 100, mes: 0 }), KOL = { P: [[5, 1]], c: [], cs: 1, voz: ['BMZ'] };
const X0 = 19.3, Y0 = 49.08, km = (k) => X0 + k / 73.2;
const stary = hrac(1, 0), novy = hrac(2, 1), mapar = hrac(3, 1, 1), tesny = hrac(11, 0), blizky = hrac(12, 0), daleky = hrac(13, 0), lietadlo = hrac(21, 1), chodec = hrac(22, 1), chodecD = hrac(23, 1), lietD = hrac(24, 1);
ok(novy.M.length === 1 && novy.M[0].k === 'v' && novy.M[0].v === 2 && !stary.M.length, 'server potvrdí verziu 2 len hre, ktorá sa ňou ohlásila'); posli(tesny, { k: 'som', t: 'chodec', d: { x: km(0.5), y: Y0, v: 1 } }); posli(tesny, { k: 'nesom' });
for (const w of [stary, novy, mapar]) posli(w, { k: 'kde', x: X0, y: Y0 });
let s = 0; const kolo = (n, cele) => { for (let i = 0; i < n; i++) { s += 2.5; posli(tesny, { k: 'ja', cele: cele && !i ? 1 : 0, d: { ...vlak(km(0.5), Y0, s), ...(cele && !i ? KOL : {}) } }); posli(blizky, { k: 'ja', cele: cele && !i ? 1 : 0, d: { ...vlak(km(5), Y0, s), ...(cele && !i ? KOL : {}) } }); posli(daleky, { k: 'ja', cele: cele && !i ? 1 : 0, d: { ...vlak(km(60), Y0, s), ...(cele && !i ? KOL : {}) } });
  posli(lietadlo, { k: 'som', t: 'lietadlo', d: { x: km(20), y: Y0, z: 1500 + i, a: 1, v: 30, vz: 1, w: 0.1, n: 0.3, s: 0.05, m: 'alpha210' } }); posli(lietD, { k: 'som', t: 'lietadlo', d: { x: km(40), y: Y0, z: 900 + i, a: 1, v: 30 } }); posli(chodec, { k: 'som', t: 'chodec', d: { x: km(0.2), y: Y0, z: 480, a: i, v: 1.4 } }); posli(chodecD, { k: 'som', t: 'chodec', d: { x: km(5), y: Y0, z: 480, a: i, v: 1.4 } }); takt(); } };
kolo(1, 1); kolo(20); const pocet = (w, k, id, f = () => 1) => w.M.filter((m) => m.k === k).flatMap((m) => m.H || m.O || m.B).filter((q) => (Array.isArray(q) ? q[0] : q.i) === id && f(q)).length;
ok(pocet(stary, 'hraci', 11) === 21 && pocet(stary, 'hraci', 12) === 21, 'stará hra dostáva vlaky do 12 km v každom takte ako doteraz');
ok(pocet(stary, 'hraci', 13, (q) => !q.d) >= 5 && pocet(stary, 'hraci', 13, (q) => !q.d) <= 6 && !pocet(stary, 'hraci', 13, (q) => q.d), 'stará hra dostáva vzdialený vlak ako bod raz za sekundu');
ok(!stary.M.some((m) => m.k === 'obj' || m.k === 'body'), 'stará hra nedostáva správy, ktoré nepozná');
ok(pocet(novy, 'hraci', 11) === 21 && novy.M.find((m) => m.k === 'hraci').H.find((q) => q.i === 11).cele === 1, 'šetrná hra: vlak 500 m ďaleko v každom takte, prvý raz celý aj s koľajami');
ok(pocet(novy, 'hraci', 12) >= 5 && pocet(novy, 'hraci', 12) <= 6, `šetrná hra: vlak 5 km ďaleko raz za sekundu (${pocet(novy, 'hraci', 12)} z 21 taktov)`);
ok(pocet(novy, 'hraci', 13) === 0 && !novy.M.some((m) => m.k === 'body'), 'šetrná hra bez mapy: vlak 60 km ďaleko vôbec');
ok(pocet(novy, 'obj', 21) >= 5 && pocet(novy, 'obj', 21) <= 6 && pocet(novy, 'obj', 24) === 0, 'lietadlo 20 km ďaleko raz za sekundu, 40 km ďaleko vôbec');
ok(pocet(novy, 'obj', 22) === 21 && pocet(novy, 'obj', 23) === 0, 'chodec 200 m ďaleko v každom takte, 5 km ďaleko vôbec');
const L = novy.M.filter((m) => m.k === 'obj').flatMap((m) => m.O).find((q) => q.i === 21); ok(L && L.t === 'lietadlo' && L.d.v === 30 && L.d.vz === 1 && L.d.w === 0.1 && L.d.n === 0.3 && L.d.m === 'alpha210' && typeof L.o === 'number', 'lietadlo nesie rýchlosť, stúpanie, zatáčanie, náklon, typ a vek údaja');
const bm = mapar.M.filter((m) => m.k === 'body'); ok(bm.length === 1 && pocet(mapar, 'body', 13, (q) => q[5] === 10) === 1 && pocet(mapar, 'body', 24, (q) => q[4] === 1) === 1 && pocet(mapar, 'body', 23, (q) => q[4] === 3) === 1 && pocet(mapar, 'body', 11) === 0, `otvorená mapa: raz za 5 s body všetkých mimo dohľadu (${bm.length} správa, ${bm[0] ? bm[0].B.length : 0} bodov)`);
// zlé údaje
posli(lietadlo, { k: 'som', t: 'raketa', d: { x: X0, y: Y0 } }); ok(S.O.get(21).t === 'lietadlo', 'neznámy druh objektu server neprijme');
posli(lietadlo, { k: 'som', t: 'lietadlo', d: { x: 99, y: -5, z: 1e9, v: 1e9, m: '<script>', hack: 'x' } }); const o = S.O.get(21).d; ok(o.x === 23 && o.y === 47 && o.z === 9000 && o.v === 150 && o.m === undefined && o.hack === undefined, 'hodnoty mimo rozsahu server oreže, cudzie polia zahodí');
posli(lietadlo, { k: 'som', t: 'lietadlo', d: { x: 'a', y: Y0 } }); ok(S.O.get(21).d.x === 23, 'poloha, ktorá nie je číslo, sa neprijme');
// odchod z dohľadu a koniec
novy.M = []; posli(chodec, { k: 'nesom' }); posli(tesny, { k: 'ja', cele: 0, d: vlak(km(30), Y0, s) }); takt();
ok(novy.M.some((m) => m.k === 'obj' && m.X.includes(22)), 'chodec, ktorý skončil, sa hre odhlási'); ok(novy.M.some((m) => m.k === 'hraci' && m.H.some((q) => q.i === 11 && !q.d && q.x)), 'vlak, ktorý odišiel z dohľadu, pošle posledný bod');
novy.M = []; posli(tesny, { k: 'ja', cele: 0, d: vlak(km(0.5), Y0, s + 1) }); takt(); ok(novy.M.some((m) => m.k === 'hraci' && m.H.some((q) => q.i === 11 && q.cele === 1)), 'keď sa vlak vráti, príde znova celý');
// dav: 300 vlakov do 1 km, hneď ide len 40 najbližších
const dav = []; for (let i = 0; i < 300; i++) { const w = hrac(100 + i, 0); dav.push(w); posli(w, { k: 'ja', cele: 1, d: { ...vlak(X0 + (i + 1) * 3e-5, Y0, 1), ...KOL } }); } takt(1000); novy.M = []; for (let k = 0; k < 4; k++) { for (const [i, w] of dav.entries()) posli(w, { k: 'ja', cele: 0, d: vlak(X0 + (i + 1) * 3e-5, Y0, 2 + k) }); takt(); }
const R = new Map(); for (const m of novy.M) if (m.k === 'hraci') for (const q of m.H) if (q.i >= 100) R.set(q.i, (R.get(q.i) || 0) + 1); const plne = [...R].filter(([, n]) => n === 4).map(([i]) => i);
ok(plne.length >= 38 && plne.length <= 41 && Math.max(...plne) < 145, `v dave 300 vlakov ide v každom takte len ${plne.length} najbližších, ostatné redšie`);
console.log(zle ? `Nesedí: ${zle}` : 'Všetko sedí'); process.exit(zle ? 1 : 0);
