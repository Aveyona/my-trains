// Železničné opravovne vo Vrútkach (dielne Košicko-bohumínskej železnice z roku 1874): staré dielne na západe, veľké haly na rušne a vozne, do ktorých vedú koľaje, správna budova, portálový žeriav, potrubné mosty, vodojem a kotolňa na hnedé uhlie.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/vrutky-opravovne.py. Komín 111 m kreslí src/priemysel.js.
// Odhad: farby a okná stien, brány, vnútro hál (stĺpy, mostový žeriav, osvetlenie), počet rúr na mostoch. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { NM, H, V, P as RURY, S, KN, K, KP, KH, KS } from './udaje-vrutky-opravovne.js';

const os = (a) => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)], [CA, SA] = os(31), KX = 111320 * Math.cos(49.1125 * Math.PI / 180), KZ = 111200;
const bod = (u, v) => [Math.round((18.9375 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.1125 - (u * SA + v * CA) / KZ) * 1e7)];
const TEH = 0x9a5c48, SVE = 0xd9d6cb, SED = 0xb9bfc0, TM = 0x4b5154, SI2 = 0x858d90, OK = 0x2b363d, SKLO = 0x4d6b78, BET = 0xb5b1a5, BRA = 0x35608f, RUR = 0xc3c8c8, ZLT = 0xd9a516, PLECH = 0xc5cbca;
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const valec = (b, x, z, y0, y1, r0, r1, c, n = 18, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
const farba = (f) => parseInt(f, 16);
/** hala z údajov: metre nad NM, tehla = stará časť dielní */
const HALY = H.map(([u0, u1, v0, v1, t, e, r, g, f, br, sv]) => ({ u0, u1, v0, v1, t: t[0], n: +t.slice(1) || 1, e: e / 10, r: r / 10, g: g / 10, f: farba(f), br: br || null, sv: sv.map((s) => [...s.slice(0, 4), s[4] / 10, s[5] / 10]), stara: u1 < -207 && t[0] !== 'p' || u1 === -412 }));
const STRANY = [0, 1, 2, 3], os4 = (h, i) => i < 2 ? [h.v0, h.v1] : [h.u0, h.u1];
/** úseky steny i, ktoré nezakrýva susedná hala: [od, do, výška, od ktorej stenu vidno] */
function useky(h, i) {
  const [A, B] = os4(h, i), N = HALY.filter((q) => q !== h && [Math.abs(q.u1 - h.u0), Math.abs(q.u0 - h.u1), Math.abs(q.v1 - h.v0), Math.abs(q.v0 - h.v1)][i] < 1.5).map((q) => [...os4(q, i), q.e]).filter((q) => q[1] > A + 0.5 && q[0] < B - 0.5), X = [...new Set([A, B, ...N.flatMap((q) => [q[0], q[1]])])].filter((x) => x >= A && x <= B).sort((a, b) => a - b), o = [];
  for (let k = 1; k < X.length; k++) { const m = (X[k - 1] + X[k]) / 2, y = Math.max(h.g, ...N.filter((q) => q[0] < m && q[1] > m).map((q) => q[2])), p = o[o.length - 1]; if (p && p[2] === y) p[1] = X[k]; else o.push([X[k - 1], X[k], y]); } return o.filter((q) => q[2] < h.e - 0.3);
}
/** kváder v stene i haly: a až c pozdĺž steny, d0 až d1 smerom von */
const vStene = (b, h, X, i, a, c, y0, y1, d0, d1, col) => { if (c - a < 0.05 || y1 - y0 < 0.05) return; if (i < 2) { const x = X(i ? h.u1 : h.u0), s = i ? 1 : -1; kv(b, Math.min(x + s * d0, x + s * d1), Math.max(x + s * d0, x + s * d1), y0, y1, a, c, col); } else { const z = i === 3 ? h.v1 : h.v0, s = i === 3 ? 1 : -1; kv(b, X(a), X(c), y0, y1, Math.min(z + s * d0, z + s * d1), Math.max(z + s * d0, z + s * d1), col); } };
/** N sedlových striech vedľa seba, hrebeň pozdĺž u alebo v, aj so štítmi a so spodkom */
function sedla(b, h, X, stena) {
  const U = h.t === 'u', [a, c] = U ? [X(h.u0), X(h.u1)] : [h.v0, h.v1], [p, q] = U ? [h.v0, h.v1] : [X(h.u0), X(h.u1)], w = (q - p) / h.n, W = U ? (t, s, y) => [t, y, s] : (t, s, y) => [s, y, t], Q = (A, B, C, D, col) => U ? b.quad(A, B, C, D, col) : b.quad(D, C, B, A, col), T = (A, B, C, col) => U ? b.tri(A, B, C, col) : b.tri(C, B, A, col);
  for (let i = 0; i < h.n; i++) { const s0 = p + i * w, s1 = s0 + w, m = (s0 + s1) / 2, o = h.n > 1 ? 0 : 0.35, y = h.e - o * 0.2;
    for (const [d, c0] of [[0.12, h.f], [0, TM]]) { const L = [W(a - 0.3, s0 - o, y + d), W(a - 0.3, m, h.r + d), W(c + 0.3, m, h.r + d), W(c + 0.3, s0 - o, y + d)], R = [W(a - 0.3, s1 + o, y + d), W(c + 0.3, s1 + o, y + d), W(c + 0.3, m, h.r + d), W(a - 0.3, m, h.r + d)]; if (d) { Q(...L, c0); Q(...R, c0); } else { Q(...L.reverse(), c0); Q(...R.reverse(), c0); } }
    for (const [t, z] of [[a, 0], [c, 1]]) { const G = z ? [W(t, s1, h.e), W(t, s0, h.e), W(t, m, h.r)] : [W(t, s0, h.e), W(t, s1, h.e), W(t, m, h.r)]; T(...G, stena); T(G[2], G[1], G[0], stena); } }
}
/** svetlík s hrebeňom alebo strojovňa na streche */
function nadstavba(b, X, [u0, u1, v0, v1, h, d]) {
  const x0 = X(u0), x1 = X(u1), w = x1 - x0, l = v1 - v0, k = Math.min(w, l); if (Math.max(w, l) < 2.5 * k || k > 9) { kv(b, x0, x1, d - 0.2, h, v0, v1, SED); kv(b, x0 - 0.12, x1 + 0.12, h, h + 0.14, v0 - 0.12, v1 + 0.12, SI2); return; }
  const y = d + (h - d) * 0.45; kv(b, x0, x1, d - 0.2, y, v0, v1, SED); if (w > l) kv(b, x0 + 0.4, x1 - 0.4, d + 0.25, y - 0.1, v0 - 0.05, v1 + 0.05, OK); else kv(b, x0 - 0.05, x1 + 0.05, d + 0.25, y - 0.1, v0 + 0.4, v1 - 0.4, OK); sedla(b, { u0, u1, v0, v1, t: w > l ? 'u' : 'v', n: 1, e: y, r: h + 0.3, f: 0x8fa3a8 }, X, SED);
}
const BR = 2.6, BV = 5.7; /** polovica šírky a výška brány pre vlak */
function hala(q, h, X) {
  const { b, svetla } = q, x0 = X(h.u0), x1 = X(h.u1), z0 = h.v0, z1 = h.v1, v = h.e - h.g, dnu = !!h.br, stena = h.stara ? TEH : h.f === 0x5a767d ? SVE : v > 20 ? 0xc9d0d0 : [SVE, 0xcfcdc2, 0xc6cbc8][Math.abs(h.u0 + h.v0) % 3], modra = h.u0 === -277 || h.u0 === -213;
  if (h.u0 === -213) { kv(b, x0, x1, h.e - 0.3, h.e, z0, z1, 0x3f73b0); for (const x of [x0 + 0.5, x1 - 0.5]) for (const z of [z0 + 0.4, z1 - 0.4]) b.box(x, h.e / 2 + h.g / 2 - 0.5, z, 0.3, h.e - h.g + 1, 0.3, TM); return; } // modrý prístrešok nad koľajou
  if (!dnu) kv(b, x0, x1, h.g - 3, h.e - 0.06, z0, z1, stena);
  // strecha
  if (h.t === 'u' || h.t === 'v') sedla(b, h, X, stena);
  else { kv(b, x0 + 0.3, x1 - 0.3, h.e - 0.35, h.e, z0 + 0.3, z1 - 0.3, h.f); for (const [a, e, r, t] of [[x0 - 0.05, x1 + 0.05, z0 - 0.05, z0 + 0.35], [x0 - 0.05, x1 + 0.05, z1 - 0.35, z1 + 0.05], [x0 - 0.05, x0 + 0.35, z0 + 0.35, z1 - 0.35], [x1 - 0.35, x1 + 0.05, z0 + 0.35, z1 - 0.35]]) kv(b, a, e, h.e - 0.36, h.e + 0.35, r, t, SI2); }
  if (h.t === 'z') { const n = 22, d = (z1 - z0 - 2) / n; for (let i = 0; i < n; i++) { const a = z0 + 1 + i * d, c = a + d, y = h.e + 0.02, t = y + 1.7, A = x0 + 1, C = x1 - 1; b.quad([A, t, a], [A, y, c], [C, y, c], [C, t, a], 0xdfe3e0); b.quad([C, y, a], [A, y, a], [A, t, a], [C, t, a], SKLO); b.tri([A, y, a], [A, y, c], [A, t, a], PLECH); b.tri([C, y, c], [C, y, a], [C, t, a], PLECH); } } // pílová strecha so sklom na sever
  for (const s of h.sv) if (!(h.u0 === 57 && s[4] - s[5] > 3)) nadstavba(b, X, s);
  if (h.t === 'v' && h.n < 4 && h.n > 1) { const w = (h.u1 - h.u0) / h.n; for (let i = 0; i < h.n; i++) { const m = h.u0 + (i + 0.5) * w; nadstavba(b, X, [m - 1.8, m + 1.8, z0 + 7, z1 - 5, h.r + 0.9, h.r - 0.3]); } }
  // steny
  for (const i of STRANY) for (const [a, c, od] of useky(h, i)) {
    const zem = od === h.g, L = c - a, G = dnu && zem && i < 2 ? h.br.filter((k) => k[0] === i && k[1] > a && k[1] < c).map((k) => k[1]).sort((p, r) => p - r) : [];
    if (dnu) { let p = a; for (const k of G) { vStene(b, h, X, i, p, Math.max(p, k - BR), h.g - 3, h.e - 0.06, -0.3, 0, stena); vStene(b, h, X, i, Math.max(p, k - BR), k + BR, h.g + BV, h.e - 0.06, -0.3, 0, stena); p = k + BR; } vStene(b, h, X, i, p, c, zem ? h.g - 3 : od, h.e - 0.06, -0.3, 0, stena); }
    for (const k of G) for (const s of [-1, 1]) { const m = k + s * (BR + 0.12), w = i ? x1 : x0, o = i ? 1 : -1; if (!G.some((r) => r !== k && Math.abs(r - m) < BR + 0.4)) kv(b, Math.min(w, w + o * BR * 0.92), Math.max(w, w + o * BR * 0.92), h.g + 0.1, h.g + BV - 0.1, m - 0.07, m + 0.07, BRA); } // otvorené krídla brány
    if (G.length) svetla.push([i ? x1 + 0.4 : x0 - 0.4, h.g + BV + 0.6, (G[0] + G[G.length - 1]) / 2, 0.4, 1.2]);
    if (v < 3.4 || L < 5 || h.e - od < 2.2) continue;
    const volne = (p, r) => !G.some((k) => p < k + BR + 0.4 && r > k - BR - 0.4), y0 = Math.max(od + 0.6, h.g + 1.3), okno = (p, r, y, t, col = OK, d = 0.05) => vStene(b, h, X, i, p, r, y, t, -0.02, d, col);
    if (h.stara) { const n = Math.max(1, Math.round(L / 4.6)), k = L / n; for (let s = 0; s < n; s++) { const p = a + s * k + k / 2 - 0.85, t = Math.min(h.e - 0.8, h.g + 5.2); if (t - y0 > 1.2 && volne(p, p + 1.7)) { okno(p - 0.2, p + 1.9, t, t + 0.28, SVE, 0.09); okno(p - 0.15, p + 1.85, y0 - 0.2, y0, SVE, 0.12); okno(p, p + 1.7, y0, t); okno(p + 0.8, p + 0.9, y0, t, SVE, 0.08); } okno(a + s * k, a + s * k + 0.45, od, h.e - 0.1, 0x8a4f3d, 0.12); } okno(a, c, h.e - 0.5, h.e - 0.1, 0x7d4636, 0.16); } // murovaná dielňa: okná s prekladom, piliere a rímsa
    else if (v > 11 && L < 45 && (h.u1 - h.u0 < 23 || h.v1 - h.v0 < 19) && !dnu && h.u0 < -200) { const n = Math.round(v / 3.6), k = v / n; for (let s = 0; s < n; s++) { const y = h.g + s * k + 1; if (y > od) okno(a + 0.8, c - 0.8, y, y + 1.6); } } // poschodová budova
    else if (v > 20) { for (const y of [h.g + 17.5, h.e - 5]) if (y > od + 0.5) okno(a + 1.5, c - 1.5, y, y + 2.2, SKLO); for (let s = a + 6; s < c - 1; s += 6) okno(s - 0.1, s + 0.1, od, h.e, SI2, 0.12); } // vysoká montážna hala: plechový plášť s pásmi okien
    else { okno(a + 0.6, c - 0.6, h.e - 1.9, h.e - 0.8, SKLO); if (v > 7 && zem) { const n = Math.max(1, Math.round(L / 6)), k = L / n; for (let s = 0; s < n; s++) { const p = a + s * k + 0.5, r = a + (s + 1) * k - 0.5; if (volne(p, r)) okno(p, r, h.g + 1.5, Math.min(h.g + 4.6, h.e - 2.4)); } } if (modra) okno(a, c, h.e - 0.7, h.e, 0x3f73b0, 0.08); }
    if (!dnu && zem && L > 14 && v > 5) { const p = a + L / 2 - 2.1; okno(p, p + 4.2, h.g - 0.2, h.g + 4.3, h.stara ? 0x5b6b57 : BRA, 0.14); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, h.g + 5, a + L / 2, 0.4, 0.8] : [X(a + L / 2), h.g + 5, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
  if (dnu && h.u1 - h.u0 > 18 && v > 9) vnutro(q, h, X);
}
/** vnútro haly s koľajami: stĺpy, žeriavová dráha s mostovým žeriavom a svietidlá */
function vnutro({ b, svetla }, h, X) {
  const y = Math.min(h.g + 9.2, h.e - 2.4), x0 = X(h.u0) + 0.6, x1 = X(h.u1) - 0.6, koľ = h.br.map((k) => k[1]), volno = (z) => koľ.every((k) => Math.abs(k - z) > 2.7), Z = []; for (let z = h.v0 + 0.6; z < h.v1; z += 9) for (const o of [0, 1.5, -1.5, 3, -3]) if (volno(z + o) && z + o > h.v0 + 0.4 && z + o < h.v1 - 0.4) { Z.push(z + o); break; }
  for (const x of [x0, x1]) { for (const z of Z) kv(b, x - 0.22, x + 0.22, h.g - 0.5, h.e - 0.4, z - 0.22, z + 0.22, BET); kv(b, x - 0.18, x + 0.18, y, y + 0.5, h.v0 + 0.5, h.v1 - 0.5, TM); }
  const z = h.v0 + (h.v1 - h.v0) * (0.35 + Math.abs(h.u0) % 5 * 0.08); for (const s of [-0.9, 0.9]) kv(b, x0, x1, y + 0.55, y + 1.45, z + s - 0.18, z + s + 0.18, ZLT); const m = x0 + (x1 - x0) * 0.4; kv(b, m - 0.9, m + 0.9, y + 1.45, y + 2, z - 1.2, z + 1.2, TM); b.rod([m, y + 1.4, z], [m, y - 2.2, z], 0.03, TM, 3); kv(b, m - 0.25, m + 0.25, y - 2.8, y - 2.2, z - 0.15, z + 0.15, ZLT);
  if (h.t === 'p' || h.t === 'z') kv(b, x0, x1, h.e - 0.5, h.e - 0.36, h.v0 + 0.4, h.v1 - 0.4, 0xd2c6da); // strop, do fialova preto, lebo zospodu ho prifarbuje zelené svetlo od zeme
  for (let t = h.v0 + 8; t < h.v1 - 4; t += 14) for (const k of [0.25, 0.75]) svetla.push([x0 + (x1 - x0) * k, Math.min(h.e - 0.7, y + 3.2), t, 5, 0.45]);
}
/** potrubný most: tri rúry na oceľových stojkách; st = miesta stojok mimo koľají, m1 a m2 = začiatok a koniec v metroch areálu */
function most(b, [u0, v0, u1, v1, H_, g_, st], X) {
  const h = H_ / 10, g = g_ / 10, x0 = X(u0), x1 = X(u1), L = Math.hypot(x1 - x0, v1 - v0), a = (x1 - x0) / L, c = (v1 - v0) / L; for (const [s, r, col] of [[-0.75, 0.32, RUR], [0.1, 0.32, 0xaeb6b7], [0.8, 0.16, ZLT]]) b.rod([x0 - c * s, h - 0.35, v0 + a * s], [x1 - c * s, h - 0.35, v1 + a * s], r, col, 7);
  for (const t of st) { const x = x0 + a * t, z = v0 + c * t; for (const s of [-1.1, 1.1]) b.rod([x - c * s, g - 1.2, z + a * s], [x - c * s, h - 0.7, z + a * s], 0.12, SI2, 5); b.rod([x + c * 1.3, h - 0.75, z - a * 1.3], [x - c * 1.3, h - 0.75, z + a * 1.3], 0.13, SI2, 5); }
}
const CASTI = [[-560, -383], [-383, -206], [-206, -103.5], [-103.5, 107], [107, 300]], stred = (h) => (h.u0 + h.u1) / 2;
const RUCNE = {
  // správna budova: 35 m, na dlhej nízkej podnoži
  0({ b, svetla }, X) {
    const [u0, u1, v0, v1, t, g] = V, y = t / 10, z = g / 10, S0 = { u0, u1, v0, v1 }; kv(b, X(u0), X(u1), z, y, v0, v1, 0xcfd3cf); const n = 10, k = (y - z - 5) / n; for (let i = 0; i < n; i++) for (const s of STRANY) vStene(b, S0, X, s, os4(S0, s)[0] + 0.5, os4(S0, s)[1] - 0.5, z + 6.2 + i * k, z + 7.8 + i * k, -0.02, 0.06, SKLO);
    kv(b, X(u0 + 3), X(u1 - 3), y, y + 2.6, v0 + 8, v0 + 17, SI2); kv(b, X(u0) - 0.15, X(u1) + 0.15, y - 0.1, y + 0.4, v0 - 0.15, v1 + 0.15, SI2); b.rod([X(-489), y + 2, 84], [X(-489), y + 9, 84], 0.08, TM, 4); svetla.push([X(-481.6), z + 5.4, 80, 0.5, 6]);
  },
  // portálový žeriav nad skládkou dvojkolesí a šrotu pri severnej koľaji
  1({ b }, X) {
    const z0 = -63, z1 = -41.5, y = 6.6; for (const z of [z0, z1]) { kv(b, X(-300), X(-214), -0.4, 0.35, z - 0.3, z + 0.3, BET); for (const u of [-221, -215]) b.rod([X(u), 0.3, z], [X(u + (u < -218 ? 1.2 : -1.2)), y, z], 0.2, ZLT, 6); kv(b, X(-222), X(-214), 0.3, 0.8, z - 0.25, z + 0.25, ZLT); }
    for (const u of [-219.6, -216.4]) kv(b, X(u) - 0.25, X(u) + 0.25, y - 0.6, y + 0.5, z0 - 1.5, z1 + 1.5, ZLT); kv(b, X(-220.2), X(-215.8), y + 0.5, y + 1.3, -55, -52.4, TM); kv(b, X(-215.8), X(-214), y - 2.4, y - 0.4, z1 - 3, z1 - 1, SVE);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const x = X(-296 + i * 7.6), z = -58.5 + j * 2.4; for (const s of [-0.75, 0.75]) b.geo(new THREE.CylinderGeometry(0.5, 0.5, 0.13, 14).rotateX(Math.PI / 2), 0x6b4a3a, new THREE.Matrix4().setPosition(x, 0.55, z + s)); b.rod([x, 0.55, z - 1], [x, 0.55, z + 1], 0.09, 0x5a4338, 6); } // odložené dvojkolesia
  },
  // technológia na streche vedľa vysokej haly
  3({ b }, X) { const y = HALY.find((h) => h.u0 === 57).e; for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) { const x = X(60 + i * 5.2), z = -3.5 + j * 5.6; b.rod([x, y, z], [x, y + 5.4, z], 0.12, SI2, 4); if (i < 4) b.rod([x, y + 5.3, z], [x + 5.2, y + 5.3, z], 0.12, SI2, 4); if (j < 6) b.rod([x, y + 5.3, z], [x, y + 5.3, z + 5.6], 0.1, SI2, 4); } for (let j = 0; j < 3; j++) { kv(b, X(62), X(69), y + 0.4, y + 3.4, -1 + j * 11, 6 + j * 11, PLECH); b.rod([X(72), y + 1.6, 2 + j * 11], [X(80), y + 1.6, 2 + j * 11], 0.7, RUR, 9); } },
};
const AREAL = CASTI.map(([A, B], i) => {
  const m = (Math.max(A, -560) + B) / 2, X = (u) => u - m, L = HALY.filter((h) => stred(h) >= A && stred(h) < B), R = RURY.filter((p) => { const s = (p[0] + p[2]) / 2; return s >= A && (s < B || i === CASTI.length - 1); }), ob = (h) => [X(h.u0), X(h.u1), h.v0, h.v1], pl = L.filter((h) => !h.br && h.u0 !== -213), st = [];
  for (const h of L.filter((q) => q.br)) for (const s of STRANY) for (const [a, c, od] of useky(h, s)) { if (od !== h.g) continue; let p = a; const G = s < 2 ? h.br.filter((k) => k[0] === s && k[1] > a && k[1] < c).map((k) => k[1]).sort((e, f) => e - f) : []; for (const k of [...G, null]) { const e = k === null ? c : k - BR; if (e - p > 0.6) st.push(s < 2 ? [X(s ? h.u1 - 0.3 : h.u0), X(s ? h.u1 : h.u0 + 0.3), p, e] : [X(p), X(e), s === 3 ? h.v1 - 0.3 : h.v0, s === 3 ? h.v1 : h.v0 + 0.3]); p = k + BR; } }
  return { nazov: 'Opravovne Vrútky ' + (i + 1), druh: 'železničné opravovne', p: bod(m, 0), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: i === 0 || i === 3 ? 4500 : 3000, stred: [0, 50], obrys: [[X(A), -125], [X(B), -125], [X(B), 220], [X(A), 220]], skryte: S.filter((q) => q[0] >= A - 9 && q[0] < B + 9).map((q) => [X(q[0]), q[1]]),
    casti: [...pl.map(ob), ...st], stropy: L.filter((h) => h.br || h.u0 === -213).map((h) => [...ob(h), h.e]), postav() { const q = novy(); for (const h of L) hala(q, h, X); for (const p of R) most(q.b, p, X); if (RUCNE[i]) RUCNE[i](q, X); return q; } };
});
/** kotolňa opravovní na hnedé uhlie: pásové mosty od koľaje, hromada uhlia, vodojem v tvare gule a popolová veža */
const kotolna = { nazov: 'Opravovne Vrútky, kotolňa', druh: 'železničné opravovne', p: [189427516, 491108414], os: os(5.2), podlazia: 1, nm: KN, zem: 0, dominanta: 4500, stred: [0, -30], obrys: [[-141, -103], [117, -103], [117, 40], [-141, 40]], skryte: KS, casti: K.filter((k) => k[0] !== -9).map((k) => k.slice(0, 4)),
  postav() {
    const q = novy(), { b, svetla, G } = q, X = (u) => u, stena = [0xb9b3a4, 0xa8a596]; const T = K.map(([u0, u1, v0, v1, h, f]) => ({ u0, u1, v0, v1, h: h / 10, f: farba(f) }));
    T.forEach((h, i) => { const vez = i === 10 || i === 11, c = i > 11 ? 0x5d87b5 : i === 8 ? 0x8a7a70 : stena[i % 2], y0 = i === 8 ? 5 : -2; kv(b, h.u0, h.u1, y0, h.h, h.v0, h.v1, c); kv(b, h.u0 - 0.15, h.u1 + 0.15, h.h, h.h + 0.3, h.v0 - 0.15, h.v1 + 0.15, h.f); if (i === 8) { for (let u = h.u0 + 0.5; u < h.u1; u += 8) for (const v of [h.v0 + 0.4, h.v1 - 0.4]) kv(b, u - 0.2, u + 0.2, -1, 5, v - 0.2, v + 0.2, TM); return; }
      for (const s of STRANY) { const [a, c_] = os4(h, s); if (c_ - a > 7) for (let y = 3; y < h.h - 2; y += 5.4) vStene(b, h, X, s, a + 1, c_ - 1, y, Math.min(y + (vez ? 1.4 : 2.6), h.h - 0.8), -0.02, 0.06, OK); } });
    for (const [u0, v0, u1, v1, h0, h1] of KP) { const L = Math.hypot(u1 - u0, v1 - v0), a = (u1 - u0) / L, c = (v1 - v0) / L, y0 = h0 / 10, y1 = h1 / 10, W = (u, v, s, y) => [u - c * s, y, v + a * s], w = 1.7, col = L > 60 ? 0x8c4a38 : 0x7d6a5e, d = 2.8, k = (s, y, t, e, cc, r) => { const F = [W(u0, v0, s, y0 + y), W(u1, v1, s, y1 + y), W(u1, v1, t, y1 + e), W(u0, v0, t, y0 + e)]; b.quad(...(r ? F.reverse() : F), cc); }; k(-w, 0, w, 0, col, 1); k(-w, 0, w, 0, col, 0); k(-w, -d, w, -d, TM, 0); for (const s of [-w, w]) { k(s, -d, s, 0, 0x9a8f86, 0); k(s, -d, s, 0, 0x9a8f86, 1); k(s * 1.02, -1.5, s * 1.02, -0.7, OK, 0); k(s * 1.02, -1.5, s * 1.02, -0.7, OK, 1); }
      const n = Math.max(1, Math.round(L / 15)); for (let i = 0; i <= n; i++) { const t = i / n, u = u0 + (u1 - u0) * t, v = v0 + (v1 - v0) * t, y = y0 + (y1 - y0) * t - d; for (const s of [-w, w]) b.rod(W(u, v, s * 1.3, -1), W(u, v, s, y), 0.17, SI2, 5); } }
    for (let j = 0; j < KH.length - 1; j++) for (let i = 0; i < 5; i++) { const B = (e, f) => [-45 + e * 6, KH[f][e] / 10 - 0.05, -85 + f * 6], c = (i + j) % 2 ? 0x2a2724 : 0x24211f; b.quad(B(i, j), B(i, j + 1), B(i + 1, j + 1), B(i + 1, j), c); } // hromada hnedého uhlia
    { const x = -77.5, z = -2; valec(b, x, z, -1, 28.5, 1.15, 1, PLECH, 16); b.geo(new THREE.SphereGeometry(3.7, 22, 14), 0xdfe2df, new THREE.Matrix4().setPosition(x, 32.1, z)); valec(b, x, z, 27.2, 29.6, 1, 2.4, PLECH, 16); b.rod([x, 35.6, z], [x, 38, z], 0.06, TM, 4); } // guľový vodojem, 36 m
    for (const v of [-3, 5, 13]) { valec(b, 26, v, -1, 9, 1.6, 1.6, SED, 14, true); b.rod([22, 7.5, v], [26, 7.5, v], 0.55, SI2, 8); } b.rod([26, 7.5, -3], [31.5, 7.5, 0], 0.9, SI2, 9); G.add(dymKomina(31.9, 111, -2.9 + 2.9 * 0, 3.4, 2, 70, 70)); svetla.push([-9, 5, 26.6, 5, 0.4], [11.5, 6, 0, 0.4, 3]); return q;
  } };
export const VRUTKY_OPRAVOVNE = [...AREAL, kotolna];
