// Veľkopriestorový vozeň Bt ZSSK (rad 50 56 21-19, Vagónka Studénka 1969 až 1975): 24,5 m, 39 t, 88 miest v dvoch oddieloch, 120 km/h.
// Lavice 2 + 2 z červenej koženky s rúrkovými opierkami, pri každom z jedenástich okien štyri miesta oproti sebe na každej strane. Oddiely so šiestimi a piatimi oknami delí drevená priečka.
import { skrina, vnutro, svetla, okna, F, HW, IW, OK1, OC } from './spolocne.js';
import { CER, PASB, CI } from './bc.js';
import { nahoda } from './ludia.js';

const RO = 1.72, w = (i) => (i - 5) * RO, OK = okna(0, 10, 1.3, undefined, undefined, w).map((o) => [...o, 0.34]), ZP = w(5) + RO / 2, KOZ = 0x8c1a2a, KO2 = 0x6e1220, DR = 0xb8743a, STE = 0xe6cfae, KOV = 0x9aa1a3, ZAD = [[-0.42, 0.42], [-0.42, 0.42]];

/** dvojmiestna lavica: zaoblené operadlo s ušami, rúrkový rám, madlo hore; q = +1 pozerá na +z */
function lavica(b, x, z, q, S) {
  const s = Math.sign(x), u = x - s * 0.5, t = -q * 0.14; b.box(x, F + 0.42, z + q * 0.03, 0.98, 0.12, 0.48, KOZ).box(x, F + 0.8, z - q * 0.245, 0.98, 0.7, 0.1, KOZ, 0, t).box(x, F + 1.17, z - q * 0.297, 0.86, 0.1, 0.09, KOZ, 0, t).box(x, F + 0.74, z - q * 0.183, 0.7, 0.02, 0.012, KO2, 0, t); for (const k of [-0.46, 0.46]) b.box(x + k, F + 1.08, z - q * 0.215, 0.08, 0.2, 0.15, KO2, 0, t);
  b.rod([u, F + 0.62, z - q * 0.2], [u, F + 0.62, z + q * 0.12], 0.016, KOV, 7).rod([u, F + 0.62, z + q * 0.12], [u, F + 0.36, z + q * 0.2], 0.016, KOV, 7).rod([u, F + 0.36, z + q * 0.2], [u, F, z - q * 0.02], 0.016, KOV, 7).box(u, F + 0.655, z - q * 0.02, 0.055, 0.045, 0.3, CI).box(x + s * 0.49, F + 0.68, z - q * 0.02, 0.05, 0.045, 0.28, CI).box(x + s * 0.44, F + 0.18, z, 0.05, 0.34, 0.36, 0x6d7375);
  for (const k of [-0.12, 0.12]) b.rod([u + s * (0.2 + k), F + 1.2, z - q * 0.31], [u + s * (0.2 + k), F + 1.3, z - q * 0.32], 0.011, KOV, 6); b.rod([u + s * 0.08, F + 1.3, z - q * 0.32], [u + s * 0.32, F + 1.3, z - q * 0.32], 0.011, KOV, 6); for (const k of [0.24, -0.24]) S.push({ x: x + k, z, ry: q > 0 ? Math.PI : 0 });
}
/** doplnky podrobného vnútra pri jednom okne: doska stolíka s hliníkovou hranou, veko koša, regulátor kúrenia, čísla miest a pätky lavíc */
function doplnkyMiesta(b, D, s, z, i) {
  D.box(s * 1.238, F + 0.777, z, 0.165, 0.005, 0.4, 0xc9b28c).box(s * 1.148, F + 0.762, z, 0.006, 0.034, 0.424, 0xb4b8b6); for (const k of [-1, 1]) D.box(s * 1.24, F + 0.762, z + k * 0.212, 0.18, 0.034, 0.006, 0xb4b8b6);
  D.box(s * 1.285, F + 0.634, z, 0.094, 0.012, 0.25, 0x6f7678).box(s * 1.246, F + 0.56, z, 0.008, 0.09, 0.16, 0x2a2d2f).box(s * 1.24, F + 0.6, z, 0.008, 0.012, 0.1, 0xb4b8b6); // kôš
  D.box(s * (IW - 0.06), F + 0.3, z, 0.03, 0.09, 0.12, 0x8a8f90).rod([s * (IW - 0.075), F + 0.3, z], [s * (IW - 0.1), F + 0.3, z], 0.022, 0x1d1f21, 10).box(s * (IW - 0.077), F + 0.352, z, 0.004, 0.012, 0.09, 0xc4261d); // kúrenie
  const n = i * 8 + (s > 0 ? 5 : 1); for (const q of [-1, 1]) { b.stitok(s, IW, OK1 + 0.13, z - q * 0.5, 0.034, q < 0 ? `${n} ${n + 2}` : `${n + 1} ${n + 3}`); for (const k of [-0.4, 0.4]) D.box(s * 0.82 + k, F + 0.008, z - q * 0.56, 0.1, 0.014, 0.16, 0x7c8283); }
}
/** doplnky priečky: hliníkový rám priechodu, lišta v podlahe a zarámované obrázky krajiny */
function doplnkySteny(D, z, r) {
  D.box(0, F + 0.006, z, 0.86, 0.012, 0.09, 0xb4b8b6); for (const s of [-1, 1]) { D.box(s * 0.405, 2.3, z, 0.012, 2.1, 0.1, 0xb4b8b6);
    for (const k of [-1, 1]) { const x = s * 0.98, y = F + 1.7, zz = z + k * 0.034, P = [[0x9cc4dd, 0x4f7d3e, 0x6e8f58], [0xd9c7a2, 0x7a5a3c, 0x93a96b], [0xa8c9d6, 0x5f6e74, 0xe9edf0]][r() * 3 | 0];
      D.box(x, y, zz - k * 0.002, 0.37, 0.23, 0.006, 0x4a3524).box(x, y + 0.04, zz + k * 0.002, 0.31, 0.09, 0.004, P[0]).box(x, y - 0.045, zz + k * 0.002, 0.31, 0.08, 0.004, P[1]).box(x - 0.05, y - 0.005, zz + k * 0.0035, 0.16, 0.035, 0.004, P[2]).box(x + 0.09, y + 0.002, zz + k * 0.0035, 0.1, 0.05, 0.004, P[2]); } }
}
/** drevená priečka s dvernou medzerou, tabuľkou a hliníkovým stĺpikom */
function stena(b, z) { for (const s of [-1, 1]) { b.box(s * 0.89, 2.35, z, 0.92, 2.2, 0.05, DR).box(s * 0.43, 2.3, z, 0.05, 2.1, 0.08, KOV); for (const k of [-1, 1]) b.box(s * 0.98, F + 1.7, z + k * 0.028, 0.34, 0.2, 0.006, 0xe9e6da); } b.box(0, 3.4, z, 0.84, 0.12, 0.05, DR); }

export const bt = {
  id: 'B', nazov: 'Veľkopriestorový vozeň Bt 2. triedy', napis: ['', ''], obsad: 0.6, zad: ZAD, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 39000, bv: 44 },
  texty: [['SK-ZSSK  Bt  50 56 21-19 449-5', 0.085, 1.02, 1.2, '#23282b', HW + 0.006], ['120 km/h', 0.07, 1.02, -4.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.3, 2.76, e * 10.48, '#f1f1ec', HW + 0.006])],
  exterier: () => skrina({ L: OK, P: OK, pas: PASB, celo: CER, dvereF: CER, linka: false, znak(b, s) { b.box(s * (HW + 0.004), 1.5, 0.86, 0.01, 0.3, 0.56, 0x2c3a30); for (let i = 0; i < 5; i++) b.box(s * (HW + 0.011), 1.39 + i * 0.055, 0.86, 0.01, 0.016, 0.52, 0x8d9294); } }), svetla: () => svetla([0], -8.4, 8.6),
  interier() {
    const r = nahoda(2119), S = [], b = vnutro({ L: OK, P: OK, zad: ZAD, koberec: 0, podlaha: 0x565e54, zaves: 0, steny: STE, spodok: 0xdcc4a2, vetr: 1, lampy: [[0], -8.4, 8.6] }), D = b.det, BOD = [0x7a2a24, 0x2c4f70, 0x37553a, 0x33302e, 0x8a6a3a];
    b.povrch = 3; /* koženka */ for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { const z = w(i); doplnkyMiesta(b, D, s, z, i); for (const q of [-1, 1]) lavica(b, s * 0.82, z - q * 0.56, q, S); b.box(s * 1.24, F + 0.76, z, 0.18, 0.03, 0.42, CI).box(s * 1.29, F + 0.5, z, 0.08, 0.26, 0.24, KOV); if (r() < 0.25) b.rod([s * 1.24, F + 0.775, z + 0.08], [s * 1.24, F + 0.96, z + 0.08], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); }
    // police na batožinu zavesené na rúrkach zo stropu
    for (const s of [-1, 1]) for (const [a, c] of [[-9.2, ZP - 0.1], [ZP + 0.1, 9.2]]) { for (let k = 0; k < 5; k++) b.rod([s * (0.84 + k * 0.115), 3.04, a], [s * (0.84 + k * 0.115), 3.04, c], k ? 0.009 : 0.016, OC, 6); const n = Math.round((c - a) / RO); for (let k = 0; k <= n; k++) { const z = a + (c - a) * k / n; b.box(s * 1.07, 3.02, z, 0.5, 0.02, 0.03, KOV).rod([s * 0.84, 3.04, z], [s * 0.72, 3.42, z], 0.011, KOV, 6); } for (let z = a + 0.4; z < c - 0.3; z += 0.66) if (r() < 0.4) { const h = 0.17 + r() * 0.08; b.kufor(s * 1.09, 3.05 + h / 2, z, 0.36, h, 0.38 + r() * 0.14, BOD[r() * 5 | 0], (r() - 0.5) * 0.2); } }
    for (const z of [ZP, -9.335, 9.335]) { stena(b, z); doplnkySteny(D, z, r); } return { b, S };
  },
  os: [[-11.9, 0], [11.9, 0]], chodba: [[-0.2, 0.2, -10.8, 10.8]],
};
