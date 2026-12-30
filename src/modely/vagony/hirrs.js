// Hirrs ZSSK Cargo: dve dvojnápravové polovice nakrátko spriahnuté do jednej jednotky, 2 × 14,02 m, rázvor 2 × 8 m, na každej strane štyri posuvné steny.
// Rozmery sú z katalógu dopravcu. Vozeň sa v strede láme: b.deli = kde v sieti končí zadná polovica (+z) a začína predná.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { ram, palety, V } from './nakladne.js';
import { naprava } from './spolocne.js';

const DK = 0x24282a, OC = 0x8d9394, MO = 0x2d5f9f, MO2 = 0x8fabc6, ST = 0x9fb0bf, KR = 0xd3c9a6, KR2 = 0xb7ae90, ZT = 0xd9b21f, S = 7.01, W = 6.36, Y0 = 1.16;
/** obrys skrine od spodku steny po strešný nosník */
const O = [[1.45, Y0], [1.45, 3.24], [1.26, 3.7], [1.0, 3.95], [0.44, 4.17]];
const pridaj = (b, q, dz) => { for (let i = 0; i < q.p.length; i += 3) { b.p.push(q.p[i], q.p[i + 1], q.p[i + 2] + dz); b.n.push(q.n[i], q.n[i + 1], q.n[i + 2]); b.c.push(q.c[i], q.c[i + 1], q.c[i + 2]); } };

/** jedna polovica okolo počiatku, bez posuvných stien */
function polovica() {
  const L = 14.02, b = ram(L, DK), l = L - 1.0; b.box(0, Y0 + 0.024, 0, 2.8, 0.06, l - 0.012, 0x6b5136);
  for (const e of [-1, 1]) for (const s of [-1, 1]) { const q = e * 4; b.box(s * 1.0, 0.5, q, 0.2, 0.26, 0.3, 0x2d3234).rod([s * 1.1, 0.5, q], [s * 1.14, 0.5, q], 0.1, 0x8a8f91, 12); for (const k of [-1, 1]) b.box(s * 1.0, 0.74, q + k * 0.24, 0.05, 0.62, 0.12, DK).box(s * 1.02, 0.98, q + k * 0.62, 0.1, 0.1, 0.1, DK); for (let i = 0; i < 5; i++) b.box(s * 1.02, 0.7 + i * 0.026, q, 0.1, 0.022, 0.62 + i * 0.16, i % 2 ? 0x55595b : 0x3b4043); }
  b.box(0, 4.24, 0, 0.92, 0.12, l + 0.008, ST).box(0, 4.12, 0, 0.7, 0.12, l - 0.012, 0x6f7d88); // strešný nosník, ktorý drží steny
  for (const e of [-1, 1]) { const z = e * (l / 2 - 0.04), T = [...O.map(([x, y]) => [x + 0.02, y + 0.02]), ...O.slice().reverse().map(([x, y]) => [-x - 0.02, y + 0.02])];
    for (let j = 0; j < T.length; j++) { const p = T[j], q = T[(j + 1) % T.length]; for (const w of [1, -1]) { const A = [[0, 2.6, z + w * e * 0.04], [p[0], p[1], z + w * e * 0.04], [q[0], q[1], z + w * e * 0.04]]; b.tri(...(e * w > 0 ? A : [A[0], A[2], A[1]]), w > 0 ? KR : 0x9aa0a0); } b.rod([p[0], p[1], z], [q[0], q[1], z], 0.05, KR2, 6); }
    for (const y of [1.75, 2.45, 3.15]) b.box(0, y, z + e * 0.055, 2.84, 0.07, 0.04, KR2); for (const s of [-1, 1]) { const A = [s * 0.62, 1.2, z + e * 0.1], B = [s * 0.36, 4.16, z + e * 0.1]; b.geo(new THREE.BoxGeometry(0.15, Math.hypot(B[0] - A[0], B[1] - A[1]) + 0.06, 0.1), ST, new THREE.Matrix4().makeRotationZ(Math.atan2(A[0] - B[0], B[1] - A[1])).setPosition((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, A[2])); }
    b.box(e * 1.18, 1.62, z + e * 0.1, 0.03, 0.9, 0.03, ZT); for (const s of [-1, 1]) b.rod([s * 1.33, 1.2, z + e * 0.1], [s * 1.33, 1.95, z + e * 0.1], 0.016, OC, 6); }
  for (const s of [-1, 1]) { b.box(s * 1.47, Y0 - 0.03, 0, 0.1, 0.08, l, 0x55626d).box(s * 1.4, 2.2, 0, 0.06, 2.06, 0.1, 0xb07a45); for (const z of [-5.2, -1.7, 1.7, 5.2]) b.box(s * 1.46, 1.02, z, 0.08, 0.12, 0.34, DK); } // koľajnica stien, stredný stĺpik, západky
  b.rod([0, 0.72, -1.6], [0, 0.72, -0.6], 0.19, 0x33383a, 16).box(-0.7, 0.72, 1.4, 0.5, 0.3, 0.7, 0x33383a); { const T = []; for (let i = 0; i <= 18; i++) T.push([1.36, 0.82 + Math.sin(i / 18 * 6.2832) * 0.19, 2.6 + Math.cos(i / 18 * 6.2832) * 0.19]); for (let i = 1; i <= 18; i++) b.rod(T[i - 1], T[i], 0.015, 0xb3282a, 6); b.rod(T[0], T[9], 0.011, 0xb3282a, 6).rod(T[4], T[13], 0.011, 0xb3282a, 6); }
  return b;
}
function hirrs() {
  const b = new Builder(), h = polovica(); pridaj(b, h, S); b.deli = b.p.length / 3; pridaj(b, h, -S);
  const Z = [], R = 10, r = (e) => { for (let i = 0; i < R; i++) Z.push(e * S + (R - 1) / 2 * 1.25 - i * 1.25); }; r(1); r(-1); palety(b, Z, Y0 + 0.05); b.nk.deli = b.nk.casti[R * 2 - 1];
  b.kryty = { od: b.p.length / 3, typ: 'steny', krok: W, P: [] };
  for (const s of [-1, 1]) for (const e of [1, -1]) for (const k of [1, -1]) { const n0 = b.p.length / 3, z = e * S + k * (W / 2 + 0.03), o = k > 0 ? 0.035 : 0, w = W - 0.02, P = O.map(([x, y]) => [s * (x + o), y + o * 0.5]); // každá stena je plech prehnutý cez hranu strechy
    for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], c = i === 1 ? MO : [MO2, 0x9db5cb, 0xaabed0][i - 2], ry = (a, c0, y0, y1, f) => { const A = [[a, y0, z + w / 2], [a, y0, z - w / 2], [c0, y1, z - w / 2], [c0, y1, z + w / 2]]; b.quad(...(f ? A : A.reverse()), f === (s > 0) ? c : 0xa9b2b6); }; ry(p[0], q[0], p[1], q[1], true); ry(p[0], q[0], p[1], q[1], false); }
    const x = s * (1.455 + o); for (const y of [Y0 + 0.05, 3.2]) b.box(x, y, z, 0.035, 0.08, w, ST); for (const q of [-1, 1]) b.box(x, 2.2, z + q * (w / 2 - 0.04), 0.035, 2.0, 0.07, ST); for (let i = 1; i < 5; i++) b.box(x - s * 0.004, 2.2, z - w / 2 + w * i / 5, 0.012, 1.98, 0.03, 0x2a5890);
    b.box(x, Y0 + 0.14, z, 0.05, 0.06, 1.1, DK); for (const q of [-0.5, 0.5]) b.rod([x + s * 0.02, Y0 + 0.1, z + q], [x + s * 0.02, Y0 + 0.62, z + q], 0.016, ZT, 6); b.rod([x - s * 0.012, 1.62, z + 1.2], [x + s * 0.008, 1.62, z + 1.2], 0.2, 0xc4261d, 24).rod([x - s * 0.012, 1.62, z + 1.2], [x + s * 0.011, 1.62, z + 1.2], 0.17, 0xe9e6df, 24).box(x + s * 0.011, 1.62, z + 1.2, 0.006, 0.09, 0.2, DK).rod([x + s * 0.014, 1.5, z + 1.08], [x + s * 0.014, 1.74, z + 1.32], 0.012, 0xc4261d, 6); if (e === k) b.box(x, 2.1, z + k * 2.35, 0.016, 1.5, 1.24, 0x6f9fd0);
    b.kryty.P.push({ n: b.p.length / 3 - n0, s, z, sm: -k }); }
  return b;
}
const N = [['21 RIV', 0.16, 2.66], ['56 SK-CARGO', 0.16, 2.44], ['2920 067-0', 0.16, 2.22], ['Hirrs', 0.16, 2.0], ['2x 12,76 m   30,75 t', 0.085, 1.74], ['2x 98 m³', 0.085, 1.6]];
export const HIR = { ...V('HIR', 'Dvojitý vozeň s posuvnými stenami', 'Hirrs', 28.04, S, 79750, hirrs), texty: [-1, 1].flatMap((e) => N.map(([t, H, y]) => [t, H, y, e * (S + 5.57), '#f2f4f4', 1.505])),
  podv: () => { const B = new THREE.Group(), w = []; for (const z of [-4, 4]) { const q = naprava(); q.position.z = z; w.push(...q.userData.wheels); B.add(q); } B.userData.wheels = w; return B; } };
