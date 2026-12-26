// Reštauračný vozeň: 36 miest pri stoloch, bar, kuchyňa a bočná chodbička.
import { skrina, vnutro, svetla, okna, okno, F, OC, R, CR } from './spolocne.js';

const L = [...okna(0, 6), ...okna(7, 9, 0.8, 2.5, 2.98)], P = okna(), DREVO = 0x8a5a33;
/** bar, výčap, regál a kuchyňa v zadnej časti vozňa (z od 3,7 do 9,2) */
export function barKuchyna(b) {
    // bar, výčap, regál a kuchyňa
    b.box(-0.42, F + 0.53, 3.95, 1.82, 1.06, 0.5, DREVO).box(-0.42, F + 1.08, 3.93, 1.9, 0.05, 0.6, 0x2b2320).box(-0.42, F + 0.25, 3.68, 1.8, 0.03, 0.03, 0xc9a24a); for (let i = 0; i < 6; i++) b.box(-1.2 + i * 0.3, F + 0.6, 3.695, 0.24, 0.7, 0.012, 0x9c6a3d);
    b.rod([-0.75, F + 1.1, 3.95], [-0.75, F + 1.42, 3.95], 0.035, 0xd8b45a, 12).rod([-0.87, F + 1.42, 3.95], [-0.63, F + 1.42, 3.95], 0.035, 0xd8b45a, 12); for (const k of [-0.84, -0.75, -0.66]) b.rod([k, F + 1.42, 3.92], [k, F + 1.55, 3.92], 0.014, 0x1d1d1d, 8); b.box(0.1, F + 1.24, 4.0, 0.36, 0.28, 0.32, 0x9da3a5).box(0.1, F + 1.2, 3.83, 0.2, 0.1, 0.05, 0x26292b); for (let i = 0; i < 5; i++) b.rod([-0.45 + i * 0.09, F + 1.1, 3.8], [-0.45 + i * 0.09, F + 1.21, 3.8], 0.032, 0xe8f0f2, 10);
    b.box(-0.37, 2.34, 5.35, 1.94, 2.2, 0.06, 0xd9c9a4); for (const y of [2.35, 2.7, 3.05]) { b.box(-0.6, y, 5.2, 1.3, 0.03, 0.24, DREVO); for (let i = 0; i < 13; i++) b.rod([-1.2 + i * 0.1, y + 0.015, 5.2], [-1.2 + i * 0.1, y + 0.2, 5.2], 0.03, [0x2f6b3a, 0x7a3a1c, 0xd9c27a, 0x8c2430, 0x9fc4d0][(i * 7 + (y * 10 | 0)) % 5], 8).rod([-1.2 + i * 0.1, y + 0.2, 5.2], [-1.2 + i * 0.1, y + 0.27, 5.2], 0.011, 0x2a2a2a, 6); } b.box(0.33, 2.3, 5.31, 0.6, 2.0, 0.03, 0x9da3a5).box(0.33, 2.8, 5.29, 0.24, 0.3, 0.02, 0x2a3236);
    b.box(0.6, 2.34, 7.35, 0.05, 2.2, 4.0, 0xd9c9a4); b.box(0.57, 2.3, 7.3, 0.03, 2.0, 0.7, 0x9da3a5); for (const z of [6.2, 8.4]) b.box(0.635, 2.6, z, 0.02, 0.5, 0.8, 0x3d6f8f).box(0.64, 2.5, z, 0.02, 0.16, 0.74, 0x4f7a42);
    b.box(-1.05, F + 0.45, 7.3, 0.55, 0.9, 3.6, 0xb4babb).box(-1.05, F + 0.92, 7.3, 0.6, 0.04, 3.6, 0x8d9394); for (const z of [6.2, 6.7]) b.rod([-1.0, F + 0.95, z], [-1.0, F + 1.12, z], 0.13, 0x6d7274, 16);
    b.rod([1.27, 2.0, 3.0], [1.27, 2.0, 9.2], 0.017, OC, 8);
}
export const personal = [[-0.35, 4.6, 0, { hore: 0xf2f0ea, dole: 0x222226, zastera: 1, zena: true, vlasy: 0x4a3020 }], [-0.35, 7.0, Math.PI / 2, { hore: 0xf6f5f0, dole: 0x55595c, zastera: 1, zena: false, vlasy: 0x2a1c14 }]];
export const restauracny = {
  id: 'WR', nazov: 'Reštauračný vozeň', napis: ['', 'REŠTAURAČNÝ VOZEŇ'], obsad: 0.62, jedia: true,
  zad: [[-0.42, 0.66], [0.5, 1.34]], exterier: () => skrina({ L, P, pas: [[0.96, 1.5, R], [1.5, 1.58, CR], [1.58, 3.2, R], [3.2, 3.34, CR]] }), svetla: () => svetla([-0.1], -8.4, 2.8),
  interier() {
    const b = vnutro({ L, P, zad: [[-0.42, 0.66], [0.5, 1.34]], koberec: [0x6e1f27, 0.22], zaves: 0xb08d3c, steny: 0xe9dcc0, spodok: DREVO }), S = [];
    const stolicka = (x, z, d) => { b.box(x, F + 0.45, z, 0.42, 0.07, 0.42, 0x8c2f34).box(x, F + 0.78, z - d * 0.21, 0.4, 0.44, 0.045, DREVO, 0, -d * 0.1).box(x, F + 0.8, z - d * 0.185, 0.3, 0.32, 0.03, 0x8c2f34, 0, -d * 0.1); for (const i of [-1, 1]) for (const k of [-1, 1]) b.rod([x + i * 0.17, F, z + k * 0.17], [x + i * 0.17, F + 0.43, z + k * 0.17], 0.016, 0x4a2f1b, 6); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); };
    for (let i = 0; i < 6; i++) { const z = okno(i);
      for (const [x, w, xs] of [[-0.83, 0.98, [-1.07, -0.58]], [1.03, 0.56, [1.02]]]) {
        b.box(x, F + 0.73, z, w, 0.035, 0.74, 0xf6f3ea).box(x, F + 0.62, z - 0.375, w, 0.22, 0.012, 0xebe6da).box(x, F + 0.62, z + 0.375, w, 0.22, 0.012, 0xebe6da).box(x < 0 ? x + w / 2 : x - w / 2, F + 0.62, z, 0.012, 0.22, 0.75, 0xe6e0d2).rod([x, F, z], [x, F + 0.7, z], 0.04, 0x4a2f1b, 10);
        const wx = x < 0 ? -1.2 : 1.2; b.rod([wx, F + 0.75, z], [wx, F + 0.92, z], 0.012, 0xc9a24a, 8).rod([wx, F + 0.9, z], [wx, F + 1.02, z], 0.06, 0xffdf9a, 14).rod([wx * 0.92, F + 0.75, z + 0.13], [wx * 0.92, F + 0.85, z + 0.13], 0.025, 0xf0eee6, 10); b.box(wx * 0.92, F + 0.88, z + 0.13, 0.05, 0.05, 0.05, 0xc4323a);
        for (const q of xs) for (const d of [-1, 1]) { stolicka(q, z - d * 0.62, d); b.rod([q, F + 0.75, z - d * 0.2], [q, F + 0.765, z - d * 0.2], 0.115, 0xffffff, 20).rod([q, F + 0.765, z - d * 0.2], [q, F + 0.785, z - d * 0.2], 0.075, [0xb0702c, 0x6a8f3a, 0xc9a24a, 0x9c3a22][(i * 3 + q * 10 + d + 40 | 0) % 4], 12).rod([q + d * 0.15, F + 0.75, z - d * 0.05], [q + d * 0.15, F + 0.88, z - d * 0.05], 0.03, i % 2 ? 0xd9a53a : 0xa9cfe0, 10); }
      } }
    barKuchyna(b);
    return { b, S, stoja: personal };
  },
  os: [[-11.9, 0], [-10.6, 0], [-9.3, 0.22], [2.4, 0.22], [3.2, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]], chodba: [[-0.15, 0.48, -10.8, 3.4], [0, 1.2, 2.2, 3.45], [0.74, 1.2, 2.4, 10.8]],
};
