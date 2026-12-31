// Košice, nákladná stanica: sklad pri Hornáde s rampou, portálovým žeriavom a skládkami, dve opravovne vozňov v koľajisku a osvetľovacie veže.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky z roku 2019 (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap. Mená miest: vlaky.net, objekt 217, a zscargo.sk.
// Odhad: farby a okná stien, vráta, tvar žeriavu a veží, počet kmeňov a výška kôp. Koľaje, točňa a haly rušňového depa sú inde (assets/siet, tocne.js, depa.js).
// Osi H (Hornád): u doprava k rieke, v pozdĺž koľají na juh, stred 48.718, 21.2749, otočenie −32,6°. Osi O (opravovne): stred 48.7135, 21.2728, otočenie −18,5°.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const PI = Math.PI, KX = 73450, KZ = 111200, OK = 0x2b363d, SI = 0xb4babb, SI2 = 0x7f878a, TM = 0x3c4346, BET = 0xaeaaa0, CE = 0xa8402f, ZL = 0xd8a92c, DR = [0xb08a5c, 0x9c7446, 0xc39c6c, 0x86643f], KUR = 0x6b5138;
const os = (la, lo, st) => { const a = st * PI / 180, C = Math.cos(a), S = Math.sin(a); return { os: [C, S], P: (u, v) => [Math.round((lo + (u * C - v * S) / KX) * 1e7), Math.round((la - (u * S + v * C) / KZ) * 1e7)] }; };
const H = os(48.718, 21.2749, -32.6), O = os(48.7135, 21.2728, -18.5);
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const nah = (i, k = 1) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
/** zvislý obdĺžnik na stene: i = 0 západ, 1 východ, 2 sever, 3 juh; r = [x0, x1, z0, z1], a, c = rozsah pozdĺž steny */
const naStene = (b, r, i, a, c, y0, y1, col, d = 0.07) => { const x = i ? r[1] + d : r[0] - d, z = i === 2 ? r[2] - d : r[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** kváder budovy s plochou strechou a atikou; brany = [stena, stred, šírka, výška] sú otvory, cez ktoré vidno dnu (koľaje) */
function blok(b, r, h, c, f, brany = []) {
  const [x0, x1, z0, z1] = r, T = 0.4;
  if (!brany.length) kv(b, x0, x1, -4, h - 0.05, z0, z1, c);
  else {
    kv(b, x0, x1, h - 0.6, h - 0.05, z0, z1, c);
    for (let i = 0; i < 4; i++) {
      const zv = i < 2, a0 = zv ? z0 : x0, a1 = zv ? z1 : x1, w = i === 0 ? x0 : i === 1 ? x1 - T : i === 2 ? z0 : z1 - T, D = (p, q, y0, y1) => { if (q - p > 0.05) zv ? kv(b, w, w + T, y0, y1, p, q, c) : kv(b, p, q, y0, y1, w, w + T, c); }; let od = a0;
      for (const [s, m, sir, vys] of brany) { if (s !== i) continue; const p = m - sir / 2, q = m + sir / 2; D(od, p, -4, h - 0.6); D(p, q, vys, h - 0.6); D(p, q, -4, -0.35); od = q; naStene(b, r, i, p - 0.25, p, 0, vys, ZL, 0.1); naStene(b, r, i, q, q + 0.25, 0, vys, ZL, 0.1); naStene(b, r, i, p - 0.25, q + 0.25, vys, vys + 0.45, SI2, 0.1); }
      D(od, a1, -4, h - 0.6);
    }
  }
  kv(b, x0 + 0.3, x1 - 0.3, h - 0.1, h + 0.02, z0 + 0.3, z1 - 0.3, f); for (const [a, e, p, q] of [[x0 - 0.1, x1 + 0.1, z0 - 0.1, z0 + 0.3], [x0 - 0.1, x1 + 0.1, z1 - 0.3, z1 + 0.1], [x0 - 0.1, x0 + 0.3, z0 + 0.3, z1 - 0.3], [x1 - 0.3, x1 + 0.1, z0 + 0.3, z1 - 0.3]]) kv(b, a, e, h - 0.1, h + 0.35, p, q, SI2);
}
/** pás okien s priečkami; vynechá brány */
function okna(b, r, i, y0, y1, krok = 6, von = []) { const [a, c] = i < 2 ? [r[2], r[3]] : [r[0], r[1]], n = Math.max(1, Math.round((c - a - 1.6) / krok)), k = (c - a - 1.6) / n; for (let j = 0; j < n; j++) { const p = a + 0.8 + j * k + 0.25, q = p + k - 0.5; if (von.some((m) => q > m[0] && p < m[1])) continue; naStene(b, r, i, p, q, y0, y1, OK); } }
/** sklený hrebeňový svetlík na streche */
function svetlik(b, x0, x1, z0, z1, d, h, col = 0xbfd0d3) {
  const X = x1 - x0 > z1 - z0, m = X ? (z0 + z1) / 2 : (x0 + x1) / 2, V = X ? (t, s, y) => [t, y, s] : (t, s, y) => [s, y, t], [a, c] = X ? [x0, x1] : [z0, z1], [e, f] = X ? [z0, z1] : [x0, x1], Q = (p, q, r, s, k) => (X ? b.quad(p, q, r, s, k) : b.quad(s, r, q, p, k));
  Q(V(a, e, d), V(a, m, h), V(c, m, h), V(c, e, d), col); Q(V(a, m, h), V(a, f, d), V(c, f, d), V(c, m, h), col); for (const [t, s] of [[a, 0], [c, 1]]) { const T = [V(t, e, d), V(t, f, d), V(t, m, h)]; if (s === (X ? 1 : 0)) T.reverse(); b.tri(...T, SI); }
}
/** osvetľovacia veža: stožiar, hore ramená so svetlometmi */
function veza(q, x, z, h, y0 = 0) {
  const { b } = q; b.rod([x, y0 - 3, z], [x, y0 + h * 0.5, z], 0.34, SI2, 8).rod([x, y0 + h * 0.5, z], [x, y0 + h, z], 0.22, SI2, 8); kv(b, x - 0.8, x + 0.8, y0 - 2, y0 + 0.5, z - 0.8, z + 0.8, BET);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.6, e = [x + Math.cos(a) * 1.7, y0 + h - 0.3, z + Math.sin(a) * 1.7]; b.rod([x, y0 + h - 0.6, z], e, 0.07, SI2, 4); b.box(e[0], e[1] + 0.1, e[2], 0.9, 0.55, 0.9, TM); q.svetla.push([e[0], e[1] - 0.2, e[2], 0.8, 0.8]); } q.lampy.push([x, y0 + h - 1, z]);
  b.rod([x + 0.45, y0, z], [x + 0.35, y0 + h - 1, z], 0.04, SI2, 4);
}
/** kopa sypkého materiálu */
const kopa = (b, x, z, r, h, c, y = 0) => b.geo(new THREE.ConeGeometry(r, h + 0.6, 11, 1, true), c, new THREE.Matrix4().makeRotationY(nah(x + z) * 6).setPosition(x, y + (h + 0.6) / 2 - 0.6, z));
const STENA = [0xc9c6bb, 0xbdbdb6, 0xd2ccbd];

// ── Hornád 1: sklad, 169 × 62 m, strecha 7,6 m nad dvorom, dve koľaje končia vnútri ──
const SKLAD = { nazov: 'Sklad nákladnej stanice Košice', druh: 'sklad', p: H.P(-34.5, -119.5), os: H.os, podlazia: 1, nm: 204.75, zem: 0, dominanta: 3000, stred: [0, 0], obrys: [[-46, -88], [46, -88], [46, 88], [-46, 88]], skryte: [[0, 0], [0, 60], [0, -60]],
  casti: [], stropy: [[-31, 31, -84.5, 84.5, 7]],
  postav() {
    const q = novy(), { b, svetla } = q, r = [-31, 31, -84.5, 84.5], h = 7.7, BR = [[3, -7.3, 9.4, 5.6], [3, 9.5, 11, 5.6]]; blok(b, r, h, STENA[0], 0x4a4f52, BR);
    // vnútri: podlaha skladu vyššie ako koľaje, stĺpy a tovar na paletách; ďalej od brány je sklad prázdny
    kv(b, -30.6, -13, -0.4, 1.1, -84, 84, BET); kv(b, 15.6, 30.6, -0.4, 1.1, -84, 84, BET); kv(b, -1.6, 3, -0.4, 1.1, -84, 84, BET); kv(b, -30.6, 30.6, -0.5, -0.36, -84, 84, 0x77736a); for (let z = -78; z < 84; z += 12) for (const x of [-22, -1, 22]) kv(b, x - 0.25, x + 0.25, 1, h - 0.6, z - 0.25, z + 0.25, SI);
    for (let i = 0; i < 26; i++) { const x = nah(i, 2) < 0.5 ? -28 + nah(i) * 13 : 17 + nah(i) * 12, z = 82 - nah(i, 3) * 70, v = 0.8 + nah(i, 4) * 1.6; kv(b, x - 0.6, x + 0.6, 1.1, 1.24, z - 0.5, z + 0.5, DR[1]); kv(b, x - 0.55, x + 0.55, 1.24, 1.24 + v, z - 0.45, z + 0.45, [0xb08a55, 0xd9d5c8, 0x6f8fa8, 0xa59a80][i % 4]); }
    // strecha: tri rady svetlíkov, pásy opráv lepenky, prepážky
    for (const x of [-18.3, -0.3, 17.6]) svetlik(b, x - 2.2, x + 2.2, -82, 82, h, h + 2, 0x7d9896); for (const z of [-32, 36]) kv(b, -30.6, 30.6, h, h + 0.32, z - 0.2, z + 0.2, 0x6f4334); for (let i = 0; i < 14; i++) { const x = [-26, -9, 9, 26][i % 4], z = -76 + i * 11.5; kv(b, x - 3.4, x + 3.4, h + 0.02, h + 0.05, z - 4, z + 4, [0x6d7273, 0x5a6063, 0x83878a][i % 3]); if (i % 2) b.rod([x, h, z], [x, h + 1.1, z], 0.28, SI2, 6); }
    // západná strana: nákladné brány a rampa pre autá pod striedkou, východná: brány a okná
    kv(b, -34, -31, -1, 1.1, -82, 82, BET); kv(b, -34.6, -31, 5, 5.25, -82, 82, SI2); for (let i = 0; i < 14; i++) { const z = -76 + i * 11.7; naStene(b, r, 0, z - 1.9, z + 1.9, 1.1, 4.7, i % 3 ? 0x5f7f8a : 0x8f9698, 0.08); b.rod([-34.4, 1, z + 5.8], [-34.4, 5, z + 5.8], 0.09, SI2, 4); kv(b, -34.15, -34, 0.3, 0.95, z - 1.4, z + 1.4, TM); }
    for (let i = 0; i < 7; i++) { const z = -70 + i * 22; naStene(b, r, 1, z - 2.2, z + 2.2, 0, 4.4, i % 2 ? 0x5f7f8a : 0x7c6a52, 0.08); } okna(b, r, 1, 5.2, 6.6, 6); okna(b, r, 0, 5.6, 6.7, 6); okna(b, r, 2, 5, 6.4, 6); okna(b, r, 3, 5.9, 6.7, 6, [[-13, 16]]);
    for (const z of [-60, -20, 20, 60]) { svetla.push([-31.5, 4.9, z, 0.5, 0.9]); svetla.push([31.4, 4.9, z, 0.5, 0.9]); } svetla.push([-7.3, 6.1, 84.9, 1.2, 0.4], [9.5, 6.1, 84.9, 1.2, 0.4]); return q;
  } };

// ── Hornád 1: rampa pri koľaji 201, portálový žeriav, guľatina a klanicové rámy ──
const DVOR = { nazov: 'Rampa a skládka dreva Košice', druh: 'nákladný dvor', p: H.P(-55, 40), os: H.os, podlazia: 1, nm: 204.75, zem: 0, stred: [0, 0], obrys: [[-47, -78], [74, -78], [74, 74], [-47, 74]], skryte: [], casti: [], uzemia: [[[-38.5, -86], [-37.5, -86], [-37.5, 74], [-38.5, 74]]], // skládka dreva: bez stromov
 
  postav() {
    const q = novy(), { b } = q, X = (u) => u + 55, Z = (v) => v - 40;
    kv(b, X(-73), X(-55.6), -2, 1.15, Z(-4), Z(86), 0x9b968a); kv(b, X(-55.95), X(-55.6), 0.9, 1.22, Z(-4), Z(86), 0xc9c4b4); for (let v = 0; v < 86; v += 6) kv(b, X(-55.62), X(-55.5), 0, 0.9, Z(v), Z(v + 0.3), TM); // bočná rampa
    b.quad([X(-73), 1.15, Z(86)], [X(-55.6), 1.15, Z(86)], [X(-55.6), 1.15, Z(-4)], [X(-73), 1.15, Z(-4)], 0x8f8b80); b.quad([X(-73), 0, Z(98)], [X(-60), 0, Z(98)], [X(-60), 1.15, Z(86)], [X(-73), 1.15, Z(86)], 0x8a867b); b.tri([X(-60), 0, Z(98)], [X(-60), 0, Z(86)], [X(-60), 1.15, Z(86)], 0x9b968a); b.tri([X(-73), 0, Z(86)], [X(-73), 0, Z(98)], [X(-73), 1.15, Z(86)], 0x9b968a);
    // portálový žeriav nad koľajou 201 a kontajnery pri ňom
    { const v = Z(-11), a = X(-66), c = X(-47.6), y = 9.2; for (const x of [a, c]) { for (const s of [-2.4, 2.4]) b.rod([x, x === a ? 0 : 0, v + s], [x, y - 1, v + s * 0.35], 0.24, CE, 6); kv(b, x - 0.35, x + 0.35, 0, 0.7, v - 3.2, v + 3.2, CE); kv(b, x - 0.12, x + 0.12, -0.3, 0.1, v - 14, v + 14, TM); } for (const s of [-0.9, 0.9]) kv(b, a - 1.6, c + 4.2, y - 1, y + 0.2, v + s - 0.25, v + s + 0.25, CE); kv(b, X(-58.5), X(-55.8), y + 0.2, y + 1.4, v - 1.4, v + 1.4, 0x7d3226); b.rod([X(-57), y, v], [X(-57), 4.6, v], 0.04, TM, 4); kv(b, X(-57.6), X(-56.4), 4, 4.6, v - 1, v + 1, ZL); kv(b, c - 1.9, c - 0.4, y - 3.4, y - 1, v - 0.9, v + 0.9, SI); naStene(b, [c - 1.9, c - 0.4, v - 0.9, v + 0.9], 0, v - 0.8, v + 0.8, y - 2.7, y - 1.5, OK); q.svetla.push([X(-57), y - 1.2, v, 0.7, 0.7]); }
    [[-71, -27, 0xc2512f], [-68, -27, 0x2f5a86], [-71, -20, 0x2f5a86], [-74.5, -24, 0x8a2f2a], [-74.5, -17, 0x4c5a60]].forEach(([u, v, c]) => { kv(b, X(u - 1.22), X(u + 1.22), 0, 2.6, Z(v - 3.05), Z(v + 3.05), c); for (let k = -5; k < 6; k++) for (const s of [-1.25, 1.25]) kv(b, X(u + s) - 0.03, X(u + s) + 0.03, 0.15, 2.45, Z(v + k * 0.55) - 0.08, Z(v + k * 0.55) + 0.08, SI2); });
    // guľatina kolmo na cestu, hromady popri celom svahu
    for (let i = 0, v = -36; v < 112; i++) { const w = 3 + nah(i, 5) * 3.5, x0 = X(-99 + (v > 60 ? (v - 60) * 0.05 : 0)), n = Math.round(w / 0.42); for (let k = 0; k < n; k++) for (let e = 0; e < (nah(i, 6) < 0.4 ? 3 : 2) - (k === 0 || k === n - 1 ? 1 : 0); e++) { const z = Z(v) + k * 0.42 + e * 0.2, L = 5 + nah(i * 31 + k, e) * 2.2, y = 0.2 + e * 0.36; b.rod([x0 + nah(k, i) * 0.7, y, z], [x0 + L, y + 0.03, z + (nah(k + e, i) - 0.5) * 0.3], 0.19, DR[(k + i) % 4], 5); } v += w + 0.7 + nah(i, 7) * 1.6; }
    kv(b, X(-98), X(-86), -0.4, 0.03, Z(-36), Z(112), 0x5c4a38); // kôra a drevený odpad na zemi
    // žlté klanicové rámy na drevo, ktoré sa kladú na plošinové vozne, 26 kusov v troch skupinách
    for (const [v0, n, u] of [[-20, 9, -8], [16, 9, -9.5], [52, 8, -13]]) for (let i = 0; i < n; i++) { const z = Z(v0 + i * 3.4), x = X(u - i * 0.12); kv(b, x - 4.6, x + 4.6, 0.1, 0.36, z - 1.25, z - 1.0, ZL); kv(b, x - 4.6, x + 4.6, 0.1, 0.36, z + 1.0, z + 1.25, ZL); for (let k = 0; k < 5; k++) { const p = x - 4.4 + k * 2.2; kv(b, p - 0.13, p + 0.13, 0.1, 0.4, z - 1.2, z + 1.2, ZL); for (const s of [-1.17, 1.17]) kv(b, p - 0.1, p + 0.1, 0.36, 1.9, z + s - 0.08, z + s + 0.08, ZL); } if (i % 4 === 1) for (let k = 0; k < 5; k++) b.rod([x - 4.2, 0.6 + (k % 2) * 0.35, z - 0.8 + k * 0.4], [x + 4.2, 0.6 + (k % 2) * 0.35, z - 0.8 + k * 0.4], 0.18, DR[k % 4], 5); }
    for (const [u, v, h] of [[-33.2, -9.5, 24.7], [-3, 98, 25.5]]) veza(q, X(u) - (u === -3 ? 25 : 0), Z(v), h); return q;
  } };

// ── Hornád 2: kamenivo medzi betónovými stenami, uhlie pri krajnej koľaji, dve veže na ploche ──
const SKLADKA = { nazov: 'Skládka kameniva Košice', druh: 'skládka', p: H.P(84, -160), os: H.os, podlazia: 1, nm: 204.8, zem: 0, stred: [0, 0], obrys: [[-14, -46], [13, -46], [13, 44], [-14, 44]], skryte: [], casti: [],
  postav() {
    const q = novy(), { b } = q; for (const z of [-40, -24, -8, 8, 24]) { for (let k = 0; k < 5; k++) for (let e = 0; e < 3 - (k > 3 ? 1 : 0); e++) kv(b, -5 + k * 2.42, -5 + k * 2.42 + 2.36, e * 0.8, e * 0.8 + 0.78, z - 0.4, z + 0.4, e % 2 ? 0xa9a69c : 0xb5b1a6); } for (let z = -40; z < 24; z += 2.42) for (let e = 0; e < 2; e++) kv(b, 7.1, 7.9, e * 0.8, e * 0.8 + 0.78, z, z + 2.36, e ? 0xa9a69c : 0xb5b1a6);
    [[1, -32, 6.2, 3.4, 0xb9a582], [0, -16, 6.4, 3.1, 0x8b8f90], [-4, -14, 3.6, 1.7, 0x999c9b], [1, 0, 6.3, 3.3, 0xc0ad88], [0, 16, 6.2, 2.9, 0x7f8587], [-4, 19, 3.4, 1.8, 0xa58f7a]].forEach(([x, z, r, h, c]) => kopa(b, x, z, r, h, c)); for (let i = 0; i < 40; i++) { const x = -8 + nah(i) * 12, z = 26 + nah(i, 2) * 9, s = 0.3 + nah(i, 3) * 0.6; b.box(x, s * 0.35, z, s, s * 0.9, s, [0xb7a892, 0x9d9484, 0xc8bca6][i % 3], nah(i, 4) * 3); } return q;
  } };
const UHLIE = { nazov: 'Skládka uhlia Košice', druh: 'skládka', p: H.P(88, 90), os: H.os, podlazia: 1, nm: 204.8, zem: 0, stred: [0, 0], obrys: [[-70, -58], [12, -58], [12, 60], [-70, 60]], skryte: [], casti: [],
  postav() { const q = novy(), { b } = q; for (let i = 0; i < 9; i++) { const v = -26 + i * 8, u = 13 - (v + 26) * 0.5 + 0.5; kopa(b, u, v, 2.6 + nah(i) * 1.4, 1 + nah(i, 2) * 0.9, i % 3 ? 0x25262a : 0x303136); } for (const [u, v] of [[8, -8], [-7, 26]]) { kv(b, u - 1.2, u + 1.2, 0.2, 1.7, v - 2.6, v + 2.6, 0x39464b); kv(b, u - 1, u + 1, 1.5, 1.72, v - 2.4, v + 2.4, 0x26272a); } veza(q, 30.5 - 88, 39 - 90, 26.5); veza(q, 31.7 - 88, 136 - 90, 25); return q; } };

// ── opravovňa vozňov: nákladné vozne, 57 × 174 m, dve priečne vysoké haly; výšky nad koľajou podľa lasera ──
const kolesa = (b, x, z, n) => { for (let i = 0; i < n; i++) { const c = z + i * 1.15; b.rod([x - 0.75, 0.46, c], [x + 0.75, 0.46, c], 0.08, 0x6d7173, 6); for (const s of [-0.72, 0.72]) b.rod([x + s - 0.06, 0.46, c], [x + s + 0.06, 0.46, c], 0.46, 0x5a4a40, 14); } };
const JUH = { nazov: 'Opravovňa nákladných vozňov Košice', druh: 'opravovňa vozňov', p: O.P(-14, 143), os: O.os, podlazia: 1, nm: 204.7, zem: 0, dominanta: 4000, stred: [0, 0], obrys: [[-34, -92], [36, -92], [36, 112], [-34, 112]], skryte: [[0, 0], [0, -60], [0, 70]], casti: [], stropy: [[-29, 28, -87, 87, 11]],
  postav() {
    const q = novy(), { b, svetla } = q, K = [-13, -6, 5, 12], T = K.map((x) => [2, x, 4.4, 5.6]), D = K.map((x) => [3, x, 4.4, 5.6]), S1 = 0xcbc7ba, F = 0x8d8b84;
    // stred v osiach O je u = −14: koľaje −27, −20, −9 a −2
    for (const [z0, z1, br] of [[-87, -62.5, T], [-42.5, 41, []], [61, 86.5, D]]) { const r = [-19.5, 18.7, z0, z1]; if (br.length) blok(b, r, 11.9, S1, F, br); else { kv(b, r[0], r[1], 11.3, 11.85, z0, z1, S1); kv(b, r[0], r[1], 11.85, 11.95, z0, z1, F); for (const x of [r[0], r[1] - 0.4]) kv(b, x, x + 0.4, 7, 11.4, z0, z1, S1); } for (const i of [0, 1]) okna(b, r, i, 10.4, 11.3, 6); }
    for (const [z0, z1] of [[-62.5, -42.5], [41, 61]]) { const r = [-28.5, 30, z0, z1]; kv(b, r[0], r[1], 15.2, 15.8, z0, z1, S1); kv(b, r[0] - 0.2, r[1] + 0.2, 15.8, 16.1, z0 - 0.2, z1 + 0.2, F); for (const [a, e] of [[r[0], r[0] + 0.4], [r[1] - 0.4, r[1]]]) kv(b, a, e, -4, 15.3, z0, z1, S1); for (const [a, e] of [[z0, z0 + 0.4], [z1 - 0.4, z1]]) kv(b, r[0], r[1], 11.4, 15.3, a, e, S1); svetlik(b, r[0] + 3, r[1] - 7, (z0 + z1) / 2 - 2.2, (z0 + z1) / 2 + 2.2, 16.1, 18, 0xc6d8da); for (const i of [0, 1]) { okna(b, r, i, 3, 5.6, 5); okna(b, r, i, 9, 13.6, 5); } for (const i of [2, 3]) okna(b, r, i, 12.4, 14.6, 6); }
    // bočné trakty: západný s dielňami, východný nižší
    for (const [r, h] of [[[-28.5, -19.5, -87, -62.5], 7.7], [[-28.5, -19.5, -42.5, 41], 10.2], [[-28.5, -19.5, 61, 86.5], 10.2], [[18.7, 27.5, -87, -62.5], 7.4], [[18.7, 27.5, -42.5, 5], 4.9], [[18.7, 27.5, 5, 41], 7.3], [[18.7, 27.5, 61, 86.5], 5]]) { blok(b, r, h, S1, F); const i = r[0] < 0 ? 0 : 1; okna(b, r, i, 1.4, 3.4, 4); if (h > 7) okna(b, r, i, h - 2.6, h - 0.9, 4); }
    for (const [x, od, po] of [[-9.5, -82, -67], [8, -82, -67], [-9.5, -36, 36], [8, -36, 36], [-9.5, 66, 79], [8, 66, 79]]) svetlik(b, x - 2.4, x + 2.4, od, po, 11.95, 13.9, 0xdde6e6);
    for (let z = -82; z < 84; z += 14) for (const x of [-15, 0, 14]) if (!(z > -64 && z < -41) && !(z > 40 && z < 62)) b.rod([x, 11.9, z], [x, 12.9, z], 0.3, TM, 6);
    // vnútri: podlaha, montážne jamy, stĺpy s dráhou mostového žeriava, dvojkolesia
    kv(b, -19, 18.3, -0.5, -0.36, -86.5, 86, 0x8d8a82); for (const x of K) kv(b, x - 0.45, x + 0.45, -0.4, -0.34, -80, 80, 0x2b2e30); for (let z = -84; z < 86; z += 12) for (const x of [-16.5, -0.5, 16.8]) kv(b, x - 0.25, x + 0.25, -0.4, 11.3, z - 0.25, z + 0.25, SI2); for (const x of [-16.5, 16.8]) kv(b, x - 0.2, x + 0.2, 7.4, 7.9, -86, 86, ZL); for (const z of [-20, 24]) { kv(b, -16.5, 16.8, 7.9, 8.8, z - 0.5, z + 0.5, ZL); kv(b, -4, -2, 8.8, 9.6, z - 0.9, z + 0.9, TM); }
    for (const z of [-70, -30, 10, 50]) for (const x of [-9.5, 8.5]) { svetla.push([x, 10.6, z, 1.6, 0.4]); }
    kolesa(b, -23.5, 91, 12); kolesa(b, -20.6, 92, 10); kolesa(b, -17.6, 91, 9); // dvojkolesia na dvore, na snímke južne od haly
    for (const [i, z] of [[2, -87.4], [3, 87]]) for (const x of K) svetla.push([x, 6.3, z, 0.8, 0.4], ...(i ? [] : [])); return q;
  } };

// ── menšia opravovňa pri severnom zhlaví, 32 × 106 m ──
const SEVER = { nazov: 'Opravovňa osobných vozňov Košice', druh: 'opravovňa vozňov', p: O.P(13, -190), os: O.os, podlazia: 1, nm: 204.8, zem: 0, dominanta: 3000, stred: [0, 0], obrys: [[-34, -62], [22, -62], [22, 62], [-34, 62]], skryte: [[0, 0], [0, -40], [0, 40], [-23, -43]], casti: [[-28, -18, -55.5, -30]], stropy: [[-16, 16, -53.5, 53, 6.8]],
  postav() {
    const q = novy(), { b, svetla } = q, S1 = 0xd0cbbd, F = 0x7f7a72, K = [-9, 8.5], r1 = [-16, 16, -53.5, -31.5], r2 = [-16, 16, -31.5, -16.5], r3 = [-16, 16, -16.5, 53];
    blok(b, r1, 8, S1, F, []); for (const z of [-48, -42.5, -35.5]) svetlik(b, -12, 9, z - 1.8, z + 1.8, 8.05, 9.7, 0x7f9fb0); okna(b, r1, 0, 4.8, 6.8, 5); okna(b, r1, 1, 1.4, 6.8, 5); okna(b, r1, 2, 4.8, 6.8, 5);
    blok(b, r2, 11.3, S1, F, []); svetlik(b, -12, 9, -26.2, -21.8, 11.3, 13.1, 0x7f9fb0); okna(b, r2, 0, 8.4, 10.4, 5); okna(b, r2, 1, 8.4, 10.4, 5); okna(b, r2, 1, 1.6, 5, 5);
    blok(b, r3, 6.7, S1, F, K.map((x) => [3, x, 4.4, 5.4])); kv(b, -5.2, 5, 6.7, 8.6, -14, 14, 0x9b9484); for (const x of [-9, 9.5]) svetlik(b, x - 1.8, x + 1.8, -13, 46, 6.75, 8.3, 0xd3dedf); okna(b, r3, 0, 2, 5.2, 5); okna(b, r3, 1, 2, 5.2, 5);
    kv(b, -15.6, 15.6, -0.5, -0.36, -16, 52.6, 0x8d8a82); for (const x of K) kv(b, x - 0.45, x + 0.45, -0.4, -0.34, -12, 48, 0x2b2e30); for (const x of K) { kv(b, x - 3.4, x + 3.4, 5.6, 5.75, 53, 55.6, 0x5c8a8c); svetla.push([x, 5.4, 53.6, 1, 0.4]); }
    kv(b, -28, -18, -4, 7, -55.5, -30, 0xb6bbbb); kv(b, -28.3, -17.7, 7, 7.2, -55.8, -29.7, 0xa8a9a4); naStene(b, [-28, -18, -55.5, -30], 3, -26, -20, 0, 4.6, 0x5f7f8a); naStene(b, [-28, -18, -55.5, -30], 0, -53, -33, 4.6, 6, OK); // plechový sklad pri ceste
    kv(b, -3.6, 3.6, -3, 4.7, 53, 59.5, S1); kv(b, -3.8, 3.8, 4.7, 4.9, 53, 59.7, F); return q;
  } };

// ── osvetľovacie veže v zoraďovacom koľajisku ──
const veze = (nazov, L) => ({ nazov, druh: 'osvetľovacie veže', p: O.P(L[0][0], L[0][1]), os: O.os, podlazia: 1, nm: L[0][3], zem: 0, stred: [0, 0], obrys: [[0, 0]], oblast: true, skryte: [], casti: [], postav() { const q = novy(); for (const [u, v, h, n] of L) veza(q, u - L[0][0], v - L[0][1], h, n - L[0][3]); return q; } });
const uv = (la, lo) => { const x = (lo - 21.2728) * KX, z = (48.7135 - la) * KZ, [C, S] = O.os; return [x * C + z * S, -x * S + z * C]; };
const M = (la, lo, h, n) => [...uv(la, lo), h, n];
export const KOSICE_NAKLADNA = [SKLAD, DVOR, SKLADKA, UHLIE, JUH, SEVER, veze('Osvetľovacia veža Košice 1', [M(48.71542, 21.272817, 24, 204.9)]), veze('Osvetľovacia veža Košice 2', [M(48.711963, 21.274563, 24, 204.5)]), veze('Osvetľovacie veže Košice 3', [M(48.710818, 21.27497, 24, 204.4), M(48.711355, 21.276898, 24, 203.5)])];
