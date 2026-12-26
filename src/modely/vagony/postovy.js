// Batožinový a poštový vozeň: posuvné vráta, regály na listy a balíky, triediaci stôl. Vlastný model podľa rozmerov skutočných vozňov radu Ds.
import { skrina, vnutro, svetla, okna, F, OC, R, CR } from './spolocne.js';
import { nahoda } from './ludia.js';

const L = [...okna(1, 1), ...okna(5, 5, 0.8, 2.6, 2.98), ...okna(8, 8)], P = [...okna(1, 1), ...okna(4, 4, 0.8, 2.6, 2.98), ...okna(8, 8)], VR = [-3.4, 3.4], ZLT = 0xe0b21e;
export const postovy = {
  id: 'DS', nazov: 'Batožinový a poštový vozeň', napis: ['', 'Ds  POŠTA A BATOŽINA'], obsad: 0,
  zad: [[-0.42, 0.42], [-0.42, 0.42]], exterier: () => skrina({ L, P, pas: [[0.96, 1.92, R], [1.92, 2.0, CR], [2.0, 3.2, R], [3.2, 3.34, CR]], batoz: VR }), svetla: () => svetla([0]),
  interier() {
    const b = vnutro({ L, P, zad: [[-0.42, 0.42], [-0.42, 0.42]], koberec: 0, zaves: 0, steny: 0xd9d4c2, spodok: 0x8f8a78, podlaha: 0x5a4a3a }), r = nahoda(953), KA = [0xb8925a, 0xa3814f, 0xc9a56b, 0x8a6a3a, 0xd9c9a4, 0x7a5a34];
    for (const s of [-1, 1]) for (const z of VR) { b.box(s * 1.325, 2.2, z, 0.04, 1.92, 1.86, 0xb9b199); for (const k of [-0.6, 0, 0.6]) b.box(s * 1.3, 2.2, z + k, 0.03, 1.86, 0.07, 0x8f8a78); b.box(s * 1.28, 2.1, z + 0.78, 0.04, 0.24, 0.05, OC).box(s * 1.3, 3.18, z, 0.05, 0.07, 3.2, 0x55595b); }
    // triedenie listov: priehradky, stôl, stolička a lampa
    for (const s of [-1, 1]) { b.box(s * 1.2, F + 1.0, -7.4, 0.26, 2.0, 2.9, 0xa98a5a); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) { const z = -8.65 + i * 0.355, y = F + 0.95 + j * 0.21; b.box(s * 1.066, y, z, 0.01, 0.17, 0.31, 0x3a2c1c); if (r() < 0.8) b.box(s * 1.05, y - 0.03, z, 0.03, 0.09 + r() * 0.04, 0.2, r() < 0.8 ? 0xf0ece0 : 0xc9a56b); } b.box(s * 0.98, F + 0.78, -7.4, 0.5, 0.04, 2.9, 0x8a6238); for (let i = 0; i < 9; i++) b.box(s * (0.86 + r() * 0.2), F + 0.82, -8.6 + i * 0.3, 0.22, 0.03 + r() * 0.05, 0.12, [0xf0ece0, 0xe4e0d0, 0xc9a56b][r() * 3 | 0], r()); }
    // regály s balíkmi v strede a vzadu, klietkové vozíky pri vrátach
    for (const s of [-1, 1]) for (const [a, c] of [[-1.7, 1.7], [5.3, 8.9]]) { for (const y of [0.12, 0.72, 1.32]) { b.box(s * 1.06, F + y, (a + c) / 2, 0.52, 0.03, c - a, 0x7d8385); for (let z = a + 0.25; z < c - 0.15; z += 0.42) if (r() < 0.85) { const h = 0.18 + r() * 0.3, d = 0.24 + r() * 0.16; b.box(s * 1.06, F + y + 0.015 + h / 2, z, 0.3 + r() * 0.16, h, d, KA[r() * 6 | 0], (r() - 0.5) * 0.2).box(s * 1.06, F + y + 0.02 + h, z, 0.32, 0.006, 0.05, 0x9a7a44); } } for (const z of [a, (a + c) / 2, c]) for (const x of [0.81, 1.31]) b.rod([s * x, F, z], [s * x, F + 1.85, z], 0.018, 0x55595b, 6); }
    for (const [s, z] of [[-1, -3.4], [1, 3.4], [-1, 3.9]]) { const x = s * 0.92; b.box(x, F + 0.16, z, 0.6, 0.04, 0.78, 0x55595b); for (const i of [-0.29, 0.29]) for (let k = 0; k < 6; k++) b.rod([x + i, F + 0.18, z - 0.37 + k * 0.148], [x + i, F + 1.45, z - 0.37 + k * 0.148], 0.008, OC, 5); for (const y of [0.5, 0.95, 1.45]) for (const i of [-0.29, 0.29]) b.rod([x + i, F + y, z - 0.38], [x + i, F + y, z + 0.38], 0.01, OC, 5); for (let k = 0; k < 7; k++) b.box(x + (r() - 0.5) * 0.12, F + 0.28 + k * 0.15, z + (r() - 0.5) * 0.2, 0.34 + r() * 0.1, 0.14, 0.4, KA[r() * 6 | 0], r() * 0.3); for (const i of [-0.24, 0.24]) for (const k of [-0.3, 0.3]) b.rod([x + i - 0.015, F + 0.07, z + k], [x + i + 0.015, F + 0.07, z + k], 0.065, 0x17191a, 12); }
    for (let i = 0; i < 6; i++) b.box(0.62 + (i % 2) * 0.5, F + 0.16 + (i / 4 | 0) * 0.3, -5.2 + (i % 4 / 2 | 0) * 0.55, 0.42, 0.32, 0.46, ZLT, (r() - 0.5) * 0.3).box(0.62 + (i % 2) * 0.5, F + 0.33 + (i / 4 | 0) * 0.3, -5.2 + (i % 4 / 2 | 0) * 0.55, 0.36, 0.01, 0.4, 0x2459a6, 0);
    return { b, S: [], stoja: [[0.45, -7.1, -Math.PI / 2, { hore: 0x2459a6, dole: 0x26303c, zena: false, vlasy: 0x4a3a2a }]] };
  },
  os: [[-11.9, 0], [11.9, 0]], chodba: [[-0.28, 0.26, -10.8, 10.8], [-0.5, 0.5, -2.2, 2.2]],
};
