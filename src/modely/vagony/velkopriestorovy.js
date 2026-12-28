// Veľkopriestorové vozne: 2. trieda 2 + 2 (80 miest), 1. trieda 2 + 1 (60 miest), stolíky pri oknách.
import { skrina, vnutro, svetla, sedadlo, polica, okna, okno as okno0, ROZT, predlz, F, OC, R, CR, NOVY, NOVY1 } from './spolocne.js';
import { nahoda } from './ludia.js';

const OK0_ = okna(), BL = [...okna(0, 6), ...okna(7, 9, 0.8, 2.5, 2.98)];
/** N = moderný klimatizovaný vozeň: { rad = koľko radov okien má sedadlá, bic = stojany na bicykle, bar = bistro, len = dĺžka vozňa, R = rozstup okien, sklo = sklená priečka v strede } */
function vozen(prva, N) {
  const RAD = N && N.rad || 10, barZ = N && N.bar, d = predlz(N && N.len || 24.5), RO = N && N.R || ROZT, pocet = N && N.R ? RAD : 10 + Math.round(2 * d / ROZT), okno = (i) => (i - (pocet - 1) / 2) * RO, OK = d ? okna(0, pocet - 1, RO - 0.5, undefined, undefined, okno) : OK0_, sz = RO / 2 - 0.31, K9 = 9 + d;
  const os = prva ? -0.18 : 0, L = prva ? [-0.92] : [-0.54, -1.04], P = prva ? [0.4, 1.0] : [0.54, 1.04], w = prva ? 0.56 : 0.47;
  return {
    ...(d && { roz: { len: N.len, bogie: 9.5, wheel: 0.46, mass: N.mass, bv: 65 } }), zad: [[-0.42, 0.42], barZ ? [0.5, 1.34] : [-0.42, 0.42]], exterier: () => skrina({ L: barZ ? BL : OK, P: OK, novy: !!N, d, pas: N ? (prva ? NOVY1 : NOVY) : prva && [[0.96, 1.92, R], [1.92, 3.12, CR], [3.12, 3.2, 0xe8bd2c], [3.2, 3.34, R]] }), svetla: () => svetla([-0.35, 0.35], -9 - d, barZ ? 2.8 : 9 + d, d),
    interier() {
      const r = nahoda(prva ? 11 : 7), b = vnutro({ d, L: barZ ? BL : OK, P: OK, zad: [[-0.42, 0.42], barZ ? [0.5, 1.34] : [-0.42, 0.42]], koberec: N ? [prva ? 0x4a2a34 : 0x39414c, os] : prva ? [0x5a2030, os] : 0x3a4652, zaves: N ? (prva ? 0x7a2230 : 0) : prva ? 0x7a2230 : 0x2f5a78, steny: N ? 0xeef0ee : prva ? 0xe9e0cd : 0xe2dccb, ...(N && { spodok: 0xc9cdcc, podlaha: 0x4a4f54 }) }), S = [];
      for (let i = 0; i < RAD; i++) for (const s of [-1, 1]) { for (const q of [-1, 1]) for (const x of s < 0 ? L : P) { const z = okno(i) - q * sz; sedadlo(b, x, z, q, N ? (prva ? 0x7a1f2c : 0x2a4a86) : prva ? 0x8a2a38 : 0x2f5f86, w); S.push({ x, z, ry: q > 0 ? Math.PI : 0 }); }
        b.box(s * 1.05, F + 0.72, okno(i), 0.56, 0.03, 0.4, prva ? 0x7a4a2a : 0xc9b48c).box(s * 1.28, F + 0.5, okno(i), 0.05, 0.42, 0.06, 0x7d8385); if (prva) b.rod([s * 1.22, F + 0.735, okno(i)], [s * 1.22, F + 0.9, okno(i)], 0.01, 0xc9a24a, 8).rod([s * 1.22, F + 0.88, okno(i)], [s * 1.22, F + 0.98, okno(i)], 0.05, 0xffdf9a, 14); if (r() < 0.45) b.rod([s * 1.0, F + 0.735, okno(i) + 0.08], [s * 1.0, F + 0.93, okno(i) + 0.08], 0.032, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); if (r() < 0.3) b.box(s * 0.95, F + 0.74, okno(i) - 0.06, 0.21, 0.012, 0.28, 0xeeeae0, r()); }
      for (const s of [-1, 1]) polica(b, s, -9.25 - d, barZ ? okno(RAD - 1) + 0.9 : 9.25 + d, r); for (const e of barZ ? [-1] : [-1, 1]) for (const s of [-1, 1]) b.box(s * 0.88, 2.35, e * (9.33 + d), 0.92, 2.2, 0.04, 0xd9d2bf);
      return { b, S };
    },
    os: barZ ? [[-11.9, 0], [-9.6, 0], [-9.0, os], [-0.2, os], [0.4, 0.2], [2.4, 0.22], [3.2, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]] : [[-11.9 - d, 0], [-9.6 - d, 0], [-K9, os], [K9, os], [9.6 + d, 0], [11.9 + d, 0]], chodba: barZ ? [[os - 0.2, os + 0.2, -9.5, 0.3], [-0.24, 0.2, -10.8, -9.2], [-0.45, 0.5, 0.0, 3.45], [0, 1.2, 2.5, 3.45], [0.74, 1.2, 2.6, 10.8]] : [...(N && N.bic ? [[-0.6, 0.6, 7.6, 9.2]] : []), [os - 0.2, os + 0.2, -9.5 - d, 9.5 + d], [-0.24, 0.2, -10.8 - d, -9.2 - d], [-0.24, 0.2, 9.2 + d, 10.8 + d]],
  };
}
export const velkopriestorovy = { id: 'B', nazov: 'Veľkopriestorový vozeň 2. triedy', napis: ['2', 'B  2. trieda'], obsad: 0.6, ...vozen(false) };
export const prvaVelko = { id: 'AP', nazov: 'Veľkopriestorový vozeň 1. triedy', napis: ['1', 'A  1. trieda'], obsad: 0.45, ...vozen(true) };
