// Obilné silo a výrobňa krmív pri Spišských Vlachoch: 47 m vysoké betónové silo s bunkami a strojovňou, prestrešená výsypka nad vlečkou, výrobná hala s vežou, dve elevátorové veže a dopravníkové mosty ponad koľaje.
// Pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0), rozmiestnenie a farby striech z leteckej snímky z roku 2019 (© GKÚ Bratislava, NLC, CC BY 4.0).
// Odhad: farby a okná stien, počet buniek sila, tvar dopravníkov a stĺpov. V hre nie je meno ani logo firmy. Haly východne od dvora kreslí mapa.
// Osi: x pozdĺž vlečky na juh, z na západ, koľaje idú pri z = 14,7 a z = 23,6; y = 0 je dvor.
import * as THREE from 'three';
import { blok } from '../stanice/bloky.js';

const kv = (S, x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const BET = 0xc2beb2, BET2 = 0xb2aea2, PL = 0x8f9a9e, OC = 0x747d81, HRD = 0x8f5a48;
/** krytý dopravníkový most na stĺpoch: [x, y, z] spodok začiatku a konca, podpery = podiely dĺžky */
function pas(S, a, e, podpery, w = 2.2, h = 2.3, c = PL) {
  const d = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], l = Math.hypot(d[0], d[2]), n = [-d[2] / l * w / 2, d[0] / l * w / 2], b = S.b, P = (q, s, y) => [q[0] + n[0] * s, q[1] + y, q[2] + n[1] * s];
  for (const s of [-1, 1]) { const q = [P(a, s, 0), P(e, s, 0), P(e, s, h), P(a, s, h)]; b.quad(...q, c); b.quad(...q.reverse(), c); }
  for (const [y, k] of [[0, OC], [h, 0x9aa3a6]]) { const q = [P(a, -1, y), P(e, -1, y), P(e, 1, y), P(a, 1, y)]; b.quad(...q, k); b.quad(...q.reverse(), k); }
  for (const t of podpery) { const m = [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t]; for (const s of [-1, 1]) b.rod([m[0] + n[0] * s * 1.3, -0.5, m[2] + n[1] * s * 1.3], P(m, s, 0), 0.16, OC, 6); b.rod(P([m[0], m[1] * 0.5, m[2]], -1.15, 0), P([m[0], m[1] * 0.5, m[2]], 1.15, 0), 0.08, OC, 5); }
}
/** elevátorová veža z oceľovej konštrukcie: stĺpy, zavetrenie, šachta a strojovňa hore */
function veza(S, x0, x1, z0, z1, h) {
  const b = S.b; for (const x of [x0, x1]) for (const z of [z0, z1]) b.rod([x, -0.5, z], [x, h - 3, z], 0.17, OC, 6);
  for (let y = 0, s = 0; y < h - 5; y += 3.2, s = 1 - s) { const t = Math.min(h - 3, y + 3.2); for (const z of [z0, z1]) { b.rod([s ? x0 : x1, y, z], [s ? x1 : x0, t, z], 0.07, OC, 4); b.rod([x0, t, z], [x1, t, z], 0.08, OC, 4); } for (const x of [x0, x1]) { b.rod([x, y, s ? z0 : z1], [x, t, s ? z1 : z0], 0.07, OC, 4); b.rod([x, t, z0], [x, t, z1], 0.08, OC, 4); } }
  const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2; kv(S, mx - 0.7, mx + 0.7, -0.3, h - 2, mz - 1.4, mz + 1.4, 0xa9b0b2); kv(S, x0 - 0.3, x1 + 0.3, h - 3, h, z0 - 0.3, z1 + 0.3, PL); kv(S, x0 - 0.5, x1 + 0.5, h, h + 0.2, z0 - 0.5, z1 + 0.5, OC);
}

export const vlachySilo = blok({
  nazov: 'Obilné silo Spišské Vlachy', druh: 'silo', holy: 1, p: [207996436, 489358000], os: [-0.11657, 0.99318], podlazia: 2, nm: 381, F: 0.15, dominanta: 5000, st: { OM: 0xd2cdbf, SOK: 0x9a958a, LEM: 0x7d8284, RAM: 0xd9d8d0, KR: 0x8b9092 },
  obrys: [[-97, -31], [89, -31], [89, 38], [-97, 38]], uzemia: [[[-99, -31.5], [90, -31.5], [90, 40], [-99, 40]]],
  povrch: [{ pts: [[-104, -31], [82, -31], [82, 12.6], [-104, 12.6]], farba: '#9d998d', maska: '#000000' }],
  D: [
    [2, 60, -29, -12, 7.8, 's', { r: 0.9, kr: 0xa1624c, w: 4.2, dv: 4, bez: 'N' }], [-4, 2, -31, 8, 6.6, 'p', { w: 3.6, dv: 3, bez: 'S' }], // prístavba pri sile s hrdzavou strechou a spojovacia chodba
    [58, 79.5, -11.5, 12, 9, 'p', { n: 2, w: 3.8, dv: 0 }], [79.5, 88.5, -12, 2, 5.8, 'p', { w: 3.6, dv: 3 }], // sušiareň na južnom konci
    [-96, -21.5, -12, 12, 6, 's', { r: 1.6, kr: 0x7f8588, w: 5, dv: 5, ow: [2.4, 1.2] }], // výrobná hala
    [-66, -54, -9, 6.5, 24.8, 'p', { n: 5, w: 4, dv: 0 }], [-62, -54, -30, -9, 20.6, 'p', { n: 4, w: 4.4, dv: 0 }], // miešacia veža
    [-68, -16, 28.4, 37.5, 5, 's', { r: 1, kr: HRD, w: 6, dv: 3 }], [4, 62, 28.4, 37.5, 5, 's', { r: 1, kr: 0x8b9aa2, w: 6, dv: 3 }], // sklady za koľajou
  ],
  casti: [[-4, 60, -29, 9], [58, 79.5, -11.5, 12], [79.5, 88.5, -12, 2], [-96, -21.5, -12, 12], [-62, -54, -30, -12], [-68, -16, 28.4, 37.5], [4, 62, 28.4, 37.5]],
  stropy: [[-4, 30, 12, 18, 6.75]],
  e: (S, { F }) => {
    const b = S.b, H = 47;
    // silo: rady zvislých betónových buniek, na oboch pozdĺžnych stranách a na čelách sú vidno ako poloblúky
    kv(S, 3, 57, -1, H - 0.4, -11, 7, BET2); const R = 3.35, val = (x, z) => b.geo(new THREE.CylinderGeometry(R, R, H - 6.5, 14, 1, true), BET, new THREE.Matrix4().setPosition(x, 6.5 + (H - 6.5) / 2, z));
    for (let i = 0; i < 8; i++) for (const z of [-9, 5]) val(6.4 + i * 6.75, z); for (const x of [6.4, 53.65]) val(x, -2); if (b.valce) b.valce.length = 0; /* bunky nie sú komíny, červené svetlá na ne nepatria */
    kv(S, 2.6, 57.4, -1, 6.6, -12, 8.4, 0xb9b4a6); kv(S, 2.6, 57.4, H - 0.6, H + 0.1, -12.6, 8.6, 0xa39e8e); kv(S, 2.8, 57.2, H + 0.1, H + 0.9, -12.4, -12.2, OC); kv(S, 2.8, 57.2, H + 0.1, H + 0.9, 8.2, 8.4, OC);
    kv(S, 2.6, 14.5, 6, H + 6, -11.6, 6.6, 0xcac6ba); kv(S, 2.3, 14.8, H + 6, H + 6.35, -11.9, 6.9, OC); kv(S, 14.5, 55, H, H + 2.6, -4.2, 0.4, PL); // schodisko so strojovňou a kryt pásu nad bunkami
    for (let y = 9; y < H + 4; y += 3.6) { S.okno('Z', 2.6, -6, y, 1.6, 1.4, { par: 0 }); S.okno('Z', 2.6, 1.5, y, 1.6, 1.4, { par: 0 }); } for (let i = 0; i < 4; i++) S.okno('N', -11.6, 4.4 + i * 2.8, H + 3.4, 1.8, 1.4, { par: 0 });
    // prestrešená výsypka nad vlečkou
    kv(S, -4, 30, 6.75, 7.1, 8, 18, 0x8d9497); for (let x = -3.6; x <= 30; x += 6.7) for (const z of [18]) b.rod([x, -0.5, z], [x, 6.75, z], 0.15, OC, 6); for (let x = 1; x < 30; x += 9) S.svetlo(x, 6.7, 12.4, 1);
    // dopravníkové mosty: medzi halou a silom, popri sušiarni, z elevátorov ponad obe koľaje
    pas(S, [-22, 7.4, 5], [3, 9.6, 5], [0.35, 0.7], 2.6, 2.5); pas(S, [57, 12, 5], [80, 13, 5], [0.95], 2.4, 2.4);
    pas(S, [-84.5, 9, 30], [-72, 8, 8], [0.07], 1.9, 2.1); pas(S, [-72, 9.6, 28], [-62, 9, 6], [0.07], 1.9, 2.1);
    veza(S, -87.5, -82.8, 29.5, 34.5, 17.5); veza(S, -77, -71.6, 28.6, 34.6, 25);
    for (const [x, z] of [[-90.5, 33], [-79.8, 34]]) { b.geo(new THREE.CylinderGeometry(1.5, 1.5, 7, 14), 0xb4babb, new THREE.Matrix4().setPosition(x, 5.5, z)); b.geo(new THREE.CylinderGeometry(1.5, 0.3, 2, 14), 0xa2a9ab, new THREE.Matrix4().setPosition(x, 1, z)); for (const s of [-1.2, 1.2]) for (const t of [-1.2, 1.2]) b.rod([x + s, -0.4, z + t], [x + s, 3, z + t], 0.08, OC, 4); }
  },
});
