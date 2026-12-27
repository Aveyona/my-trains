// Vysokostenné vozne Eas (dvoje dvere na každej strane, vyklápacie čelá) a kratší Eamos (jedny dvere, pevné čelá). Rozmery sú odmerané z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { hromada, V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, BI = 0xe9ebe8, CV = 0xc02a20;
/* cel = čelník, top = horná hrana, pod = podlaha, st = stĺpiky a dv = stredy dverí na pravej strane; dg = ľavá strana je otočená o 180° */
const EASS = { col: 0x8a3a2f, tm: 0x64271f, cel: 6.4, top: 3.275, pod: 1.25, st: [-5.26, -4.15, -2.2, -1.1, 0, 1.09, 2.17, 4.15, 5.24], dv: [-3.175, 3.175], klapka: 1, koleso: 1.75, seed: 14 };
const EAMOS = { col: 0x74392f, tm: 0x542720, cel: 5.65, top: 3.334, pod: 1.235, st: [-3.88, -1.84, -0.6, 0.61, 1.85, 3.12, 4.37], dv: [-2.86], dg: 1, koleso: -1.44, seed: 12 };

function vysoky(T) {
  const b = new Builder(), { col, tm, cel, top, pod } = T, y0 = 1.04, vn = 0x6e6a66, l = 2 * cel, obe = (A, c, ci) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); };
  for (const s of [-1, 1]) { const X = s * 1.4, k = T.dg ? s : 1;
    b.box(X, (y0 + top) / 2, 0, 0.03, top - y0 - 0.02, l - 0.04, col); { const x = s * 1.381, A = [[x, pod, -cel + 0.05], [x, pod, cel - 0.05], [x, top - 0.05, cel - 0.05], [x, top - 0.05, -cel + 0.05]]; if (s > 0) A.reverse(); obe(A, vn, vn); }
    b.box(s * 1.46, top - 0.06, 0, 0.13, 0.12, l + 0.24, col).box(s * 1.43, y0 + 0.02, 0, 0.09, 0.04, l, tm).box(s * 1.422, pod + 0.02, 0, 0.02, 0.05, l, tm); // lem, spodná príruba a hrana podlahy
    for (const z of T.st) b.box(s * 1.45, (y0 + top - 0.12) / 2, k * z, 0.085, top - 0.12 - y0, 0.08, col).box(s * 1.455, 1.33, k * z, 0.11, 0.5, 0.05, tm); for (const e of [-1, 1]) { const z = e * (cel - 0.05); b.box(s * 1.44, (y0 + top - 0.12) / 2, z, 0.1, top - 0.12 - y0, 0.1, col); b.rod([s * 1.46, 2.78, z], [s * 1.46, 3.14, z - e * 0.24], 0.035, col, 5); }
    for (const z0 of T.dv) { const z = k * z0, h0 = pod + 0.08, h1 = h0 + 1.78, m = (h0 + h1) / 2; for (const e of [-1, 1]) { const zc = z + e * 0.455; // krídla s rámom a závesmi
        b.box(s * 1.425, m, zc, 0.03, h1 - h0, 0.87, col); for (const q of [-1, 1]) b.box(s * 1.445, m, zc + q * 0.395, 0.03, h1 - h0, 0.075, col).box(s * 1.445, m + q * (h1 - h0 - 0.08) / 2, zc, 0.03, 0.08, 0.87, col); for (const y of [h0 + 0.22, h1 - 0.22]) b.rod([s * 1.475, y - 0.07, z + e * 0.88], [s * 1.475, y + 0.07, z + e * 0.88], 0.028, tm, 7); b.box(s * 1.485, m + 0.05, z + e * 0.075, 0.03, 0.36, 0.05, tm); }
      b.box(s * 1.418, m, z, 0.02, h1 - h0, 0.03, DK).rod([s * 1.48, h0 - 0.12, z], [s * 1.48, h1 + 0.1, z], 0.02, tm, 7).rod([s * 1.49, h0 + 0.02, z], [s * 1.5, h0 + 0.1, z - 0.42], 0.022, tm, 6).box(s * 1.47, h0 - 0.1, z, 0.07, 0.1, 0.1, tm).box(s * 1.47, h1 + 0.09, z, 0.07, 0.1, 0.1, tm); }
    { const z = k * T.koleso, x = s * 1.5, R = 0.22, P = (i) => [x, 0.98 + Math.sin(i / 16 * 6.2832) * R, z + Math.cos(i / 16 * 6.2832) * R]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.016, CV, 6); for (const i of [4, 9, 15]) b.rod([x, 0.98, z], P(i), 0.013, CV, 5); b.rod([s * 1.3, 0.98, z], [x, 0.98, z], 0.025, DK, 7); } // ručná brzda
    b.box(s * 1.424, 1.72, k * -(cel - 1.65), 0.02, 0.3, 0.32, tm).box(s * 1.436, 1.72, k * -(cel - 1.65), 0.008, 0.24, 0.26, 0x3c1a1a); // rámik na listy
    for (const e of [-1, 1]) b.box(s * 1.47, 1.0, e * (cel - 0.95), 0.07, 0.16, 0.12, T.dg ? 0xe2b51c : tm).rod([s * 1.48, 0.92, e * (cel - 0.95) - 0.08], [s * 1.48, 0.92, e * (cel - 0.95) + 0.08], 0.03, T.dg ? 0xe2b51c : tm, 7); // háky na posun
  }
  b.box(0, pod - 0.02, 0, 2.77, 0.04, l - 0.06, 0x7d4a3c); for (let z = -cel + 0.6; z < cel; z += 1.2) b.box(0, pod + 0.003, z, 2.7, 0.006, 0.02, 0x5e372d);
  // rám, vzduchojem, brzdový valec a rozvádzač
  b.box(0, 1.0, 0, 0.46, 0.34, l, tm); for (const s of [-1, 1]) b.box(s * 1.28, 0.98, 0, 0.12, 0.14, l * 0.5, tm); for (let z = -cel + 1.2; z < cel - 1; z += 1.2) b.box(0, 1.1, z, 2.7, 0.18, 0.1, tm);
  b.rod([-0.62, 0.74, -0.6], [-0.62, 0.74, 0.5], 0.19, PO, 18).rod([0.55, 0.76, 0.3], [0.55, 0.76, 0.85], 0.13, OC, 14).box(0.5, 0.76, -0.5, 0.34, 0.3, 0.4, PO).rod([0.2, 0.7, -cel + 1.9], [0.2, 0.7, cel - 1.9], 0.022, DK, 6);
  for (const e of [-1, 1]) { const z = e * cel, Q = (x, y, dz, w, h, d, c) => b.box(x, y, z + e * dz, w, h, d, c); Q(0, 1.09, 0, 2.86, 0.32, 0.1, col);
    Q(0, (pod + top) / 2, -0.04, 2.8, top - pod, 0.04, col); Q(0, (pod + top) / 2 - 0.02, -0.064, 2.74, top - pod - 0.1, 0.012, vn); Q(0, top - 0.06, 0.04, 3.04, 0.12, 0.16, col);
    if (T.klapka) { const h0 = 1.31, h1 = 3.0; for (const x of [-1.27, -0.43, 0.43, 1.27]) Q(x, (h0 + h1) / 2, 0.025, 0.08, h1 - h0, 0.09, col); for (const y of [h0 + 0.04, 2.1, h1 - 0.04]) Q(0, y, 0.02, 2.6, 0.075, 0.08, col); for (const s of [-1, 1]) { b.rod([s * 1.3, 3.05, z + e * 0.06], [s * 1.12, 3.05, z + e * 0.06], 0.04, tm, 8); Q(s * 1.36, 2.98, 0.05, 0.07, 0.22, 0.12, tm); Q(s * 1.36, 1.5, 0.06, 0.07, 0.34, 0.1, tm); b.rod([s * 1.36, 1.36, z + e * 0.1], [s * 1.2, 1.28, z + e * 0.12], 0.03, tm, 7); Q(s * 0.86, 2.72, 0.0, 0.42, 0.04, 0.03, tm); } Q(0, 2.85, 0, 0.42, 0.04, 0.03, tm); Q(1.0, 1.72, 0.0, 0.16, 0.06, 0.03, CV); }
    else { for (const x of [-0.72, 0, 0.72]) Q(x, (pod + top) / 2, 0.02, 0.08, top - pod - 0.12, 0.09, col); Q(0, 1.95, 0.02, 2.7, 0.08, 0.08, col); for (const s of [-1, 1]) for (const [p, q] of [[[1.62, 0], [1.62, 0.18]], [[1.62, 0.18], [2.24, 0.18]], [[2.24, 0.18], [2.24, 0]]]) b.rod([s * 1.18, p[0], z + e * p[1]], [s * 1.18, q[0], z + e * q[1]], 0.018, BI, 6); }
    const n = cel + 0.62; for (const s of [-1, 1]) { b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * (n - 0.09)], 0.1, col, 14).box(s * 0.875, 1.06, e * (n - 0.03), 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.07, 0.34, 0.32, 0.06, tm); }
    b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * (n + 0.04)], 0.045, DK, 8).rod([0, 1.02, e * n], [0, 0.6, e * (n - 0.03)], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * (n - 0.17)], 0.026, DK, 6);
    { const x = -e * 1.24, q = z - e * 0.2; b.box(x, 0.5, q, 0.34, 0.03, 0.34, DK); for (const k of [-0.15, 0.15]) b.rod([x, 0.5, q + k], [x, 0.98, q + k], 0.018, DK, 5); } }
  hromada(b.nk = new Builder(), 2.72, l - 0.2, top - 0.42, 0.5, 0x1c1c1e, nahoda(T.seed)); b.nh = top - 0.42 - pod - 0.1; return b;
}
/** nápisy vľavo pri čele; pri Eamos sú na ľavej strane pri druhom konci */
const NAP = (T, cislo, rad, udaje) => { const a = -(T.cel - 0.62), x = 1.42; return [['31 56', 0.14, 2.1, a], [cislo, 0.14, 1.9, a], [rad, 0.14, 1.7, a], [udaje[0], 0.085, 2.62, T.klapka ? a + 1.1 : a], [udaje[1], 0.085, 2.48, T.klapka ? a + 1.1 : a], ['31 56 ' + cislo, 0.06, 1.13, a]].map(([t, h, y, z]) => [t, h, y, z, '#f2f4f4', x]); };
export const VYSOKE = {
  EAS: { ...V('EAS', 'Vysokostenný vozeň s uhlím', 'Eas', 14.04, 4.5, 79700, () => vysoky(EASS)), podv: () => y25(), texty: NAP(EASS, '5947 605-7', 'Eas', ['14,04 m   72 m³', '22,7 t']) },
  EAM: { ...V('EAM', 'Krátky vysokostenný vozeň', 'Eamos', 12.54, 3.75, 75800, () => vysoky(EAMOS)), podv: () => y25(), texty: NAP(EAMOS, '5941 057-7', 'Eamos', ['12,54 m   64,5 m³', '20,8 t']) },
};
