// Oddielový vozeň Bmz ZSSK (ŽOS Trnava 2018 až 2021, prestavba vozňov Waggonbau Bautzen): 26,4 m, 11 oddielov po 6 miest, klimatizácia.
// Vľavo oddiely, vpravo chodbička. Modré sedadlá s vlastným vzorom v duchu čičmianskych výšiviek, dubový dekor, presklené steny oddielov.
import { skrina, vnutro, svetla, okna, F, HW, OC } from './spolocne.js';
import { nahoda } from './ludia.js';

const N = 11, RZ = 1.87, D = 0.95, X = 0.6, ok = (i) => (i - (N - 1) / 2) * RZ, KON = ok(N - 1) + RZ / 2;
const L = okna(0, N - 1, 1.34, undefined, undefined, ok), P = [...L, ...[-1, 1].map((e) => [e * (9.95 + D) - 0.42, e * (9.95 + D) + 0.42, 2.06, 2.98, 0])];
const ZAD = [[0.5, 1.34], [0.5, 1.34]], CER = 0xc4161c;

/** sedadlo z trojice: d = +1 pozerá na +z */
function sedadlo(b, x, z, d, { MO, VZ, KOZA, bodky }, r) {
  const w = 0.55, t = -d * 0.13, yc = F + 0.79, zc = z - d * 0.25, S = Math.sin(t), C = Math.cos(t); b.box(x, F + 0.4, z + d * 0.03, w, 0.13, 0.5, MO).box(x, F + 0.31, z, w, 0.06, 0.44, 0x5c5f61).box(x, yc, zc, w, 0.64, 0.1, MO, 0, t);
  b.box(x, F + 1.12, z - d * 0.293, w - 0.03, 0.05, 0.105, 0xb9bbb8, 0, t).box(x, F + 1.28, z - d * 0.315, w - 0.04, 0.27, 0.1, KOZA, 0, t); for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.05), F + 1.28, z - d * 0.255, 0.05, 0.25, 0.09, KOZA, 0, t);
  if (bodky) { const cs = Math.cos(t), sn = Math.sin(t), bod = (f, u, v, c) => { const p = [[u, v], [u + 0.024, v + 0.006], [u + 0.018, v + 0.022], [u - 0.004, v + 0.014]].map(([q, k]) => f(q, k)); b.quad(...(d > 0 ? p : p.reverse()), c); }; for (let i = 0; i < 9; i++) bod((u, v) => [x + u, yc + v * cs - d * 0.0535 * sn, zc + v * sn + d * 0.0535 * cs], -0.24 + ((i * 0.137 + r() * 0.05) % 0.44), -0.28 + i * 0.06, i % 4 ? VZ : 0xe0503a); for (let i = 0; i < 5; i++) bod((u, v) => [x + u, F + 0.4675, z + d * (0.03 - v)], -0.24 + ((i * 0.171 + r() * 0.05) % 0.44), -0.18 + i * 0.08, i % 4 ? VZ : 0xe0503a); return; }
  // vzor: linky, cik-cak a kosoštvorce; q kreslí na operadlo (v = výška od stredu) alebo na sedák (v = hĺbka)
  const op = (u, v) => [x + u, yc + v * C - d * 0.0535 * S, zc + v * S + d * 0.0535 * C], se = (u, v) => [x + u, F + 0.4675, z + d * (0.03 - v)], q = (f, A) => { const p = A.map(([u, v]) => f(u, v)); b.quad(...(d > 0 ? p : p.reverse()), VZ); };
  const linka = (f, v) => q(f, [[-0.25, v], [0.25, v], [0.25, v + 0.007], [-0.25, v + 0.007]]), cik = (f, v) => { for (let i = 0; i < 8; i++) { const a = -0.24 + i * 0.06, e = i % 2 ? 0.035 : 0, g = 0.035 - e; q(f, [[a, v + e], [a + 0.06, v + g], [a + 0.06, v + g + 0.011], [a, v + e + 0.011]]); } }, kos = (f, v) => { for (let i = 0; i < 5; i++) { const c = -0.2 + i * 0.1; q(f, [[c, v], [c + 0.026, v + 0.024], [c, v + 0.048], [c - 0.026, v + 0.024]]); } };
  linka(op, 0.25); kos(op, 0.17); linka(op, 0.13); cik(op, 0.06); linka(op, 0.02); kos(op, -0.07); linka(op, -0.12); cik(op, -0.2); linka(se, 0.15); cik(se, 0.06); linka(se, 0.02); kos(se, -0.08); linka(se, -0.14);
}
/** K = farby a údaje typu: MO = látka, VZ = vzor, KOZA = hlava, RAM = rámy, DUB = obklad, bodky = bodkovaná látka namiesto vzoru výšivky */
const vozen = (K) => ({
  id: K.id, nazov: K.nazov, napis: ['', ''], novy: true, obsad: 0.6, zad: ZAD, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: K.mass, bv: K.bv },
  texty: [[K.cislo, 0.085, 1.065, -3.6, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, 2.2, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.27, 2.84, e * 10.25, '#f1e7b4', HW + 0.006])],
  exterier: () => skrina({ L, P, d: D, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1]], mriezka: [1, 0, 1.55], pas: [[0.96, 1.17, 0x8d9294], [1.17, 1.94, 0xe6e7e4], [1.94, 3.34, CER]] }),
  svetla: () => svetla([-0.4, 0.97], -ok(N - 1), ok(N - 1), D),
  interier() {
    const { MO, RAM, DUB } = K, r = nahoda(K.sem), b = vnutro({ d: D, L, P, zad: ZAD, koberec: 0, podlaha: K.podlaha, zaves: K.zaves, steny: K.steny, spodok: K.spodok }), S = [];
    for (let i = 0; i <= N; i++) { const z = (i - N / 2) * RZ; b.box((-1.34 + X) / 2, 2.34, z, X + 1.34, 2.2, 0.05, K.stena); for (const s of [-1, 1]) if ((i > 0 || s > 0) && (i < N || s < 0)) b.box((-1.34 + X) / 2, F + 1.62, z + s * 0.027, X + 1.3, 0.2, 0.006, DUB); }
    for (let i = 0; i < N; i++) { const z = ok(i);
      for (const d of [-1, 1]) { const q = z - d * 0.6; for (const x of [-1.045, -0.48, 0.085]) { sedadlo(b, x, q, d, K, r); S.push({ x, z: q, ry: d > 0 ? Math.PI : 0 }); } for (const x of [-1.32, -0.7625, -0.1975, 0.375]) b.box(x, F + 0.62, q + d * 0.02, 0.035, 0.045, 0.36, K.opi);
        for (const x of [-0.9, -0.05]) b.box(x, F + 0.14, q - d * 0.04, 0.06, 0.28, 0.32, 0x6d6f70); b.box(-0.45, F + 0.24, q + d * 0.2, 0.1, 0.09, 0.02, 0xe8e9e6).box(-0.45, F + 0.24, q + d * 0.212, 0.05, 0.05, 0.004, 0x24282a); // zásuvky pod sedadlom
        for (const k of [0.56, 0.68, 0.8]) b.rod([-1.32, 2.98, z - d * k], [X - 0.03, 2.98, z - d * k], 0.012, OC, 6); b.rod([-1.32, 3.03, z - d * 0.5], [X - 0.03, 3.03, z - d * 0.5], 0.02, OC, 8); b.rod([X - 0.03, 3.03, z - d * 0.5], [X - 0.03, 2.98, z - d * 0.8], 0.014, OC, 6); for (const x of [-1.2, -0.37, 0.46]) b.box(x, 2.96, z - d * 0.7, 0.03, 0.03, 0.42, 0x6d6f70);
        for (let k = 0; k < 3; k++) if (r() < 0.5) b.kufor(-1.02 + k * 0.55, 3.1, z - d * 0.71, 0.42, 0.21, 0.32, [0x2c4f70, 0x7a2a24, 0x33302e, 0x37553a][r() * 4 | 0]);
        // stena do chodbičky: dubový panel dolu, sklo v sivom ráme hore
        const c = z + d * 0.63; b.box(X, F + 0.44, c, 0.05, 0.88, 0.6, RAM).box(X + 0.027, F + 0.46, c, 0.006, 0.66, 0.46, DUB).box(X - 0.027, F + 0.46, c, 0.006, 0.66, 0.46, DUB).box(X, 3.24, c, 0.05, 0.42, 0.6, RAM); for (const k of [-0.28, 0.28]) b.box(X, 2.58, c + k, 0.05, 0.92, 0.045, k * d < 0 ? 0x26292b : RAM); }
      b.box(X, 3.36, z, 0.05, 0.18, 0.68, RAM).box(X + 0.03, 3.2 + 0.14, z, 0.012, 0.1, 0.3, 0x14181a).box(X + 0.038, 3.34, z + 0.06, 0.004, 0.035, 0.14, 0xf0a030).box(X, F + 0.006, z, 0.1, 0.012, 0.66, OC);
      // odsunuté krídlo dverí na strane chodbičky
      { const c = z + 0.64, x = X + 0.05; b.box(x, F + 0.44, c, 0.028, 0.86, 0.56, RAM).box(x + 0.016, F + 0.46, c, 0.005, 0.64, 0.42, DUB).box(x, 3.18, c, 0.028, 0.14, 0.56, RAM); for (const k of [-0.255, 0.255]) b.box(x, 2.62, c + k, 0.028, 1.02, 0.05, RAM); for (const y of [F + 0.98, F + 1.28]) b.rod([x, y, c - 0.25], [x + 0.055, y, c - 0.25], 0.011, OC, 6); b.rod([x + 0.055, F + 0.98, c - 0.25], [x + 0.055, F + 1.28, c - 0.25], 0.013, OC, 8); b.box(x + 0.016, F + 1.72, c, 0.004, 0.1, 0.1, 0x2f5fa8); }
      // stolík pri okne s nohou, kôš, chladenie na strope
      b.box(-1.03, F + 0.72, z, 0.54, 0.035, 0.44, DUB).box(-1.03, F + 0.7, z, 0.5, 0.012, 0.4, 0x8f9391).rod([-0.86, F, z], [-0.86, F + 0.7, z], 0.022, OC, 10).box(-1.27, F + 0.5, z, 0.1, 0.24, 0.24, 0x4a4d4f).box(-0.38, 3.448, z, 0.5, 0.012, 0.2, 0x3b3e40); for (let k = 0; k < 5; k++) b.box(-0.38, 3.441, z - 0.08 + k * 0.04, 0.48, 0.006, 0.008, 0xb4b6b4);
      if (r() < 0.5) b.rod([-1.12, F + 0.737, z + 0.1], [-1.12, F + 0.93, z + 0.1], 0.03, 0x6fb4d8, 10); if (r() < 0.35) b.box(-0.98, F + 0.742, z - 0.08, 0.21, 0.01, 0.28, 0xeeeae0, r());
      if (i % 2) b.box(1.3, F + 0.62, z + RZ / 2, 0.05, 0.42, 0.36, MO).box(1.3, F + 0.4, z + RZ / 2, 0.06, 0.03, 0.38, 0x6d6f70); } // sklopné sedadlá v chodbičke
    b.rod([1.27, 1.98, -KON], [1.27, 1.98, KON], 0.017, OC, 8); for (const e of [-1, 1]) b.box(0.95, 3.3, e * (KON - 0.02), 0.6, 0.2, 0.05, 0x17191a).box(0.95, 3.3, e * (KON - 0.05), 0.54, 0.05, 0.01, 0xf0a030);
    return { b, S };
  },
  os: [[-12.85, 0], [-11.85, 0.1], [-11.45, 0.96], [11.45, 0.96], [11.85, 0.1], [12.85, 0]], chodba: [[0.78, 1.2, -11.75, 11.75], ...L.flatMap((_, i) => [[0.35, 0.85, ok(i) - 0.2, ok(i) + 0.2], [-0.72, 0.45, ok(i) - 0.17, ok(i) + 0.17]])],
});
export const oddielovy = vozen({ id: 'BMZ', nazov: 'Oddielový klimatizovaný vozeň Bmz', cislo: 'SK-ZSSK  Bmz  61 56 21-70 116-3', mass: 43000, bv: 65, sem: 127, MO: 0x1b3cb4, VZ: 0x86a9ee, KOZA: 0x1d1e20, RAM: 0x85837f, DUB: 0xcdb48d, stena: 0xdcdcd8, opi: 0x2b2d2f, podlaha: 0x3d474a, zaves: 0x4c4c57, steny: 0xe9eae8, spodok: 0xd5d6d3 });
// Bmeer (rad 61 56 21-70 001 až 078, Bautzen 1986 a 1987, prestavba ŽOS Trnava 2007 až 2010): 26,4 m, 40 t, jedenásť oddielov po 6 miest, 160 km/h. Krémové steny, tmavomodré sedadlá so svetlomodrou hlavou, drevené opierky.
export const bmeer = vozen({ id: 'BME', nazov: 'Oddielový vozeň Bmeer 2. triedy', cislo: 'SK-ZSSK  Bmeer  61 56 21-70 003-3', mass: 40000, bv: 59, sem: 2103, bodky: 1, MO: 0x14306e, VZ: 0x6fa4f0, KOZA: 0x2f7fd0, RAM: 0x6b6e70, DUB: 0xeadcae, stena: 0xefe3bd, opi: 0xb98a5a, podlaha: 0x7a6a56, zaves: 0x6f6a68, steny: 0xf0e4bf, spodok: 0xe4d5a6 });
