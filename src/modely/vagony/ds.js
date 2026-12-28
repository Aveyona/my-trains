// Služobný vozeň Ds (rad 50 56 95-40, Waggonbau Bautzen 1974): 24,5 m, 39 t, 140 km/h, zelený náter z čias ŽSR. Bez cestujúcich.
// Od predného konca (−z): WC, služobný oddiel s arkierovým oknom, veľký batožinový priestor s dvoma dvojkrídlovými dverami na každej strane a uzamknutý colný priestor. Pri oddieloch vedie chodbička vpravo.
import { skrina, vnutro, svetla, F, HW, OC } from './spolocne.js';
import { X, CI } from './bc.js';
import { vrata, arkier } from './bds.js';
import { bicykel } from './pripojny.js';
import { nahoda } from './ludia.js';

const ZEL = 0x3a6650, ZE2 = 0x2c4f3e, KOZ = 0x5b3a26, ZLT = 0xd8b21c, KR = 0xe2dcc8, DRV = 0x9a7a4c, RAM = 0x8d9394, ZA = -7.0, ZB = -4.9, VR = [-3.2, 5.0], ZC = 6.9, ZK = 10.5, KRAB = [0xb8925a, 0xa3814f, 0xc9a56b, 0x8a6a3a, 0xd9c9a4, 0x7a5a34, 0x2c4f70, 0x7a2a24];
const uz = (z, s, v, t) => [z - s / 2, z + s / 2, 2.06, 2.98, v, t], L = [uz(-8.75, 0.8, 0.4, 1), uz(ZA, 0.6, 0, 1), uz(-0.7, 0.62, 0.4, 1), uz(2.2, 0.62, 0.4, 1), uz(8.4, 0.62, 0.4, 1)], P = [uz(-9.95, 0.6, 0.4, 1), ...L];
export const ds = {
  id: 'DS', nazov: 'Služobný a batožinový vozeň Ds', napis: ['', ''], obsad: 0, zad: [[0.5, 1.34], [-1.34, 1.34]], priecky: [[0.92, 0.84, -10.6, -0.79]], wc: [{ x: 0.5, s: 1, h: 1.84, z: -9.95 }], roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 39000, bv: 61 },
  texty: [['Ds  50 56 95-40 070-3', 0.1, 1.3, 1.0, '#e8e6dc', HW + 0.006], ['140 km/h', 0.07, 1.12, 1.0, '#e8e6dc', HW + 0.006]],
  exterier: () => skrina({ L, P, pas: [[0.96, 3.34, ZEL]], celo: ZE2, dvereF: ZEL, linka: false, cire: [[1, -1], [1, 1], [-1, 1]],
    znak(b, s) { for (const z of VR) vrata(b, s, z, [ZEL, ZEL, ZE2], ZLT); arkier(b, s, ZA, ZEL); for (const e of [-1, 1]) b.box(s * 1.4, 0.82, e * 11.2, 0.12, 0.045, 0.78, ZLT).box(s * 1.44, 0.5, e * 11.2, 0.12, 0.045, 0.78, ZLT); } }),
  svetla: () => svetla([-0.2], -9, 9.1),
  interier() {
    const r = nahoda(9540), xm = (X - 1.34) / 2, l = X + 1.34, b = vnutro({ L, P, zad: [[0.5, 1.34], [-1.34, 1.34]], koberec: 0, zaves: 0, steny: KR, spodok: 0xbdb59c, podlaha: 0x5a4a3a });
    // --- služobný oddiel: stôl pod arkierom, dve stoličky, priehradky na listiny, lavica, skriňa
    const d0 = -7.5, d1 = -6.8; b.box(X, 2.34, (-9.3 + d0) / 2, 0.05, 2.2, d0 + 9.3, KR).box(X, 2.34, (d1 + ZB) / 2, 0.05, 2.2, ZB - d1, KR).box(X, 3.34, (d0 + d1) / 2, 0.05, 0.22, d1 - d0, KR).box(xm, 2.34, ZB, l, 2.2, 0.05, KR).box(xm, 2.34, -9.3, l, 2.2, 0.05, KR); for (const k of [d0, d1]) b.box(X, 2.26, k, 0.06, 2.02, 0.03, RAM);
    b.box(-1.08, F + 0.74, -7.0, 0.5, 0.04, 2.4, DRV).box(-1.12, F + 0.6, -7.0, 0.42, 0.24, 2.3, 0x7d6238).box(-1.02, F + 0.775, -7.3, 0.3, 0.02, 0.22, 0xf6f3ea).box(-1.1, F + 0.85, -6.2, 0.2, 0.18, 0.24, 0x2b2f31).rod([-1.2, F + 0.76, -7.85], [-1.2, F + 1.1, -7.85], 0.012, OC, 8).rod([-1.2, F + 1.05, -7.85], [-1.2, F + 1.14, -7.85], 0.07, 0x2f6b4a, 14);
    for (const z of [-7.35, -6.4]) { b.box(-0.55, F + 0.44, z, 0.42, 0.07, 0.42, KOZ).box(-0.35, F + 0.78, z, 0.05, 0.4, 0.4, KOZ); for (const i of [-1, 1]) for (const k of [-1, 1]) b.rod([-0.55 + i * 0.17, F, z + k * 0.17], [-0.55 + i * 0.17, F + 0.42, z + k * 0.17], 0.013, OC, 6); }
    b.box(-0.6, F + 1.5, ZB - 0.16, 1.3, 0.9, 0.26, DRV); for (let i = 0; i < 15; i++) b.box(-1.12 + (i % 5) * 0.26, F + 1.2 + (i / 5 | 0) * 0.29, ZB - 0.294, 0.22, 0.24, 0.008, i % 4 ? 0x3a2c1c : 0xf0ece0); b.box(-0.5, F + 0.4, -8.93, 1.5, 0.14, 0.6, KOZ).box(-0.5, F + 0.18, -8.95, 1.46, 0.3, 0.54, 0x55595b).box(-0.5, F + 0.8, -9.22, 1.5, 0.64, 0.1, KOZ);
    // --- batožinový priestor: regály vľavo a vpravo medzi dverami, klietkové vozíky, bicykle na hákoch
    for (const s of [-1, 1]) for (const [a, c] of [[-2.1, 3.9]]) for (const y of [0.12, 0.74]) { b.box(s * 1.06, F + y, (a + c) / 2, 0.52, 0.03, c - a, 0x7d8385); for (let z = a + 0.3; z < c - 0.2; z += 0.46) if (r() < 0.85) { const h = 0.2 + r() * 0.3; b.box(s * 1.07, F + y + 0.015 + h / 2, z, 0.4, h, 0.38, KRAB[r() * 8 | 0]); } for (const z of [a, (a + c) / 2, c]) b.box(s * 0.81, F + 0.45, z, 0.03, 0.9, 0.03, 0x55595b); }
    [0x2459a6, 0xc4261d, 0x2f8a4a].forEach((c, i) => bicykel(b, -1.1 + i * 0.36, F + 0.4, ZC - 0.4, c)); b.box(-0.6, F + 1.84, ZC - 0.06, 1.4, 0.06, 0.05, OC);
    { const x = -1.0, z = ZB + 0.55; b.box(x, F + 0.16, z, 0.6, 0.04, 0.8, 0x55595b); for (const i of [-0.29, 0.29]) for (let k = 0; k < 6; k++) b.rod([x + i, F + 0.18, z - 0.38 + k * 0.152], [x + i, F + 1.45, z - 0.38 + k * 0.152], 0.008, OC, 5); for (const i of [-0.29, 0.29]) b.rod([x + i, F + 1.45, z - 0.38], [x + i, F + 1.45, z + 0.38], 0.012, OC, 6); for (let k = 0; k < 4; k++) b.box(x + (k % 2 - 0.5) * 0.27, F + 0.36 + (k >> 1) * 0.38, z, 0.25, 0.34, 0.62, KRAB[(k * 3 + 1) % 8]); }
    for (const z of VR) for (const [x, s] of [[-1.315, 1], [1.315, -1]]) { for (const k of [-0.42, 0.42]) b.box(x, 2.27, z + k, 0.03, 2.04, 0.8, 0xcfc8b2).box(x + s * 0.018, 2.68, z + k, 0.008, 0.86, 0.3, 0x9fb3b8); b.box(x + s * 0.02, 2.0, z, 0.03, 0.3, 0.1, 0x55595b); }
    // --- colný priestor za zamknutými dverami, chodbička vpravo, na konci skriňa s náradím a hasiaci prístroj
    b.box(X, 2.34, (ZC + ZK) / 2, 0.05, 2.2, ZK - ZC, KR).box(xm, 2.34, ZC, l, 2.2, 0.05, KR).box(xm, 2.34, ZK, l, 2.2, 0.05, KR).box(X + 0.03, 2.27, 8.6, 0.012, 2.0, 0.72, 0xcfc8b2).box(X + 0.045, F + 1.0, 8.32, 0.03, 0.03, 0.12, OC).box(X + 0.05, F + 1.12, 8.32, 0.04, 0.09, 0.07, 0xb08a3a).box(X + 0.038, F + 1.5, 8.6, 0.004, 0.12, 0.3, CI);
    b.rod([1.27, 2.0, -9.2], [1.27, 2.0, ZB - 0.1], 0.017, OC, 8).rod([1.27, 2.0, ZC + 0.1], [1.27, 2.0, 9.4], 0.017, OC, 8).rod([1.24, F + 0.3, 9.9], [1.24, F + 0.75, 9.9], 0.07, 0xc4261d, 12); return { b, S: [] };
  },
  os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [-4.9, 0.96], [-4.0, 0.2], [6.2, 0.2], [6.9, 0.96], [10.4, 0.96], [10.9, 0.1], [11.9, 0]],
  chodba: [[0.74, 1.18, -10.8, -4.6], [0.35, 0.8, -7.34, -6.96], [-0.2, 0.45, -8.3, -5.4], [-0.45, 1.0, -4.65, -2.4], [-0.45, 0.45, -2.6, 4.3], [-1.1, 1.0, -3.7, -2.45], [-0.95, 1.0, 4.2, 5.6], [0.05, 1.18, 5.5, 6.6], [0.74, 1.18, 6.4, 11.0], [-0.3, 1.18, 10.62, 11.2]],
};
