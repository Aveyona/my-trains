// Vozeň Bmpz ZSSK (rad 61 56 22-70 001 až 028, ŽOS Vrútky 2018 až 2020): 26,4 m, 49 t, 84 miest, 160 km/h, klimatizácia.
// Jeden veľký oddiel 2 + 2: v strede dva razy štyri miesta pri stole, ostatné sedadlá sú za sebou a pozerajú do stredu vozňa. Na koncoch regály na kufre, na každom konci jedno WC.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { skrina, vnutro, podvozok, okna, F, HW, OC, STROP } from './spolocne.js';
import { nahoda } from './ludia.js';

const D = 0.95, RO = 2.06, KZ = 9.7, ok = (i) => (i - 3.5) * RO; // KZ = čelná stena oddielu
const VET = [0, 2, 5, 7], W8 = okna(0, 7, 1.36, undefined, undefined, ok).map((o, i) => [...o, VET.includes(i) ? 0.27 : 0]), uzke = (e) => [e * 9.13 - 0.4, e * 9.13 + 0.4, 2.06, 2.98, 0];
export const OKNA = [uzke(-1), ...W8, uzke(1)];
export const CER = 0xc4161c, BIE = 0xe9ebea, SIV = 0x8d9294, DUB = 0xd8c096, KREM = 0xe9e3d3, KOZA = 0x1f2022, LAT = 0x1a3bb0, VZ = 0x6f97ee, PLA = 0x8a9092, CI = 0x17191b;

/** sedadlo: modrá látka so vzorom výšivky, čierna koženka pri hlave, vzadu sivý kryt so sklopným stolíkom; d = +1 pozerá na +z, u = strana uličky, st = bez stolíka vzadu */
export function sedadlo(b, x, z, d, u, st, lat = LAT, vz = VZ) {
  const w = 0.46, t = -d * 0.15, C = Math.cos(t), S = Math.sin(t), yc = F + 0.8, zc = z - d * 0.24; b.box(x, F + 0.41, z + d * 0.02, w, 0.12, 0.48, lat).box(x, yc, zc, w, 0.66, 0.09, lat, 0, t).box(x, F + 1.24, z - d * 0.3, w - 0.02, 0.27, 0.11, KOZA, 0, t);
  for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.035), F + 1.25, z - d * 0.235, 0.05, 0.25, 0.07, KOZA, 0, t); b.box(x + u * (w / 2 + 0.012), F + 1.22, z - d * 0.27, 0.022, 0.19, 0.14, 0xe4e6e4, 0, t);
  if (!st) b.box(x, F + 0.9, z - d * 0.315, w - 0.05, 0.62, 0.025, PLA, 0, t).box(x, F + 0.84, z - d * 0.325, w - 0.1, 0.27, 0.03, 0x767c7e, 0, t);
  const op = (a, v) => [x + a, yc + v * C - d * 0.0485 * S, zc + v * S + d * 0.0485 * C], se = (a, v) => [x + a, F + 0.4725, z + d * (0.02 - v)], q = (f, A) => { const p = A.map(([a, v]) => f(a, v)); b.quad(...(d > 0 ? p : p.reverse()), vz); };
  for (const [f, L] of [[op, [0.25, 0.1, -0.05, -0.22]], [se, [0.16, 0.0]]]) for (const v of L) q(f, [[-0.21, v], [0.21, v], [0.21, v + 0.009], [-0.21, v + 0.009]]); for (const [f, v] of [[op, 0.15], [op, 0], [op, -0.15], [se, 0.05]]) for (let i = 0; i < 4; i++) { const c = -0.15 + i * 0.1; q(f, [[c, v], [c + 0.03, v + 0.025], [c, v + 0.05], [c - 0.03, v + 0.025]]); }
}
/** dvojica sedadiel s drevenými opierkami na sivej nohe; s = strana vozňa */
export function dvojica(b, s, z, d, S, st, lat, vz) { const m = s * 0.82; for (const x of [s * 0.58, s * 1.06]) { sedadlo(b, x, z, d, x === s * 0.58 ? -s : s, st, lat, vz); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); } b.box(m, F + 0.32, z, 0.92, 0.06, 0.4, 0x55595b).box(m, F + 0.15, z - d * 0.02, 0.12, 0.3, 0.26, 0x6a7072); for (const x of [s * 0.335, m, s * 1.3]) b.box(x, F + 0.66, z + d * 0.02, 0.045, 0.035, 0.36, DUB).box(x, F + 0.56, z - d * 0.15, 0.03, 0.2, 0.05, 0x55595b); }
/** stôl so sklopnými krajmi medzi štyrmi miestami */
export function stol(b, s, z) { b.box(s * 0.86, F + 0.74, z, 0.94, 0.035, 0.36, DUB).box(s * 0.86, F + 0.755, z, 0.9, 0.01, 0.008, 0x9c7d4c); for (const e of [-1, 1]) b.box(s * 0.88, F + 0.725, z + e * 0.27, 0.86, 0.03, 0.17, DUB); b.rod([s * 0.62, F, z], [s * 0.62, F + 0.72, z], 0.028, OC, 10).box(s * 1.27, F + 0.55, z, 0.14, 0.24, 0.24, 0x55595b); }
/** podvozok SF 300: rám so zníženým stredom, vonkajšie dvojice vinutých pružín, kotúčové brzdy */
let PG = null; const PM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.2 });
export function podvozokSF() {
  if (!PG) { const f = new Builder(), C = 0x4d5357, P = 0x3a3f42; for (const s of [-1, 1]) { f.box(s * 1.0, 0.44, 0, 0.16, 0.2, 1.2, C); for (const e of [-1, 1]) f.box(s * 1.0, 0.6, e * 0.86, 0.14, 0.18, 0.62, C, 0, e * 0.34).box(s * 1.0, 0.76, e * 1.3, 0.14, 0.13, 0.5, C).rod([s * 0.98, 0.46, e * 1.25], [s * 1.14, 0.46, e * 1.25], 0.13, P, 14).box(s * 1.02, 0.46, e * 1.02, 0.12, 0.13, 0.42, P).rod([s * 1.1, 0.6, e * 1.25], [s * 1.1, 0.74, e * 1.25], 0.1, 0x2b2f31, 12); for (const e of [-0.26, 0.26]) { for (let i = 0; i < 6; i++) f.rod([s * 1.1, 0.52 + i * 0.07, e], [s * 1.1, 0.558 + i * 0.07, e], i % 2 ? 0.105 : 0.135, i % 2 ? 0x2b2f31 : 0x6a7073, 12); } f.rod([s * 1.2, 0.5, 0], [s * 1.2, 0.92, 0], 0.035, 0x23272a, 8).box(s * 1.08, 0.95, 0, 0.3, 0.05, 0.9, P); } f.box(0, 0.62, 0, 2.0, 0.2, 0.42, C); for (const e of [-1, 1]) f.box(0, 0.24, e * 0.02, 0.01, 0.01, 0.01, C).box(e * 0.755, 0.2, 0, 0.07, 0.1, 1.1, 0x2b2f31); PG = f.build(); }
  const B = podvozok(), R = B.children[0]; R.geometry = PG; R.material = PM; B.userData.wheels.forEach((k, i) => { k.position.z = i ? 1.25 : -1.25; }); return B;
}
/** spodné kryty, mriežky na streche a biela vetracia mriežka spoločné pre nové vozne z Vrútok */
export function doplnky(b, s) { b.box(s * 1.365, 0.727, 0, 0.05, 0.5, 13.0, 0xa3a8aa); for (const z of [-4.6, -1.6, 1.6, 4.6]) b.box(s * 1.392, 0.73, z, 0.006, 0.48, 0.012, 0x5f6567); for (let i = 0; i < 5; i++) b.box(s * 1.393, 0.6 + i * 0.05, -2.9, 0.008, 0.018, 1.7, 0x6d7375); b.box(s * (HW + 0.004), 1.58, 0, 0.01, 0.36, 0.62, 0xd5d8d5); for (let i = 0; i < 6; i++) b.box(s * (HW + 0.011), 1.44 + i * 0.055, 0, 0.01, 0.014, 0.58, 0xa9aeab); for (const e of [-1, 1]) b.box(s * 1.12, 3.8, e * 10.2, 0.44, 0.05, 0.62, 0x6f7678, 0, 0); }

/** čelné steny oddielu s dreveným dekorom, skrine za nimi, informačný pás nad dverami, regály na kufre; reg = strana regálu (0 = bez neho), dub = obklad, wc2 = WC na oboch stranách */
export function koniec(b, e, reg, { dub = DUB, wc2 } = {}) {
  const z = e * KZ, zv = z - e * 0.03; for (const s of [-1, 1]) b.box(s * 0.89, 2.35, z, 0.92, 2.22, 0.06, dub); b.box(0, 3.4, z, 0.88, 0.14, 0.06, dub).box(0, 3.4, zv - e * 0.005, 0.7, 0.1, 0.01, 0xd8e02a).box(-0.05, 3.4, zv - e * 0.012, 0.18, 0.06, 0.006, CI).box(-0.24, 3.4, zv - e * 0.012, 0.1, 0.06, 0.006, 0x2a9a52).box(0.2, 3.4, zv - e * 0.012, 0.12, 0.07, 0.006, 0xc4261d); for (const x of [-0.43, 0.43]) b.box(x, 2.3, z, 0.05, 2.1, 0.09, 0x3c4144); b.rod([e * 0.43, F + 1.02, zv], [e * 0.43, F + 1.02, zv - e * 0.03], 0.025, 0x2fa65c, 12);
  const p = -reg || 1; b.box(p * 0.95, F + 1.62, zv - e * 0.005, 0.62, 0.36, 0.015, 0xd5dad8).box(p * 0.76, F + 1.62, zv - e * 0.015, 0.1, 0.28, 0.01, 0x9aa1a3).box(p * 0.76, F + 1.6, zv - e * 0.022, 0.05, 0.03, 0.006, 0xe8d21c).box(p * 0.9, F + 1.36, zv - e * 0.005, 0.34, 0.07, 0.008, 0x23284a).box(p * 1.29, F + 1.68, zv - e * 0.02, 0.04, 0.16, 0.05, 0xc4261d);
  if (reg) { const x = reg * 0.92, zr = z - e * 0.46; for (const y of [F + 0.98, F + 1.5]) { b.box(x, y, zr, 0.8, 0.025, 0.74, 0x3a3e40); for (let i = 0; i < 4; i++) b.box(x - 0.3 + i * 0.2, y + 0.016, zr, 0.025, 0.012, 0.74, OC); } for (const k of [-0.36, 0.36]) b.rod([reg * 0.5, F, zr + k], [reg * 0.5, F + 1.85, zr + k], 0.018, OC, 8); for (const [q, y, h, c] of [[-0.18, 0, 0.55, 0x7a2a24], [0.16, 0, 0.62, 0x2c4f70], [-0.12, 1.0, 0.3, 0x33302e], [0.18, 1.52, 0.24, 0x37553a]]) b.kufor(x + q, F + y + h / 2, zr, 0.26, h, 0.5, c); b.rod([reg * 0.44, F + 0.04, z - e * 0.95], [reg * 0.44, F + 0.44, z - e * 0.95], 0.055, 0xc4261d, 12); }
  // skrine medzi oddielom a nástupom: vľavo krátka pri WC, vpravo celá s ručnou brzdou a obrazovkou
  b.box(-0.89, 2.33, e * 10.0, 0.9, 2.16, 0.55, 0xe2e4e1).box(0.89, 2.33, e * (wc2 ? 10.0 : 10.6), 0.9, 2.16, wc2 ? 0.55 : 1.74, 0xe2e4e1).geo(new THREE.TorusGeometry(0.15, 0.018, 8, 26).rotateY(Math.PI / 2), 0xc4261d, new THREE.Matrix4().makeTranslation(0.42, F + 0.78, e * 10.2)); for (const a of [0, 2.094, 4.189]) b.rod([0.42, F + 0.78, e * 10.2], [0.42, F + 0.78 + Math.sin(a) * 0.15, e * 10.2 + Math.cos(a) * 0.15], 0.012, 0xc4261d, 6);
  if (!wc2) b.box(0.436, F + 1.4, e * 11.1, 0.012, 0.28, 0.32, CI).box(0.43, F + 1.4, e * 11.1, 0.006, 0.2, 0.24, 0x2b3a44); if (!wc2) [[0x2459a6, 0.6, 10.55], [0x2459a6, 0.6, 10.8], [0x2f9a5a, 0.32, 10.55], [0xe8b01e, 0.32, 10.8]].forEach(([c, y, q]) => b.box(0.436, F + y + 0.08, e * q, 0.01, 0.11, 0.18, 0x6d7375).box(0.436, F + y - 0.03, e * q, 0.008, 0.05, 0.14, c));
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) b.box(s * (0.8 + k * 0.45), F + 0.013, e * 12.15, 0.05, 0.004, 0.86, k ? OC : 0xe8d21c); b.box(0, F + 0.006, e * 10.4, 0.7, 0.01, 0.9, 0x26282a); // žltá hrana schodov a rohož
}
/** mliečne okno WC so sklopnou hornou časťou */
export function oknoWC(b, s, z) { b.box(s * (HW + 0.004), 2.52, z, 0.01, 0.92, 0.56, 0xc3ced1).box(s * (HW + 0.012), 2.76, z, 0.012, 0.035, 0.56, 0xc9cdcb); for (const y of [2.05, 2.99]) b.box(s * (HW + 0.01), y, z, 0.02, 0.05, 0.64, 0xc9cdcb); for (const k of [-0.3, 0.3]) b.box(s * (HW + 0.01), 2.52, z + k, 0.02, 0.94, 0.05, 0xc9cdcb); }
/** strop so svetelnými pásmi, dlhé police so sklom a číslami miest, obrazovky v uličke */
export function strop(b, r, po, OB = [-6.2, -2.1, 2.1, 6.2], od = -po, pp = po) { // pp = koniec police vpravo
  for (const s of [-1, 1]) { const kon = s > 0 ? pp : po, zs = (od + kon) / 2, dl = kon - od; b.box(s * 1.13, 3.03, zs, 0.4, 0.05, dl, 0xd9d3c0).box(s * 0.94, 3.07, zs, 0.03, 0.1, dl, 0x34383a).box(s * 0.78, 3.41, 0, 0.36, 0.05, 2 * KZ - 0.1, KREM); for (let i = 0; i < 20; i++) { const z = (i - 9.5) * 0.93; if (z > od && z < kon - 0.25) b.box(s * 0.922, 3.07, z, 0.006, 0.05, 0.1, 0x3a62e0).box(s * 0.922, 3.07, z + 0.2, 0.006, 0.045, 0.2, 0xe9ebe6); }
    for (let z = od + 0.4; z < kon - 0.3; z += 0.72) if (r() < 0.5) { const h = 0.16 + r() * 0.08; b.kufor(s * 1.13, 3.06 + h / 2, z, 0.32, h, 0.36 + r() * 0.16, [0x7a2a24, 0x2c4f70, 0x37553a, 0x33302e, 0x8a6a3a][r() * 5 | 0]); } }
  for (const z of OB) b.box(0, 3.33, z, 0.56, 0.32, 0.09, 0xe4e5e2).box(0, 3.33, z + 0.047, 0.5, 0.26, 0.006, CI).box(0, 3.33, z - 0.047, 0.5, 0.26, 0.006, CI);
}
export function svetlaPas() { const o = new Builder(); for (const s of [-1, 1]) o.box(s * 0.57, STROP - 0.05, 0, 0.08, 0.03, 2 * KZ - 0.3, 0xffeec4); for (const e of [-1, 1]) o.box(0, STROP - 0.03, e * 10.6, 0.34, 0.03, 0.2, 0xfff6e2).box(0, STROP - 0.03, e * 12.1, 0.5, 0.03, 0.16, 0xfff6e2); return o.build(); }
export const PAS = [[0.96, 1.17, SIV], [1.17, 1.94, BIE], [1.94, 3.34, CER]], WCB = [-1, 1].map((e) => ({ x: -0.42, s: 1, h: 0.92, z: e * (9.95 + D) })), DVERE = [[0, 0.84, -KZ, 0.8], [0, 0.84, KZ, 0.8]], ZAD = [[-0.42, 1.34], [-0.42, 1.34]];
export const vnutroVR = (podlaha = 0x4a5053) => vnutro({ d: D, L: OKNA, P: OKNA, zad: ZAD, koberec: 0, podlaha, zaves: 0, steny: KREM, spodok: 0xd9d6cb });
export const OS = [[-12.85, 0], [-11.9, 0], [11.9, 0], [12.85, 0]], CHODBA = [[-0.2, 0.2, -11.85, 11.85], [-0.24, 0.24, -11.85, -9.6], [-0.24, 0.24, 9.6, 11.85]];

export const bmpz = {
  id: 'BPZ', nazov: 'Vozeň Bmpz 2. triedy z Vrútok', napis: ['', ''], novy: true, obsad: 0.6, zad: ZAD, priecky: DVERE, wc: WCB, podv: podvozokSF, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 49000, bv: 76 },
  texty: [['SK-ZSSK  Bmpz  61 56 22-70 001-6', 0.085, 1.065, 2.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, -3.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.32, 2.82, e * 9.88, '#f4f4f0', HW + 0.006])],
  exterier: () => skrina({ L: OKNA, P: OKNA, d: D, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: PAS, znak: doplnky }), svetla: svetlaPas,
  interier() {
    const r = nahoda(2270), S = [], b = vnutroVR(); koniec(b, -1, -1); koniec(b, 1, 1); strop(b, r, 9.0);
    // vľavo je regál vpredu, vpravo vzadu, preto má každá strana 10 a 9 radov; v strede stoly pri z = ±1,06
    for (const s of [-1, 1]) for (const e of [-1, 1]) { stol(b, s, e * 1.06); dvojica(b, s, e * 0.42, e, S, 1); const n = s === e ? 9 : 10; for (let i = 0; i < n; i++) dvojica(b, s, e * (1.7 + i * 0.84), -e, S, i === n - 1); }
    b.box(-0.86, 2.2, 0, 0.9, 1.9, 0.04, DUB); // drevená stena medzi stolmi vľavo
    return { b, S };
  },
  os: OS, chodba: CHODBA,
};
