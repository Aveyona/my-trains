// Veľkopriestorové vozne: 2. trieda 2 + 2 (80 miest), 1. trieda 2 + 1 (60 miest), stolíky pri oknách.
import { skrina, vnutro, svetla, sedadlo, polica, okna, okno, F, R, CR } from './spolocne.js';
import { nahoda } from './ludia.js';

const OK = okna();
function vozen(prva) {
  const os = prva ? -0.18 : 0, L = prva ? [-0.92] : [-0.54, -1.04], P = prva ? [0.4, 1.0] : [0.54, 1.04], w = prva ? 0.56 : 0.47;
  return {
    zad: [[-0.42, 0.42], [-0.42, 0.42]], exterier: () => skrina({ L: OK, P: OK, pas: prva && [[0.96, 1.92, R], [1.92, 3.12, CR], [3.12, 3.2, 0xe8bd2c], [3.2, 3.34, R]] }), svetla: () => svetla([-0.35, 0.35]),
    interier() {
      const r = nahoda(prva ? 11 : 7), b = vnutro({ L: OK, P: OK, zad: [[-0.42, 0.42], [-0.42, 0.42]], koberec: prva ? [0x5a2030, os] : 0x3a4652, zaves: prva ? 0x7a2230 : 0x2f5a78, steny: prva ? 0xe9e0cd : 0xe2dccb }), S = [];
      for (let i = 0; i < 10; i++) for (const s of [-1, 1]) { for (const d of [-1, 1]) for (const x of s < 0 ? L : P) { const z = okno(i) - d * 0.62; sedadlo(b, x, z, d, prva ? 0x8a2a38 : 0x2f5f86, w); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); }
        b.box(s * 1.05, F + 0.72, okno(i), 0.56, 0.03, 0.4, prva ? 0x7a4a2a : 0xc9b48c).box(s * 1.28, F + 0.5, okno(i), 0.05, 0.42, 0.06, 0x7d8385); if (prva) b.rod([s * 1.22, F + 0.735, okno(i)], [s * 1.22, F + 0.9, okno(i)], 0.01, 0xc9a24a, 8).rod([s * 1.22, F + 0.88, okno(i)], [s * 1.22, F + 0.98, okno(i)], 0.05, 0xffdf9a, 14); if (r() < 0.45) b.rod([s * 1.0, F + 0.735, okno(i) + 0.08], [s * 1.0, F + 0.93, okno(i) + 0.08], 0.032, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); if (r() < 0.3) b.box(s * 0.95, F + 0.74, okno(i) - 0.06, 0.21, 0.012, 0.28, 0xeeeae0, r()); }
      for (const s of [-1, 1]) polica(b, s, -9.25, 9.25, r); for (const e of [-1, 1]) for (const s of [-1, 1]) b.box(s * 0.88, 2.35, e * 9.33, 0.92, 2.2, 0.04, 0xd9d2bf);
      return { b, S };
    },
    os: [[-11.9, 0], [-9.6, 0], [-9.0, os], [9.0, os], [9.6, 0], [11.9, 0]], chodba: [[os - 0.2, os + 0.2, -9.5, 9.5], [-0.24, 0.2, -10.8, -9.2], [-0.24, 0.2, 9.2, 10.8]],
  };
}
export const velkopriestorovy = { id: 'B', nazov: 'Veľkopriestorový vozeň 2. triedy', napis: ['2', 'B  2. trieda'], obsad: 0.6, ...vozen(false) };
export const prvaVelko = { id: 'AP', nazov: 'Veľkopriestorový vozeň 1. triedy', napis: ['1', 'A  1. trieda'], obsad: 0.45, ...vozen(true) };
