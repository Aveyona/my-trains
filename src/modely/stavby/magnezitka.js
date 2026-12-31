// Bývalá Magnezitka v Košiciach-Ťahanovciach: druhý komín, skelet zbúranej haly, vysoký blok pri vlečke, pole sute po zbúraných peciach a hromady šrotu pri hornej hale.
// Polohy, dĺžky a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky z roku 2019 (© GKÚ Bratislava, NLC, CC BY 4.0). Hlavný komín 114 m kreslí src/priemysel.js, ostatné budovy mapa.
// Odhad: hrúbka stĺpov a počet poschodí skeletu, okná bloku, tvar hromád.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { nahoda } from '../vagony/ludia.js';

const BET = 0xa59f92, BET2 = 0x8b857a, TE = 0x9a5b41, TE2 = 0x7d4833, TM = 0x25282a, SUT = [0xb8ad98, 0xa79c88, 0xc4bba9, 0x9c7a66];
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const obdlznik = (a, c, d, e) => [[a, d], [c, d], [c, e], [a, e]];
/** nízka hromada: nepravidelný kopec s polomermi rx, rz a výškou v */
function halda(b, x, z, rx, rz, v, farby, sem) {
  const r = nahoda(sem), n = 14, K = [1, 0.72, 0.42, 0.15], P = K.map((k, j) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.28319, q = k * (0.88 + r() * 0.24); return [x + Math.cos(a) * rx * q, j ? v * (1 - k * k) * (0.85 + r() * 0.3) : -2.6, z + Math.sin(a) * rz * q]; })), vrch = [x, v, z];
  for (let j = 1; j < K.length; j++) for (let i = 0; i < n; i++) { const e = (i + 1) % n, f = () => farby[Math.floor(r() * farby.length)]; b.tri(P[j - 1][e], P[j - 1][i], P[j][i], f()); b.tri(P[j - 1][e], P[j][i], P[j][e], f()); }
  for (let i = 0; i < n; i++) b.tri(P[3][(i + 1) % n], P[3][i], vrch, farby[i % farby.length]);
}

/** pole sute v osiach skeletu, podľa leteckej snímky */
const POLE = [[17, -176], [74, -175], [75, -112], [82, -71], [80, -28], [79, 29], [68, 48], [44, 74], [17, 71], [-8, 36], [-26, 6], [-57, 8], [-69, -7], [-44, -27], [-21, -31], [-13, -75], [-16, -101], [5, -116], [6, -157]];
const POLE2 = [[3, -213], [33, -219], [62, -207], [59, -188], [-3, -174], [-8, -192]];

/** skelet haly: stĺpy v troch radoch, tri podlažia trámov, bez stien a strechy */
const skelet = {
  nazov: 'Magnezitka Ťahanovce, skelet', druh: 'zbúraná továreň', p: [212598055, 487487824], os: [0.9439, -0.3301], podlazia: 1, nm: 212.7, zem: 0, dominanta: 3500, stred: [0, 0],
  casti: [[-34, 34, -6.5, 6.5]], obrys: obdlznik(-34, 34, -6.5, 6.5), skryte: [[0, 0]],
  povrch: [{ pts: POLE, farba: '#b3a893', maska: '#000000' }, { pts: POLE2, farba: '#ada28d', maska: '#000000' }], uzemia: [],
  postav() {
    const q = novy(), { b } = q, r = nahoda(58), U = Array.from({ length: 12 }, (_, i) => -33 + i * 6), Y = [4.6, 9.2, 13.9];
    U.forEach((u, i) => { for (const v of [-6, 0, 6]) { const h = i < 3 && v ? 9.2 : 13.9; b.box(u, h / 2 - 1, v, 0.5, h + 2, 0.5, BET); } for (const y of Y) if (i > 2 || y < 10) b.box(u, y, 0, 0.4, 0.6, 12.4, BET2); });
    for (let i = 1; i < U.length; i++) for (const y of Y) for (const v of [-6, 0, 6]) if ((i > 3 || y < 10) && r() > 0.12) b.box(U[i] - 3, y, v, 6, 0.55, 0.35, BET);
    for (let i = 4; i < U.length; i++) if (i % 2) b.box(U[i] - 3, 4.95, 3, 5.8, 0.2, 5.8, BET2); // zvyšky stropov
    for (let i = 5; i < U.length; i += 2) b.box(U[i] - 3, 1.6, 6.1, 5.4, 3.4, 0.3, TE); // zvyšky muriva
    halda(b, 53, 24, 21, 26, 3.6, SUT, 11); halda(b, 30, -200, 22, 12, 2.2, SUT, 12); halda(b, 20, 34, 16, 12, 1.6, SUT, 13); halda(b, 40, -60, 12, 9, 1.3, SUT, 14); halda(b, 5, -125, 9, 12, 1.5, SUT, 15); halda(b, -48, 1, 9, 6, 1.7, SUT, 16); return q;
  },
};

/** úzky vysoký blok pri vlečke: zvyšok starej výroby */
const blok = {
  nazov: 'Magnezitka Ťahanovce, blok pri vlečke', druh: 'zbúraná továreň', p: [212604946, 487500920], os: [0.3719, 0.9283], podlazia: 5, nm: 212.8, zem: 0, dominanta: 5000, stred: [0, 0],
  casti: [[-17.5, 17.5, -4.8, 4.8]], obrys: obdlznik(-17.5, 17.5, -4.8, 4.8), skryte: [[0, 0]],
  postav() {
    const q = novy(), { b, svetla } = q; b.box(0, 9.9, 0, 35, 23.8, 9.6, BET).box(0, 21.9, 0, 35.3, 0.3, 9.9, BET2).box(-9, 23.2, 0, 8, 2.6, 6, BET2); for (const u of [-3, 4, 11]) b.geo(new THREE.CylinderGeometry(1.6, 1.6, 1.8, 14), 0x7a6f63, new THREE.Matrix4().setPosition(u, 22.8, 0));
    for (let i = 0; i < 6; i++) for (let y = 0; y < 4; y++) for (const v of [-1, 1]) if ((i + y * 2) % 7) b.box(-14.5 + i * 5.8, 4.2 + y * 5, v * 4.82, 3.2, 2.4, 0.08, TM); // vybité okná
    for (let i = 0; i <= 6; i++) for (const v of [-1, 1]) b.box(-17.3 + i * 5.77, 10, v * 4.86, 0.5, 23.6, 0.16, BET2); svetla.push([17.7, 4.5, 0, 0.4, 0.8]); return q;
  },
};

/** druhý komín: murovaný, 69 m */
const komin = {
  nazov: 'Magnezitka Ťahanovce, menší komín 69 m', druh: 'továrenský komín', p: [212607081, 487477407], os: [1, 0], podlazia: 1, nm: 212.8, zem: 0, dominanta: 7000,
  casti: [[-3, 3, -3, 3]], obrys: obdlznik(-3.2, 3.2, -3.2, 3.2), skryte: [[0, 0]],
  postav() {
    const q = novy(), { b } = q, R = (y) => 2.9 - 1.35 * y / 69, V = (y0, y1, r0, r1, c) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, 20, 1, false), c, new THREE.Matrix4().setPosition(0, (y0 + y1) / 2, 0));
    V(-3, 4, 3.3, 3.2, TE2); for (let i = 0; i < 6; i++) { const a = 4 + i * 10.6, c = i < 5 ? a + 10.6 : 68; V(a, c, R(a), R(c), i % 2 ? TE : 0xa3634a); V(c - 0.3, c, R(c) + 0.08, R(c) + 0.08, 0x4c4a47); } V(68, 69.2, 1.85, 1.95, TE2); V(69.2, 69.26, 1.3, 1.3, TM);
    for (let y = 2; y < 68; y += 1.5) b.box(0, y, -R(y) - 0.2, 0.5, 0.05, 0.3, TM); return q; // stúpadlá
  },
};

/** hromady zvozeného materiálu pri hornej hale na konci vlečky */
const hromady = {
  nazov: 'Magnezitka Ťahanovce, hromady pri hornej hale', druh: 'zberný dvor', p: [212616356, 487519836], os: [1, 0], podlazia: 1, nm: 220.8, zem: 0, stred: [0, 0],
  casti: [], obrys: obdlznik(-24, 24, -28, 34), povrch: [{ pts: [[-22, -24], [4, -28], [24, -10], [22, 20], [8, 32], [-8, 14], [-24, -2]], farba: '#99917f', maska: '#000000' }],
  postav() {
    const q = novy(), { b } = q, S = [0x6e4a35, 0x7f8588, 0x5b5f60, 0x8a5a3c, 0x9aa3a6]; halda(b, -5, -23, 9, 7, 3.6, [0xcfd0cb, 0xbabdb9, 0xd9d6cc], 21); halda(b, -17, 0, 6, 8, 3, S, 22); halda(b, 20, -6, 6, 9, 3.2, S, 23); halda(b, 13, 28, 7, 6, 2.6, S, 24);
    for (const [x, z, a, c] of [[2, 2, 0.6, 0x2f7d4b], [6, -9, 1.2, 0x2f7d4b], [-6, 10, 0.5, 0x3a5f8a]]) b.box(x, 1, z, 6, 2, 2.4, c, a).box(x, 2, z, 5.6, 0.12, 2, 0x5b4a3c, a); return q; // kontajnery na šrot
  },
};
export const MAGNEZITKA = [skelet, blok, komin, hromady];
