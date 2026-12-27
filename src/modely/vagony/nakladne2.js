// Ďalšie nákladné vozne: šrot, repa, dvojnápravový krytý, posuvné steny, otvárateľná strecha, plachta, zvitky, cement, veľká cisterna, obilie. Vlastné modely, rozmery podľa skutočných vozňov.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { nahoda } from './ludia.js';
import { ram, kryty, skrina2, palety, V } from './nakladne.js';

const DK = 0x24282a, SV = 0xb9bdbb, OC = 0x8d9394, ZT = 0xd9b21f, HN = 0x6e3b29;
/** vedenie dvojkolesia s listovou pružnicou pre dvojnápravové vozne */
export function os2(b, z) { for (const e of [-1, 1]) for (const s of [-1, 1]) { const q = e * z; b.box(s * 1.0, 0.5, q, 0.2, 0.26, 0.3, 0x2d3234).rod([s * 1.1, 0.5, q], [s * 1.14, 0.5, q], 0.1, 0x8a8f91, 12); for (const k of [-1, 1]) b.box(s * 1.0, 0.74, q + k * 0.24, 0.05, 0.62, 0.12, DK).box(s * 1.02, 0.98, q + k * 0.62, 0.1, 0.1, 0.1, DK); for (let i = 0; i < 5; i++) b.box(s * 1.02, 0.7 + i * 0.026, q, 0.1, 0.022, 0.62 + i * 0.16, i % 2 ? 0x55595b : 0x3b4043); } }
/** oblúková strecha s čelami: y1 = hrana steny, h = prevýšenie, w = polovica šírky */
function obluk(b, l, w, y1, h, col, celo, n = 10, z0 = 0) { const A = (k) => { const a = k / n * Math.PI; return [Math.cos(a) * w, y1 + Math.sin(a) * h]; }; for (let i = 0; i < n; i++) { const p = A(i), q = A(i + 1), z = [z0 + l / 2, z0 - l / 2]; b.quad([p[0], p[1], z[0]], [p[0], p[1], z[1]], [q[0], q[1], z[1]], [q[0], q[1], z[0]], col); if (celo !== undefined) for (const e of [-1, 1]) { const T = [[0, y1, z0 + e * l / 2], [...p, z0 + e * l / 2], [...q, z0 + e * l / 2]]; b.tri(...(e > 0 ? T : [T[0], T[2], T[1]]), celo); } } }
/** rebro cez oblúkovú strechu */
const rebro = (b, w, y1, h, z, r, col, n = 10) => { let p = null; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI, q = [Math.cos(a) * w, y1 + Math.sin(a) * h, z]; if (p) b.rod(p, q, r, col, 6); p = q; } };
const rebrik = (b, x, z, y0, y1, col = OC, d = 0.36) => { for (const k of [-d / 2, d / 2]) b.rod([x, y0, z + k], [x, y1, z + k], 0.016, col, 6); for (let y = y0 + 0.15; y < y1; y += 0.3) b.rod([x, y, z - d / 2], [x, y, z + d / 2], 0.012, col, 6); };

/** vozeň s posuvnými stenami: n dielov na každej strane, dve = dvojnápravový */
/** Taes: krytý vozeň s otvárateľnou strechou z oblúkových dielov, kľuka na čele, zásuvné dvere */
function taes() {
  const L = 16.52, col = 0x7a4030, b = ram(L, col), l = L - 1.3, y0 = 1.18, y1 = 3.3; skrina2(b, l, y0, y1, 1.38, col, 1.9, 3.24); { const Z = []; for (let z = l / 2 - 0.75; z > 0.6; z -= 1.25) Z.push(z, -z); palety(b, Z, y0 + 0.04); } obluk(b, l, 1.42, y1, 0.8, 0xa3a8a7, col, 12); for (let i = 0; i <= 14; i++) rebro(b, 1.43, y1, 0.81, -l / 2 + l * i / 14, 0.03, 0x868c8c, 12);
  for (const s of [-1, 1]) { for (let i = 0; i <= 11; i++) { const z = -l / 2 + l * i / 11; if (Math.abs(z) > 2.0) b.box(s * 1.41, (y0 + y1) / 2, z, 0.07, y1 - y0, 0.1, col); } for (const y of [1.75, 2.45]) for (const k of [-1, 1]) b.box(s * 1.395, y, k * (l / 4 + 1), 0.03, 0.06, l / 2 - 2.1, col); b.box(s * 1.47, y1 - 0.02, 0, 0.07, 0.07, 7.8, DK).box(s * 1.47, 1.2, 0, 0.07, 0.06, 7.8, DK).rod([s * 1.5, 1.8, 0], [s * 1.5, 2.7, 0], 0.024, DK, 8); b.rod([s * 1.46, y1 + 0.05, -l / 2], [s * 1.46, y1 + 0.05, l / 2], 0.03, DK, 8); }
  for (const e of [-1, 1]) { for (const x of [-1.0, -0.35, 0.35, 1.0]) b.box(x, (y0 + y1) / 2, e * (l / 2 + 0.04), 0.09, y1 - y0, 0.07, col); const T = []; for (let i = 0; i <= 20; i++) T.push([e * 0.75 + Math.cos(i / 20 * 6.2832) * 0.24, 1.95 + Math.sin(i / 20 * 6.2832) * 0.24, e * (l / 2 + 0.2)]); for (let i = 1; i <= 20; i++) b.rod(T[i - 1], T[i], 0.016, ZT, 6); for (let i = 0; i < 4; i++) b.rod([e * 0.75, 1.95, e * (l / 2 + 0.2)], T[i * 5], 0.012, ZT, 6); b.rod([e * 0.75, 1.95, e * l / 2], [e * 0.75, 1.95, e * (l / 2 + 0.2)], 0.025, DK, 8).rod([e * 0.75, 1.95, e * (l / 2 + 0.1)], [e * 1.2, 3.35, e * (l / 2 + 0.1)], 0.02, DK, 7); rebrik(b, -e * 1.2, e * (l / 2 + 0.12), 1.1, 3.4, OC, 0.02); b.box(-e * 0.2, 1.14, e * (l / 2 + 0.24), 1.7, 0.04, 0.4, 0x55595b); }
  b.kryty = { od: b.p.length / 3, typ: 'dvere', krok: 1.94, P: [] }; for (const s of [-1, 1]) for (const k of [-1, 1]) { const n0 = b.p.length / 3; b.box(s * 1.45, 2.24, k * 0.98, 0.07, 1.98, 1.92, 0x8a4a38); for (const y of [1.6, 2.24, 2.9]) b.box(s * 1.49, y, k * 0.98, 0.03, 0.07, 1.86, col); b.kryty.P.push({ n: b.p.length / 3 - n0, s, k }); } return b;
}
/** Rilns: plošina s posuvnou plachtou na oblúkoch */
/** Uacs: štyri stojaté zásobníky na cement s kužeľovými výsypkami a vzduchovým potrubím */
function uacs() {
  const L = 14.45, col = 0xb4b7b1, b = ram(L, DK, 2.5), Z = [-4.72, -1.58, 1.58, 4.72];
  for (const z of Z) { const C = (r0, r1, y0, y1, c) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, 34, 1, true), c, new THREE.Matrix4().makeTranslation(0, (y0 + y1) / 2, z)); C(0.26, 1.36, 1.36, 2.35, 0xa3a6a0); C(1.36, 1.4, 2.35, 3.55, col); C(1.4, 1.12, 3.55, 3.95, col); C(1.12, 0.42, 3.95, 4.24, 0xc3c6c0); b.rod([0, 4.2, z], [0, 4.44, z], 0.34, 0x8d9394, 24).rod([0, 4.44, z], [0, 4.48, z], 0.38, DK, 24).rod([0, 0.95, z], [0, 1.4, z], 0.2, DK, 16); for (const y of [2.35, 3.55]) for (let i = 0; i < 34; i++) { const A = (j) => [Math.cos(j / 34 * 6.2832) * 1.405, y, z + Math.sin(j / 34 * 6.2832) * 1.405]; b.rod(A(i), A(i + 1), 0.022, 0x8d9394, 4); } for (const s of [-1, 1]) for (const k of [-1, 1]) b.rod([s * 0.95, 1.2, z + k * 0.75], [s * 0.98, 2.4, z + k * 0.8], 0.055, 0x6d7274, 8); }
  b.box(0, 4.3, 0, 0.5, 0.04, 10.4, 0x7d8385); for (const s of [-1, 1]) { b.rod([s * 0.36, 4.72, -5.2], [s * 0.36, 4.72, 5.2], 0.018, ZT, 6); for (const z of [-5.2, -3.15, 0, 3.15, 5.2]) b.rod([s * 0.36, 4.28, z], [s * 0.36, 4.72, z], 0.016, ZT, 6); b.rod([s * 1.1, 1.36, -6.2], [s * 1.1, 1.36, 6.2], 0.07, 0x55595b, 12); for (const z of Z) b.rod([s * 1.1, 1.36, z], [s * 0.2, 1.3, z], 0.045, 0x55595b, 8).rod([s * 1.1, 1.36, z + 0.3], [s * 1.24, 1.5, z + 0.3], 0.03, 0xc4261d, 8); rebrik(b, s * 1.42, 0, 1.2, 2.6); } rebrik(b, 0.62, 0, 2.4, 4.3); return b;
}
/** Zacns: veľká cisterna so spádom k stredu, zosilňovacie obruče, biely pruh */
function zacns() {
  const L = 15.52, plast = 0x2b66ad, b = ram(L, DK, 2.5), y = 2.76, R = 1.5, l = 6.45, H = (z) => y + Math.abs(z) * 0.014; for (const e of [-1, 1]) { const M = new THREE.Matrix4().makeRotationX(Math.PI / 2 - e * 0.014).setPosition(0, y + l / 2 * 0.014, e * l / 2); b.geo(new THREE.CylinderGeometry(R, R, l + 0.04, 44, 1, true), plast, M); b.geo(new THREE.SphereGeometry(1, 34, 16), plast, new THREE.Matrix4().makeScale(R, R, 0.3).setPosition(0, H(l), e * l)); }
  const obr = (z, c, w = 0.09) => b.geo(new THREE.CylinderGeometry(R + 0.014, R + 0.014, w, 44, 1, true), c, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, H(z), z)); for (const z of [-6.35, -3.75, -1.15, 1.15, 3.75, 6.35]) obr(z, 0x1f4f8c); obr(0, 0xe9e9e4, 0.3); for (const z of [-5.4, 5.4]) { b.box(0, 1.3, z, 2.1, 0.26, 0.9, DK); for (const s of [-1, 1]) b.box(s * 0.98, 1.5, z, 0.3, 0.5, 0.8, DK); }
  b.rod([0, y + R - 0.05, 0], [0, y + R + 0.12, 0], 0.32, 0x55595b, 24).box(0, y + R + 0.05, 0, 0.62, 0.03, 4.6, OC); for (const s of [-1, 1]) { b.rod([s * 0.32, y + R + 0.16, -2.3], [s * 0.32, y + R + 0.16, 2.3], 0.016, ZT, 6); b.box(s * 1.32, 1.42, 1.8, 0.03, 0.42, 1.3, 0x17191a).box(s * 1.34, 1.42, -1.5, 0.02, 0.32, 0.42, 0xe8731c).box(s * 1.352, 1.42, -1.5, 0.006, 0.025, 0.4, 0x111111).box(s * 1.35, 1.52, 1.8, 0.006, 0.04, 1.1, 0xe9e9e4).box(s * 1.35, 1.38, 1.8, 0.006, 0.04, 1.1, 0xe9e9e4); for (const k of [-0.18, 0.18]) b.rod([s * 1.5, 1.25, 0.75 + k], [s * 0.5, y + R - 0.02, 0.75 + k], 0.017, OC, 6); for (let i = 0; i < 10; i++) { const t = i / 10; b.rod([s * (1.5 - t), 1.25 + (y + R - 1.27) * t, 0.57], [s * (1.5 - t), 1.25 + (y + R - 1.27) * t, 0.93], 0.013, OC, 6); } }
  for (const e of [-1, 1]) for (const s of [-1, 1]) b.rod([s * 1.1, 1.18, e * 7.0], [s * 1.1, 2.1, e * 7.0], 0.018, OC, 6).rod([s * 1.1, 2.1, e * 7.0], [s * 0.3, 2.1, e * 7.0], 0.018, OC, 6); b.rod([0, 0.86, 0], [0, 1.3, 0], 0.13, OC, 12).rod([-1.2, 0.86, 0], [1.2, 0.86, 0], 0.075, OC, 10); return b;
}
/** Tds: dvojnápravový výsypný vozeň so šikmými čelami a otvárateľnou strechou, na obilie a hnojivá */
const D = (...a) => ({ ...V(...a), naprava: true });
export const NAKLADNE2 = {
  GBQ: D('GBQ', 'Dvojnápravový krytý vozeň', 'Gbqs', 14.02, 4.0, 38000, () => { return kryty(14.02, 0x7a4632, 0x8a5540, 4.6, (b) => os2(b, 4.0)); }),
  TAE: V('TAE', 'Krytý vozeň s otváracou strechou', 'Taes', 16.52, 5.25, 70000, taes),
  UAC: V('UAC', 'Vozeň na cement', 'Uacs', 14.45, 3.73, 77000, uacs),
  ZAC: V('ZAC', 'Veľká cisterna', 'Zacns', 15.52, 5.0, 89000, zacns),
};
