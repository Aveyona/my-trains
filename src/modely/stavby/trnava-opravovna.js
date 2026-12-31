// Opravovňa vozňov v Trnave (dielne Vozovka z rokov 1922 až 1924): veľká hala z prestavby po roku 1968, do ktorej vedú dve koľaje, staré dielne s červenými strechami, biela oblúková loď, nová hala pri trati, žeriavová dráha s dvojkolesiami a posuvňa.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/trnava-opravovna.py. Komín a menšie budovy kreslí hra z mapy.
// Odhad: farby a okná stien, brány, vnútro hál, tvar žeriava a posuvne. V hre nie je názov ani logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { NM, H, N as STROJ, D as DRAHA, S } from './udaje-trnava-opravovna.js';

const A0 = -18.5 * Math.PI / 180, CA = Math.cos(A0), SA = Math.sin(A0), KX = 111320 * Math.cos(48.371 * Math.PI / 180), KZ = 111200;
const bod = (u, v) => [Math.round((17.6085 + (u * CA - v * SA) / KX) * 1e7), Math.round((48.371 - (u * SA + v * CA) / KZ) * 1e7)];
const SVE = 0xd6d5cb, SIV = 0xc3c8c6, SED = 0xb9bfc0, TM = 0x4b5154, SI2 = 0x858d90, OK = 0x2b363d, SKLO = 0x5d7a86, BET = 0xb5b1a5, BRA = 0x4a6d78, ZLT = 0xd9a516, CRV = 0x8a4640, TEH = 0xb08a72, HRDZA = 0x6b4a3a;
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
/** r = rad hrebeňových svetlíkov, s = priečne oblúky, o = oblúková loď, uN a vN = sedlá, p = plochá strecha; cervena = staré dielne */
const HALY = H.map(([u0, u1, v0, v1, t, e, r, g, f, br]) => { const cervena = v0 > 160 && u1 <= 73 && t[0] === 'v'; return { u0, u1, v0, v1, t: t[0], n: +t.slice(1) || 1, e: e / 10, r: r / 10, g: g / 10, f: cervena ? CRV : parseInt(f, 16), br: br || null, cervena, velka: t[0] === 'r' }; });
const STRANY = [0, 1, 2, 3], os4 = (h, i) => i < 2 ? [h.v0, h.v1] : [h.u0, h.u1];
/** úseky steny i, ktoré nezakrýva susedná hala: [od, do, výška, od ktorej stenu vidno]; medzi dvoma halami s koľajou ostáva otvor až po nižšiu strechu */
function useky(h, i) {
  const [A, B] = os4(h, i), N = HALY.filter((q) => q !== h && [Math.abs(q.u1 - h.u0), Math.abs(q.u0 - h.u1), Math.abs(q.v1 - h.v0), Math.abs(q.v0 - h.v1)][i] < 1.5).map((q) => [...os4(q, i), q.e]).filter((q) => q[1] > A + 0.5 && q[0] < B - 0.5), X = [...new Set([A, B, ...N.flatMap((q) => [q[0], q[1]])])].filter((x) => x >= A && x <= B).sort((a, b) => a - b), o = [];
  for (let k = 1; k < X.length; k++) { const m = (X[k - 1] + X[k]) / 2, y = Math.max(h.g, ...N.filter((q) => q[0] < m && q[1] > m).map((q) => q[2])), p = o[o.length - 1]; if (p && p[2] === y) p[1] = X[k]; else o.push([X[k - 1], X[k], y]); } return o.filter((q) => q[2] < h.e - 0.3);
}
/** kváder v stene i haly: a až c pozdĺž steny, d0 až d1 smerom von */
const vStene = (b, h, X, i, a, c, y0, y1, d0, d1, col) => { if (c - a < 0.05 || y1 - y0 < 0.05) return; if (i < 2) { const x = X(i ? h.u1 : h.u0), s = i ? 1 : -1; kv(b, Math.min(x + s * d0, x + s * d1), Math.max(x + s * d0, x + s * d1), y0, y1, a, c, col); } else { const z = i === 3 ? h.v1 : h.v0, s = i === 3 ? 1 : -1; kv(b, X(a), X(c), y0, y1, Math.min(z + s * d0, z + s * d1), Math.max(z + s * d0, z + s * d1), col); } };
/** strecha podľa profilu [z od 0 po 1, výška]: prierez ide naprieč, dĺžka pozdĺž v (alebo pozdĺž u, keď U); d = spodok strechy je vidieť */
function profil(b, a, c, p, q, body, col, stena, y0, spodok, U) {
  const W = U ? (t, s, y) => [t, y, s] : (t, s, y) => [s, y, t], Q = (A, B, C, D, f) => U ? b.quad(A, B, C, D, f) : b.quad(D, C, B, A, f), T = (A, B, C, f) => U ? b.tri(A, B, C, f) : b.tri(C, B, A, f), S_ = body.map(([s, y, f]) => [p + (q - p) * s, y, f]);
  for (let i = 1; i < S_.length; i++) {
    const [s0, h0] = S_[i - 1], [s1, h1, f] = S_[i]; Q(W(a, s1, h1), W(c, s1, h1), W(c, s0, h0), W(a, s0, h0), f || col); if (spodok) Q(W(a, s0, h0 - 0.1), W(c, s0, h0 - 0.1), W(c, s1, h1 - 0.1), W(a, s1, h1 - 0.1), 0x9a9fa0);
    for (const [t, k] of [[a, 0], [c, 1]]) { const L = [W(t, s0, y0), W(t, s1, y0), W(t, s1, h1), W(t, s0, h0)], R = k ? [L[1], L[0], L[3], L[2]] : L; for (const V of [R, [R[1], R[0], R[3], R[2]]]) { if (h1 > y0 + 0.01) T(V[0], V[1], V[2], stena); if (h0 > y0 + 0.01) T(V[0], V[2], V[3], stena); } }
  }
}
const sedlo = (n, e, r, f) => { const o = [[0, e]]; for (let i = 0; i < n; i++) o.push([(i + 0.38) / n, e + (r - e) * 0.76, f], [(i + 0.5) / n, r, SKLO], [(i + 0.62) / n, e + (r - e) * 0.76, SKLO], [(i + 1) / n, e, f]); return o; }; // sedlá so skleným pásom pri hrebeni
const obluk = (e, r) => Array.from({ length: 11 }, (_, i) => [(1 - Math.cos(i / 10 * Math.PI)) / 2, e + (r - e) * Math.sin(i / 10 * Math.PI)]);
const BR = 2.6, BV = 5.7; /** polovica šírky a výška brány pre vlak */
function hala(q, h, X) {
  const { b, svetla } = q, x0 = X(h.u0), x1 = X(h.u1), z0 = h.v0, z1 = h.v1, v = h.e - h.g, dnu = !!h.br || h.velka, stena = h.cervena ? TEH : h.u0 === -89 || h.u0 === 14 || h.u0 === 145 ? 0xe6e8e4 : h.velka ? 0xcdd0c8 : [SVE, SIV, 0xcbc8bb][Math.abs(h.u0 + h.v0) % 3];
  if (!dnu) kv(b, x0, x1, h.g - 3, h.e - 0.06, z0, z1, stena);
  if (h.t === 'v') profil(b, z0, z1, x0, x1, sedlo(h.n, h.e, h.r, h.f), h.f, stena, h.e - 0.06, dnu);
  else if (h.t === 'o') { profil(b, z0, z1, x0, x1, obluk(h.e, h.r), h.f, stena, h.e - 0.06, dnu); const m = (x0 + x1) / 2; if (h.u0 === 14) { kv(b, m - 1.6, m + 1.6, h.r - 0.3, h.r + 0.7, z0 + 9, z1 - 8, OK); kv(b, m - 1.8, m + 1.8, h.r + 0.7, h.r + 0.85, z0 + 8.8, z1 - 7.8, SED); } }
  else if (h.t === 's') { const d = (z1 - z0) / h.n; for (let i = 0; i < h.n; i++) profil(b, x0, x1, z0 + i * d, z0 + (i + 1) * d, [[0, h.e], [0.2, h.e + (h.r - h.e) * 0.7, SKLO], [0.5, h.r], [0.8, h.e + (h.r - h.e) * 0.7], [1, h.e]], h.f, stena, h.e - 0.06, dnu, true); } // priečne oblúkové svetlíky
  else {
    kv(b, x0, x1, h.e - 0.35, h.e, z0, z1, h.f); for (const i of STRANY) for (const [a, c, od] of useky(h, i)) if (od < h.e - 0.5) vStene(b, h, X, i, a, c, h.e - 0.36, h.e + 0.4, -0.35, 0.05, SI2);
    if (dnu) kv(b, x0 + 0.3, x1 - 0.3, h.e - 0.5, h.e - 0.36, z0, z1, 0xcfc4cc); // strop, trochu do fialova, lebo cez deň ho zospodu prifarbuje zelené svetlo od zeme
    if (h.velka) { const d = (x1 - x0) / h.n, zv = z0 < -130 ? 24 : 4; for (let i = 0; i < h.n; i++) { const m = x0 + (i + 0.5) * d, a = z0 + (i % 5 === 0 ? 4 : zv); profil(b, a, z1 - 4, m - 2.1, m + 2.1, [[0, h.e], [0.12, h.e + 0.7, SED], [0.5, h.r, SKLO], [0.88, h.e + 0.7, SKLO], [1, h.e, SED]], SED, SED, h.e); }
      if (z0 < -130) for (const m of [40, 51, 90, 101, 118, 128, 136]) for (const s of [0, 6]) { const x = X(m), z = -131 + s; b.geo(new THREE.CylinderGeometry(0.55, 0.55, 3.4, 9), SED, new THREE.Matrix4().setPosition(x, h.e + 1.6, z)); } } // odsávanie lakovne na severnom okraji
    else if (h.e - h.g > 8 && x1 - x0 > 24) { const n = Math.floor((x1 - x0) / 13); for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; kv(b, x - 1.1, x + 1.1, h.e, h.e + 0.7, z0 + 5, Math.min(z1 - 4, z0 + 18), SKLO); } }
  }
  for (const i of STRANY) for (const [a, c, od] of useky(h, i)) {
    const zem = od === h.g, L = c - a, G = h.br && i < 2 ? h.br.filter((k) => k[0] === i && k[1] > a && k[1] < c).map((k) => k[1]).sort((p, r) => p - r) : [], G0 = zem ? G : [];
    if (dnu) { let p = a; for (const k of G0) { vStene(b, h, X, i, p, Math.max(p, k - BR), h.g - 3, h.e - 0.06, -0.3, 0, stena); vStene(b, h, X, i, Math.max(p, k - BR), Math.min(c, k + BR), h.g + BV, h.e - 0.06, -0.3, 0, stena); p = Math.min(c, k + BR); } vStene(b, h, X, i, p, c, zem ? h.g - 3 : od, h.e - 0.06, -0.3, 0, stena); }
    for (const k of G0) for (const s of [-1, 1]) { const m = k + s * (BR + 0.12), w = i ? x1 : x0, o = i ? 1 : -1; if (m > a && m < c && !G0.some((r) => r !== k && Math.abs(r - m) < BR + 0.4)) kv(b, Math.min(w, w + o * BR * 0.92), Math.max(w, w + o * BR * 0.92), h.g + 0.1, h.g + BV - 0.1, m - 0.07, m + 0.07, BRA); }
    if (G0.length) svetla.push([i ? x1 + 0.4 : x0 - 0.4, h.g + BV + 0.6, (G0[0] + G0[G0.length - 1]) / 2, 0.4, 1.2]);
    if (v < 3.4 || L < 5 || h.e - od < 2) continue;
    const okno = (p, r, y, t, col = OK, d = 0.05) => { let s = p; for (const k of [...G0, null]) { const e = k === null || y > h.g + BV ? r : Math.min(r, k - BR - 0.4); if (e - s > 0.8) vStene(b, h, X, i, s, e, y, t, -0.02, d, col); if (k === null || y > h.g + BV) break; s = Math.max(s, k + BR + 0.4); } };
    if (h.velka) { okno(a + 1, c - 1, h.e - 3.4, h.e - 1.2, SKLO); if (zem) { okno(a + 1, c - 1, h.g + 1.4, h.g + 5.2, SKLO); for (let s = a; s <= c; s += 11.8) vStene(b, h, X, i, s, Math.min(c, s + 0.6), od, h.e - 0.1, 0, 0.14, BET); } }
    else if (h.cervena) { const n = Math.max(1, Math.round(L / 5)), k = L / n; for (let s = 0; s < n; s++) if (zem) okno(a + s * k + 0.9, a + (s + 1) * k - 0.9, h.g + 1.5, Math.min(h.e - 1, h.g + 5.4)); vStene(b, h, X, i, a, c, h.e - 0.5, h.e - 0.1, 0, 0.14, SVE); }
    else if (h.u0 === -89) { okno(a + 2, c - 2, h.e - 3, h.e - 1.6, SKLO); if (zem) vStene(b, h, X, i, a, c, h.g - 0.2, h.g + 1, -0.02, 0.06, SI2); }
    else { okno(a + 0.7, c - 0.7, h.e - 2, h.e - 0.8, SKLO); if (v > 7 && zem) okno(a + 0.7, c - 0.7, h.g + 1.6, h.g + 3.8); }
    if (!G0.length && zem && L > 14 && v > 5) for (let s = a + L / (L > 60 ? 6 : 2); s < c - 4; s += L > 60 ? L / 3 : L) { vStene(b, h, X, i, s - 2.2, s + 2.2, h.g - 0.2, h.g + 4.6, 0, 0.16, BRA); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, h.g + 5.2, s, 0.4, 0.8] : [X(s), h.g + 5.2, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
}
/** vnútro veľkej haly: betónová podlaha tesne pod hlavou koľajníc, stĺpy, žeriavová dráha v severnej lodi, dva mostové žeriavy a svietidlá */
function vnutro({ b, svetla }, X) {
  const L = HALY.filter((h) => h.velka), g = L[0].g, y = g + 8.6; for (const h of L) { for (let u = h.u0 + 0.6; u < h.u1; u += 23.6) kv(b, X(u) - 0.3, X(u) + 0.3, g - 0.5, h.e - 0.4, h.v1 - 0.6, h.v1, BET); for (let u = h.u0 + 0.6; u < h.u1; u += 11.8) kv(b, X(u) - 0.2, X(u) + 0.2, h.e - 1.5, h.e - 0.5, h.v0, h.v1, SVE); for (let u = h.u0 + 12; u < h.u1; u += 47) svetla.push([X(u), h.e - 1, (h.v0 + h.v1) / 2, 7, 0.5]); }
  for (const h of L) { const P = new THREE.PlaneGeometry(h.u1 - h.u0 - 0.4, h.v1 - h.v0 - 0.4).rotateX(-Math.PI / 2), n = P.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0.6, 0.27, 0.753); /* naklonená normála: sneh padá len na vodorovné plochy a v hale nemá byť */ b.geo(P, 0x9a9b95, new THREE.Matrix4().setPosition((X(h.u0) + X(h.u1)) / 2, h.g - 0.16, (h.v0 + h.v1) / 2)); }
  const [z0, z1] = [L[0].v0 + 1, L[0].v1 - 1]; for (const z of [z0, z1]) kv(b, X(-60), X(219), y, y + 0.6, z - 0.2, z + 0.2, TM); for (const u of [-20, 96]) { for (const s of [-1, 1]) kv(b, X(u + s) - 0.2, X(u + s) + 0.2, y + 0.7, y + 1.8, z0, z1, ZLT); kv(b, X(u) - 1.3, X(u) + 1.3, y + 1.8, y + 2.4, -127, -124, TM); b.rod([X(u), y + 1.8, -125.5], [X(u), y - 1.8, -125.5], 0.04, TM, 3); kv(b, X(u) - 0.3, X(u) + 0.3, y - 2.5, y - 1.8, -125.7, -125.3, ZLT); }
}
/** žeriavová dráha s odloženými dvojkolesiami a žeriavom na južnom konci */
function draha({ b, svetla }, X) {
  const [u0, u1, v0, v1, h_, g_] = DRAHA, y = h_ / 10, g = g_ / 10, d = new THREE.CylinderGeometry(0.46, 0.46, 0.13, 12).rotateX(Math.PI / 2); for (const u of [u0, u1]) { kv(b, X(u) - 0.3, X(u) + 0.3, y - 1, y, v0, v1, SI2); for (let v = v0; v <= v1; v += 12.3) kv(b, X(u) - 0.3, X(u) + 0.3, g - 1, y - 1, v - 0.3, v + 0.3, BET); }
  for (const v of [v1 - 4.6, v1 - 1.8]) kv(b, X(u0), X(u1), y + 0.1, y + 1.3, v - 0.25, v + 0.25, ZLT); kv(b, X(181), X(184), y + 1.3, y + 2.2, v1 - 4.8, v1 - 1.6, TM);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const x = X(174 + j * 5.2), z = v0 + 22 + i * 13; for (const s of [-0.75, 0.75]) b.geo(d, HRDZA, new THREE.Matrix4().setPosition(x, g + 0.46, z + s)); b.rod([x, g + 0.46, z - 1], [x, g + 0.46, z + 1], 0.09, 0x5a4338, 5); } svetla.push([X(183), y + 0.05, v1 - 3.2, 3, 0.6]);
}
/** posuvňa: plošina, ktorá medzi koľajami a halami prenáša vozne; koľaje v hre končia pred ňou */
function posuvna({ b }, X) { const g = 0; for (const u of [-115, -107.5, -100]) kv(b, X(u) - 0.07, X(u) + 0.07, g - 0.4, g + 0.12, 166, 288, 0x7d6a5e); kv(b, X(-118), X(-97), g + 0.12, g + 0.5, 254, 260, TM); for (const z of [256.3, 257.75]) kv(b, X(-118), X(-97), g + 0.5, g + 0.65, z - 0.04, z + 0.04, HRDZA); for (const z of [254, 260]) kv(b, X(-118), X(-97), g + 0.5, g + 1.5, z - 0.05, z + 0.05, ZLT); kv(b, X(-117.5), X(-114.8), g + 0.5, g + 3.1, 260.2, 262.6, SVE); kv(b, X(-117.3), X(-115), g + 1.6, g + 2.6, 260.1, 262.7, OK); }
const CASTI = [['veľká hala', (h) => h.v1 < 60, [-85, 222, -170, 48], [68, -60], (q, X) => vnutro(q, X)], ['staré dielne', (h) => h.v0 > 150 && h.u0 !== -89, [-78, 197, 150, 303], [60, 226], (q, X) => { const [u0, u1, v0, v1, t, f] = STROJ; kv(q.b, X(u0), X(u1), 7, t / 10, v0, v1, SVE); kv(q.b, X(u0) - 0.2, X(u1) + 0.2, t / 10, t / 10 + 0.3, v0 - 0.2, v1 + 0.2, parseInt(f, 16)); kv(q.b, X(u0 + 1), X(u1 - 1), t / 10 - 2, t / 10 - 0.9, v1, v1 + 0.06, OK); draha(q, X); }], ['hala pri trati', (h) => h.u0 === -89, [-119, 4, 165, 324], [-50, 260], (q, X) => posuvna(q, X)]];
export const TRNAVA_OPRAVOVNA = CASTI.map(([n, je, [A, B, C, D], [mu, mv], navyse]) => {
  const L = HALY.filter(je), X = (u) => u - mu, st = [], ob = (h) => [X(h.u0), X(h.u1), h.v0, h.v1];
  for (const h of L.filter((q) => q.br || q.velka)) for (const s of STRANY) for (const [a, c, od] of useky(h, s)) { if (od !== h.g) continue; let p = a; const G = h.br && s < 2 ? h.br.filter((k) => k[0] === s && k[1] > a && k[1] < c).map((k) => k[1]).sort((e, f) => e - f) : []; for (const k of [...G, null]) { const e = k === null ? c : k - BR; if (e - p > 0.6) st.push(s < 2 ? [X(s ? h.u1 - 0.3 : h.u0), X(s ? h.u1 : h.u0 + 0.3), p, e] : [X(p), X(e), s === 3 ? h.v1 - 0.3 : h.v0, s === 3 ? h.v1 : h.v0 + 0.3]); p = k + BR; } }
  return { nazov: 'Opravovňa Trnava, ' + n, druh: 'opravovňa vozňov', p: bod(mu, 0), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: 3500, stred: [0, mv], obrys: [[X(A), C], [X(B), C], [X(B), D], [X(A), D]], skryte: S.filter((q) => q[0] >= A && q[0] <= B && q[1] >= C && q[1] <= D).map((q) => [X(q[0]), q[1]]),
    casti: [...L.filter((h) => !h.br && !h.velka).map(ob), ...st], stropy: L.filter((h) => h.br || h.velka).map((h) => [...ob(h), h.e]), postav() { const q = novy(); for (const h of L) hala(q, h, X); navyse(q, X); return q; } };
});
