// Spoločné časti osobných vozňov: rozmery, skriňa, podvozky, steny, sedadlá. Vozeň 24,5 m, otočné čapy 17,2 m.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { Makke } from './makke.js';
import { otvory, dvereVon, ramDveri, pohybDveri, HD } from './dvere-von.js';

export const ROZ = { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 41000, bv: 65 };
export const F = 1.25, HW = 1.41, IW = 1.34, KON = 11.95, STROP = 3.46, ROZT = 1.86, OK0 = 2.06, OK1 = 2.98;
export const okno = (i) => (i - 4.5) * ROZT;
const R = 0xb3151b, CR = 0xf0e6cc, GY = 0x868b8e, DK = 0x24282a, RUB = 0x141516, OC = 0xb9bdbb;

/** obyčajné bočné okná */
export const okna = (od = 0, po = 9, w = 1.36, y0 = OK0, y1 = OK1, fn = okno) => { const o = []; for (let i = od; i <= po; i++) o.push([fn(i) - w / 2, fn(i) + w / 2, y0, y1]); return o; };
/** d = predĺženie konca vozňa oproti 24,5 m; stred ostáva, dvere, záchody a čelá sa posunú */
export const predlz = (len) => (len - 24.5) / 2;
/** obyčajné dvere na oboch koncoch vozňa */
const dvere = (typ, d = 0) => ({ typ, z: [-11.2 - d, 11.2 + d] });

/** stena x = konšt. s otvormi [z0, z1, y0, y1]; s = smer von, vodorovné pásy [y, y, farba] */
export function stena(b, x, s, z0, z1, pasy, otvory) {
  const zs = [z0, z1]; for (const o of otvory) zs.push(o[0], o[1]); zs.sort((p, q) => p - q);
  for (let i = 1; i < zs.length; i++) { const a = zs[i - 1], c = zs[i]; if (c - a < 1e-4) continue; const h = otvory.find((o) => (a + c) / 2 > o[0] && (a + c) / 2 < o[1]);
    for (const [y0, y1, col] of pasy) for (const [p, q] of h ? [[y0, Math.min(y1, h[2])], [Math.max(y0, h[3]), y1]] : [[y0, y1]]) if (q - p > 1e-4) { const Q = [[x, p, c], [x, p, a], [x, q, a], [x, q, c]]; b.quad(...(s > 0 ? Q : Q.reverse()), col); } }
}
const ram = (b, s, [z0, z1, y0, y1], x, t, d, col) => { const zc = (z0 + z1) / 2, yc = (y0 + y1) / 2; b.box(s * x, y0, zc, d, t, z1 - z0 + t, col).box(s * x, y1, zc, d, t, z1 - z0 + t, col).box(s * x, yc, z0, d, y1 - y0, t, col).box(s * x, yc, z1, d, y1 - y0, t, col); };

/** vonkajšok: vráti { telo, sklo } ako geometrie; L, P = okná na ľavej (−x) a pravej strane */
/** moderný náter: sivý spodok, biely pás, červená okolo okien; prvá trieda má žltú linku */
export const NOVY = [[0.96, 1.1, 0x8d9294], [1.1, 1.9, 0xe9ebea], [1.9, 3.34, 0xc4161c]], NOVY1 = [...NOVY.slice(0, 2), [1.9, 3.2, 0xc4161c], [3.2, 3.29, 0xf0c81e], [3.29, 3.34, 0xc4161c]];
/** celo = farba čiel, dvereF = farba dverí, linka = zlatá linka pod oknami, cire = [strana, koniec] bez mliečneho okna, mriezka = [strana, z, y] vetracia mriežka, anteny = hladká strecha bez klimatizačných jednotiek, nastup(b, sklo, s) = vlastné dvere, keď nie sú na koncoch vozňa; okno môže mať piaty údaj: výšku priečky od vrchu, 0 = pevné okno */
export function skrina({ L, P, pas, batoz, novy, d = 0, celo = 0x8e1116, dvereF, linka = !novy, cire = [], mriezka, nastup, anteny, dv, znak }) {
  const DV = dv || dvere(novy ? 'posuv' : 'zalam', d), K_ = KON + d, b = new Builder(), gl = new Builder(), N = 12, ob = [], pasy = pas || [[0.96, 1.92, R], [1.92, 3.12, CR], [3.12, 3.34, R]];
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI; ob.push([Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.62 * HW, 3.34 + Math.sin(a) ** 0.72 * 0.7]); }
  for (let i = 0; i < N; i++) { const [x0, y0] = ob[i], [x1, y1] = ob[i + 1]; b.quad([x0, y0, K_], [x0, y0, -K_], [x1, y1, -K_], [x1, y1, K_], novy ? 0xb4b9ba : i === 0 || i === N - 1 ? 0x6f7578 : GY); }
  for (const [s, W] of [[-1, L], [1, P]]) {
    stena(b, s * HW, s, -K_, K_, pasy, [...W, ...otvory(DV, 1.2)]); for (const h of W) { ram(b, s, h, HW, 0.045, 0.04, OC); const x = s * (HW - 0.012), Q = [[x, h[2], h[1]], [x, h[2], h[0]], [x, h[3], h[0]], [x, h[3], h[1]]]; gl.quad(...(s > 0 ? Q : Q.reverse()), 0x1b2a30); if (h[1] - h[0] > 1 && h[4] !== 0) b.box(s * HW, h[3] - (h[4] || 0.26), (h[0] + h[1]) / 2, 0.03, 0.025, h[1] - h[0], OC); }
    if (nastup) nastup(b, gl, s); else for (const e of [-1, 1]) { const z = e * (11.2 + d); for (const k of novy ? [e * 0.52] : [-0.52, 0.52]) b.rod([s * 1.46, 1.45, z + k], [s * 1.46, 2.75, z + k], 0.015, OC); for (const [y, x] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * x, y, z, 0.26, 0.035, 0.76, DK); b.box(s * 1.25, 0.72, z - 0.38, 0.1, 0.5, 0.02, DK).box(s * 1.25, 0.72, z + 0.38, 0.1, 0.5, 0.02, DK); if (!cire.some((c) => c[0] === s && c[1] === e)) { b.box(s * (HW + 0.004), 2.5, e * (9.95 + d), 0.01, 0.62, 0.5, 0xc7d0d2); ram(b, s, [e * (9.95 + d) - 0.25, e * (9.95 + d) + 0.25, 2.19, 2.81], HW, 0.035, 0.03, OC); }
    }
    if (znak) znak(b, s); dvereVon(b, s, { ...DV, pasyN: pasy }, dvereF ? [[0, 9, dvereF]] : pasy, linka); if (linka) { const Z = [-K_, ...DV.z.flatMap((z) => [z - HD[DV.typ] - 0.015, z + HD[DV.typ] + 0.015]), K_]; for (let i = 0; i < Z.length; i += 2) b.box(s * (HW + 0.004), 1.92, (Z[i] + Z[i + 1]) / 2, 0.012, 0.025, Z[i + 1] - Z[i], 0xd8b45a); } b.box(s * 1.355, 0.93, 0, 0.1, 0.1, 2 * K_, DK);
  }
  for (const batozS of [batoz || []].flat()) for (const s of [-1, 1]) { b.box(s * (HW + 0.02), 2.16, batozS, 0.05, 2.1, 1.9, 0xdcd3ba); for (let i = -4; i <= 4; i++) b.box(s * (HW + 0.05), 2.16, batozS + i * 0.21, 0.015, 2.0, 0.03, 0xb9b199); b.box(s * (HW + 0.05), 3.24, batozS - 0.6, 0.05, 0.05, 3.4, DK).box(s * (HW + 0.05), 2.1, batozS + 0.8, 0.05, 0.3, 0.04, OC); }
  for (const e of [-1, 1]) { // čelá, mechy, nárazníky
    const c = [0, 2.2, e * K_], pr = [[HW, 0.96], [HW, 3.34], ...ob, [-HW, 3.34], [-HW, 0.96]]; for (let i = 0; i < pr.length; i++) { const p = pr[i], q = pr[(i + 1) % pr.length], A = [c, [p[0], p[1], e * K_], [q[0], q[1], e * K_]]; b.tri(...(e > 0 ? A : [A[0], A[2], A[1]]), celo); }
    if (anteny) for (const s of [-1, 1]) b.box(s * 0.918, 1.45, e * (K_ + 0.003), 0.976, 0.98, 0.006, pasy[1][2]); /* biely spodok čela */
    b.box(0, 2.32, e * (K_ + 0.005), 0.86, 2.02, 0.03, 0x4b5154).box(0, 2.6, e * (K_ + 0.025), 0.42, 0.8, 0.02, 0x12181b); for (const s of [-1, 1]) { b.rod([s * 0.56, 1.3, e * (K_ + 0.17)], [s * 0.56, 3.3, e * (K_ + 0.17)], 0.15, RUB, 12); b.rod([s * 0.875, 1.05, e * (K_ - 0.1)], [s * 0.875, 1.05, e * (12.18 + d)], 0.09, DK, 12).rod([s * 0.875, 1.05, e * (12.18 + d)], [s * 0.875, 1.05, e * (12.24 + d)], 0.24, 0x3b4043, 18); b.box(s * 1.2, 1.45, e * (K_ + 0.02), 0.16, 0.16, 0.05, 0x7a0c0c); }
    b.rod([-0.56, 3.38, e * (K_ + 0.17)], [0.56, 3.38, e * (K_ + 0.17)], 0.15, RUB, 12).rod([0, 1.0, e * K_], [0, 0.95, e * (12.34 + d)], 0.05, DK, 8).rod([0, 1.0, e * (12.3 + d)], [0, 0.6, e * (12.26 + d)], 0.04, DK, 8); for (const s of [-0.38, 0.38]) b.rod([s, 0.98, e * (12.0 + d)], [s * 0.9, 0.62, e * (12.2 + d)], 0.028, RUB, 6);
  }
  if (mriezka) { const [s, z, y] = mriezka; b.box(s * (HW + 0.004), y, z, 0.01, 0.56, 0.6, 0x2c3a30); for (let i = 0; i < 9; i++) b.box(s * (HW + 0.012), y - 0.24 + i * 0.06, z, 0.012, 0.018, 0.58, pasy[0][2]); }
  b.quad([-1.36, 0.96, -K_], [1.36, 0.96, -K_], [1.36, 0.96, K_], [-1.36, 0.96, K_], DK); // spodok a skrine pod podlahou
  for (const [x, z, w, h, d, c] of [[-0.85, -3.2, 0.7, 0.5, 2.2, 0x3a3f42], [0.85, -2.6, 0.7, 0.45, 1.5, 0x33383a], [0.8, 1.1, 0.75, 0.5, 2.0, 0x3a3f42], [-0.85, 1.6, 0.7, 0.4, 1.6, 0x2e3335]]) b.box(x, 0.93 - h / 2, z, w, h, d, c); b.rod([0, 0.62, 3.2], [0, 0.62, 5.2], 0.2, 0x4a5053, 14).rod([-0.4, 0.55, -5.2], [-0.4, 0.55, -4.4], 0.17, 0x4a5053, 14);
  if (novy) { if (anteny) for (const z of [-7.4, 7.4]) b.box(0, 4.05, z, 0.3, 0.05, 0.5, 0x8d9294).rod([0, 4.07, z], [0, 4.13, z], 0.14, 0xe6e8e8, 20); /* hladká strecha, len antény */ else for (const z of [-8.6 - d, 8.6 + d]) { b.box(0, 4.04, z, 1.5, 0.16, 2.4, 0xb4b9ba); for (const k of [-0.6, 0.6]) b.rod([0, 4.1, z + k], [0, 4.135, z + k], 0.36, 0x3a3f42, 22).rod([0, 4.13, z + k], [0, 4.14, z + k], 0.12, 0x8d9394, 12); } for (const s of [-1, 1]) { b.box(s * 1.28, 0.66, -0.4, 0.06, 0.5, 6.6, 0x7d8385); for (const z of [-2.6, -1.0, 0.6, 2.0]) b.box(s * 1.315, 0.66, z, 0.012, 0.36, 1.1, 0x5f6567); } } else for (const z of [-9.9 - d, -5, 0, 5, 9.9 + d]) b.box(0, 4.06, z, 0.5, 0.1, 0.42, 0x6f7578);
  return { telo: pohybDveri(b.build(), b), sklo: gl.build(), dvere: { typ: DV.typ, nakl: DV.nakl, bat: DV.bat, pasyN: pasy, pasy: dvereF ? [[0, 9, dvereF]] : pasy, linka } };
}

let PG = null; const PM = [0.75, 0.5].map((r) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: r, metalness: 0.25 }));
export function podvozok() {
  if (!PG) { const f = new Builder(), w = new Builder(), C = 0x3c4245;
    for (const s of [-1, 1]) { f.box(s * 1.0, 0.6, 0, 0.13, 0.17, 3.3, C).box(s * 1.0, 0.45, 0, 0.17, 0.2, 0.9, C); for (const z of [-1.3, 1.3]) { f.box(s * 1.03, 0.46, z, 0.2, 0.25, 0.3, 0x2d3234).rod([s * 1.12, 0.46, z], [s * 1.16, 0.46, z], 0.1, 0x8a8f91, 12); for (const k of [-0.27, 0.27]) for (let i = 0; i < 4; i++) f.rod([s * 1.03, 0.46 + i * 0.05, z + k], [s * 1.03, 0.49 + i * 0.05, z + k], 0.07, i % 2 ? 0x777d80 : 0x555b5e, 8); } for (let i = 0; i < 6; i++) f.rod([s * 1.03, 0.42 + i * 0.075, 0], [s * 1.03, 0.465 + i * 0.075, 0], 0.13, i % 2 ? 0x7f8588 : 0x5a6063, 12); }
    f.box(0, 0.62, 0, 2.0, 0.2, 0.5, C); for (const z of [-1.62, 1.62]) f.box(0, 0.6, z, 2.0, 0.12, 0.1, C);
    for (const s of [-1, 1]) w.rod([s * 0.69, 0, 0], [s * 0.82, 0, 0], 0.46, 0x86827c, 28).rod([s * 0.675, 0, 0], [s * 0.69, 0, 0], 0.488, 0x9a9da0, 28).rod([s * 0.82, 0, 0], [s * 0.825, 0, 0], 0.38, 0x3a3633, 24).rod([s * 0.825, 0, 0], [s * 0.86, 0, 0], 0.12, 0x6d6862, 12); w.rod([-0.7, 0, 0], [0.7, 0, 0], 0.08, 0x4a4541, 8); for (const s of [-0.3, 0.3]) w.rod([s - 0.05, 0, 0], [s + 0.05, 0, 0], 0.3, 0x8f9291, 20); PG = [f.build(), w.build()]; }
  const B = new THREE.Group(), m = new THREE.Mesh(PG[0], PM[0]); m.castShadow = true; B.add(m); B.userData.wheels = [-1.3, 1.3].map((z) => { const q = new THREE.Mesh(PG[1], PM[1]); q.position.set(0, 0.46, z); q.castShadow = true; B.add(q); return q; }); return B;
}

/** jedno dvojkolesie pre dvojnápravové vozidlá */
export function naprava() { podvozok(); const B = new THREE.Group(), q = new THREE.Mesh(PG[1], PM[1]); q.position.y = 0.46; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B; }

/** kabínky WC vozňa podľa zad: { x = stena do uličky, s = +1, keď je ulička vpravo od nej, h = hĺbka, z = stred } */
export const kabinky = (zad, d = 0) => [-1, 1].flatMap((e, q) => [[-IW, zad[q][0]], [zad[q][1], IW]].filter(([a, c]) => c - a > 0.6).map(([a, c]) => ({ x: a < -1 ? c : a, s: a < -1 ? 1 : -1, h: c - a, z: e * (9.95 + d) })));
/** kabínka WC: steny s otvorom na dvere, misa, umývadlo a zrkadlo; dvere sú zvlášť (dvereWC) */
export function wc(b, x0, x1, zm) {
  const s = x0 < -1 ? 1 : -1, xi = s > 0 ? x1 : x0, xo = s > 0 ? x0 : x1, xc = (x0 + x1) / 2, w = x1 - x0, ST = 0xd9d2bf, BI = 0xe6e9e8, NE = 0xb4bbbe; if (w < 0.6) { b.box(xc, 2.34, zm, w, 2.2, 1.2, ST); return; }
  for (const k of [-1, 1]) b.box(xc, 2.34, zm + k * 0.58, w, 2.2, 0.04, ST).box(xc, 2.34, zm + k * 0.556, w - 0.05, 2.2, 0.008, BI).box(xi - s * 0.02, 2.34, zm + k * 0.455, 0.04, 2.2, 0.29, ST); b.box(xi - s * 0.02, 3.335, zm, 0.04, 0.21, 0.62, ST).box(xo + s * 0.03, 2.34, zm, 0.02, 2.2, 1.12, BI).box(xc, F + 0.008, zm, w - 0.04, 0.012, 1.12, 0x59646a).box(xc, 3.43, zm, 0.22, 0.02, 0.34, 0xfff8e6);
  const tx = xo + s * 0.34, tz = zm - 0.3; b.rod([tx, F, tz], [tx, F + 0.38, tz], 0.13, NE, 16).rod([tx, F + 0.36, tz], [tx, F + 0.42, tz], 0.2, NE, 20).rod([tx, F + 0.42, tz], [tx, F + 0.44, tz], 0.205, 0x2b2f32, 20).rod([tx, F + 0.435, tz], [tx, F + 0.445, tz], 0.12, 0x101213, 16).box(xo + s * 0.1, F + 0.72, tz, 0.12, 0.5, 0.42, BI).box(xo + s * 0.165, F + 0.86, tz, 0.012, 0.06, 0.1, OC).box(tx + s * 0.12, F + 0.7, zm - 0.53, 0.14, 0.13, 0.06, 0xf6f6f2);
  const sz = zm + 0.44, sx = xo + s * 0.16; b.box(sx, F + 0.42, sz, 0.24, 0.72, 0.22, 0xc3c8c9).box(sx + s * 0.01, F + 0.82, sz, 0.3, 0.08, 0.26, 0xd5dadb).box(sx + s * 0.02, F + 0.863, sz, 0.2, 0.006, 0.17, 0x8e9699).rod([xo + s * 0.06, F + 0.86, sz], [xo + s * 0.06, F + 1.0, sz], 0.012, OC, 8).rod([xo + s * 0.06, F + 1.0, sz], [xo + s * 0.15, F + 0.98, sz], 0.011, OC, 8).box(xo + s * 0.045, F + 1.42, sz - 0.04, 0.012, 0.6, 0.3, 0xa9bec7).box(xo + s * 0.05, F + 1.05, sz - 0.2, 0.06, 0.16, 0.08, 0xf2f2ec);
}
/** krídlo dverí WC: záves je v počiatku, krídlo ide do −z */
export function dvereWC() { const b = new Builder(); b.box(0, 2.25, -0.31, 0.03, 1.95, 0.61, 0xb9a57f); for (const s of [-1, 1]) { b.box(s * 0.03, 2.2, -0.53, 0.03, 0.03, 0.1, OC).box(s * 0.018, 2.95, -0.31, 0.008, 0.14, 0.24, 0x2459a6); const P = (u, y) => [s * 0.024, 2.95 + y, -0.31 - s * u], c = (...B) => { for (let i = 1; i < B.length; i++) b.rod(P(...B[i - 1]), P(...B[i]), 0.007, 0xffffff, 5); }; c([-0.095, 0.045], [-0.075, -0.045], [-0.05, 0.03], [-0.025, -0.045], [-0.005, 0.045]); c([0.09, 0.035], [0.06, 0.047], [0.03, 0.03], [0.025, 0], [0.03, -0.03], [0.06, -0.047], [0.09, -0.035]); } return b.build(); }
/** Doplnky podrobného vnútra (PC a PC Ultra), idú do b.det a kreslia sa len zvnútra: hliníkové lišty okolo okien, priečka a kľučky polospúšťacieho okna (vetr),
 *  lišty medzi oknami s vešiakom, mriežka kúrenia, lišty stropu, rámy lámp s vetracími mriežkami (lampy = [x, od, po]) a záchranná brzda pri čele. */
export function doplnky(b, { L, P, d = 0, stred, vetr, lampy }) {
  const D = b.det, Z = KON + d - 0.04, AL = 0xb4b8b6, AL2 = 0x9da2a1, TM = 0x2a2d2f, dl = 18.6 + 2 * d;
  for (const [s, W] of [[-1, L], [1, P]]) {
    const V = W.filter((h) => h[1] - h[0] > 1 && !h[5]).sort((a, c) => a[0] - c[0]);
    for (const h of V) { const zc = (h[0] + h[1]) / 2, w = h[1] - h[0]; ram(D, s, [h[0] - 0.045, h[1] + 0.045, h[2] - 0.045, h[3] + 0.045], IW - 0.005, 0.024, 0.012, AL);
      for (const a of [0, 1]) for (const c of [2, 3]) D.rod([s * (IW - 0.012), h[c] + (c > 2 ? 0.045 : -0.045), h[a] + (a ? 0.045 : -0.045)], [s * (IW - 0.02), h[c] + (c > 2 ? 0.045 : -0.045), h[a] + (a ? 0.045 : -0.045)], 0.007, 0x6d7273, 6); // skrutky v rohoch
      if (vetr) { const y = h[3] - 0.3; D.box(s * (IW + 0.018), y, zc, 0.03, 0.03, w, AL).box(s * (IW + 0.004), y - 0.03, zc, 0.012, 0.014, w - 0.1, 0x1b1d1e); for (const k of [-1, 1]) D.box(s * (IW - 0.004), y + 0.006, zc + k * w * 0.3, 0.03, 0.03, 0.1, TM).box(s * (IW - 0.02), y + 0.006, zc + k * w * 0.3, 0.012, 0.018, 0.13, AL2); } }
    for (let i = 1; i < V.length; i++) { const z = (V[i - 1][1] + V[i][0]) / 2; if (V[i][0] - V[i - 1][1] > 0.9) continue; D.box(s * (IW - 0.003), 2.55, z, 0.006, 1.3, 0.028, AL2).box(s * (IW - 0.018), 2.78, z, 0.03, 0.06, 0.03, AL).rod([s * (IW - 0.03), 2.765, z], [s * (IW - 0.06), 2.79, z], 0.009, AL, 6).rod([s * (IW - 0.06), 2.79, z], [s * (IW - 0.06), 2.82, z], 0.011, AL, 6); }
    if (!stred) { for (let i = 0; i < 3; i++) D.box(s * (IW - 0.047), F + 0.045 + i * 0.045, 0, 0.006, 0.014, dl, 0x868b8c); D.box(s * (IW - 0.004), 1.9, 0, 0.008, 0.026, dl, AL).box(s * (IW - 0.05), F + 0.172, 0, 0.012, 0.008, dl, AL2); }
  }
  for (const [x, y] of [[-1.12, 3.4], [-0.6, STROP], [0.6, STROP], [1.12, 3.4]]) D.box(x, y - 0.003, 0, 0.022, 0.008, 2 * Z - 1.4, 0xd2d1c8);
  if (lampy) { const [xs, od, po] = lampy; for (const x of xs) for (let z = od; z <= po + 0.01; z += 1.86) { for (const k of [-1, 1]) D.box(x + k * 0.078, STROP - 0.022, z, 0.014, 0.034, 1.25, 0xd6d5cc).box(x, STROP - 0.022, z + k * 0.615, 0.17, 0.034, 0.02, 0xd6d5cc); for (let i = -2; i <= 2; i++) D.box(x, STROP - 0.047, z + i * 0.24, 0.142, 0.004, 0.006, 0xc9c4b2); // rebrá krytu
      if (z + 1.86 <= po + 0.01) { const m = z + 0.93; D.box(x, STROP - 0.005, m, 0.2, 0.008, 0.36, 0xd6d5cc); for (let i = 0; i < 6; i++) D.box(x, STROP - 0.011, m - 0.125 + i * 0.05, 0.16, 0.006, 0.022, 0x33373a); } } }
  if (!stred) for (const e of [-1, 1]) { const z = e * (Z - 0.045); D.box(0.78, 2.92, z, 0.11, 0.15, 0.04, 0xc4261d).box(0.78, 2.86, z - e * 0.03, 0.05, 0.05, 0.03, 0x1d1f21).box(0.78, 2.77, z + e * 0.012, 0.16, 0.055, 0.008, 0xf1efe6).box(0.78, 2.77, z + e * 0.007, 0.12, 0.014, 0.008, 0xc4261d); }
}
/** vnútorný plášť: podlaha, strop, steny s oknami, predstavky, záchody. zad = [ľavý blok po x, pravý blok od x] vpredu a vzadu */
export function vnutro({ L, P, zad, steny = 0xe2dccb, spodok = 0x9c8b6e, podlaha = 0x5b5f62, koberec = 0x6b2a2e, zaves = 0x9a2f2a, d = 0, stred, dv, vetr, lampy }) { // stred = nástupy nie sú na koncoch, rozdelenie si kreslí vozeň sám
  const Z = KON + d - 0.04, b = new Makke(); b.quad([-IW, F, Z], [IW, F, Z], [IW, F, -Z], [-IW, F, -Z], podlaha); if (koberec) b.box(koberec[1] ?? 0, F + 0.004, 0, 0.56, 0.008, 18.5 + 2 * d, koberec[0] ?? koberec);
  const st = [[-IW, 3.2], [-1.12, 3.4], [-0.6, STROP], [0.6, STROP], [1.12, 3.4], [IW, 3.2]]; for (let i = 1; i < st.length; i++) b.quad([st[i - 1][0], st[i - 1][1], -Z], [st[i][0], st[i][1], -Z], [st[i][0], st[i][1], Z], [st[i - 1][0], st[i - 1][1], Z], 0xefece2);
  for (const [s, W] of [[-1, L], [1, P]]) { stena(b, s * IW, -s, -Z, Z, [[F, 1.9, spodok], [1.9, 3.2, steny]], [...W, ...otvory(dv || dvere('posuv', d), F)]); ramDveri(b, s, dv || dvere('posuv', d), F); for (const h of W) { ram(b, s, h, 1.372, 0.03, 0.075, RUB); if (h[1] - h[0] > 1) { b.box(s * (IW - 0.03), h[2] - 0.02, (h[0] + h[1]) / 2, 0.09, 0.03, h[1] - h[0] + 0.1, OC); if (zaves && !h[5]) for (const k of [0, 1]) for (let i = 0; i < 4; i++) b.box(s * (IW - 0.038 - (i % 2) * 0.012), (h[2] + h[3]) / 2 + 0.03, h[k] + (k ? -1 : 1) * (0.02 + i * 0.035), 0.012, h[3] - h[2] + 0.1, 0.036, i % 2 ? zaves : new THREE.Color(zaves).multiplyScalar(0.8).getHex()); b.rod([s * (IW - 0.04), h[3] + 0.09, h[0] - 0.05], [s * (IW - 0.04), h[3] + 0.09, h[1] + 0.05], 0.009, OC); } } if (!stred) b.box(s * (IW - 0.02), F + 0.09, 0, 0.05, 0.16, 18.6 + 2 * d, 0x4a4d4f); }
  [-1, 1].forEach((e, q) => { const [a, c] = zad[q], z0 = 9.35 + d, z1 = 10.55 + d, zm = e * (z0 + z1) / 2;
    // čelná stena s otvorom do prechodu, mech a plošinka medzi vozňami
    for (const s of [-1, 1]) b.box(s * 0.88, 2.35, e * (Z - 0.02), 0.94, 2.24, 0.03, 0xd9d4c4).box(s * 0.43, 2.27, e * (Z - 0.03), 0.05, 2.08, 0.06, 0x8f9695).box(s * 0.46, 2.27, e * (12.13 + d), 0.05, 2.1, 0.4, 0x1d1f21).box(s * 0.445, 2.27, e * (12.02 + d), 0.05, 2.06, 0.03, 0x34383a).box(s * 0.445, 2.27, e * (12.14 + d), 0.05, 2.06, 0.03, 0x34383a).box(s * 0.445, 2.27, e * (12.26 + d), 0.05, 2.06, 0.03, 0x34383a);
    b.box(0, 3.38, e * (Z - 0.02), 0.9, 0.18, 0.03, 0xd9d4c4).box(0, 3.29, e * (Z - 0.03), 0.9, 0.05, 0.06, 0x8f9695).box(0, 3.33, e * (12.13 + d), 0.96, 0.06, 0.4, 0x1d1f21).box(0, F - 0.02, e * (12.1 + d), 0.92, 0.05, 0.46, 0x6d7375); for (let i = 0; i < 5; i++) b.box(0, F + 0.008, e * (11.95 + d + i * 0.075), 0.8, 0.006, 0.02, 0x8d9496);
    if (stred) return;
    for (const [x0, x1] of [[-IW, a], [c, IW]]) { if (x1 - x0 < 0.1) continue; wc(b, x0, x1, zm); }
    for (const z of [z0, z1]) { b.box((Math.max(-IW, a) + Math.min(IW, c)) / 2, 3.38, e * z, c - a, 0.12, 0.05, 0x8f9695); for (const x of [a, c]) if (Math.abs(x) < 1.3) b.box(x, 2.3, e * z, 0.04, 2.1, 0.07, 0x8f9695); }
    for (const s of [-1, 1]) b.box(s * 1.05, F + 0.006, e * (11.2 + d), 0.5, 0.012, 0.7, 0x3b3f41); b.box(-0.9, 1.75, e * (Z - 0.14), 0.4, 0.9, 0.2, 0x7f8786); b.rod([1.1, 1.5, e * (Z - 0.1)], [1.1, 1.95, e * (Z - 0.1)], 0.07, 0xc4261d, 12); });
  doplnky(b, { L, P, d, stred, vetr, lampy }); return b;
}
/** krídlo posuvných dverí so sklom; stred x = 0 */
export function kridlo(w) {
  const b = new Builder(), C = 0x9ba3a4, H = 2.04, y = F + H / 2; b.box(0, F + 0.42, 0, w, 0.84, 0.028, C).box(0, F + 0.42, 0.016, w - 0.2, 0.6, 0.006, 0x868e8f).box(0, F + 0.42, -0.016, w - 0.2, 0.6, 0.006, 0x868e8f).box(0, F + H - 0.09, 0, w, 0.18, 0.028, C); for (const s of [-1, 1]) b.box(s * (w / 2 - 0.06), y, 0, 0.12, H, 0.028, C).box(s * (w / 2 - 0.125), F + 1.35, 0, 0.014, 1.02, 0.034, 0x26292b); b.box(0, F + 0.85, 0, w - 0.24, 0.014, 0.034, 0x26292b).box(0, F + H - 0.19, 0, w - 0.24, 0.014, 0.034, 0x26292b); for (const s of [-1, 1]) b.box(w / 2 - 0.07, F + 1.0, s * 0.03, 0.03, 0.26, 0.03, OC); return b.build();
}
export function svetla(xs, od = -9, po = 9, d = 0, konce = [-11.2 - d, 11.2 + d]) { const b = new Builder(); for (const x of xs) for (let z = od; z <= po + 0.01; z += 1.86) b.box(x, STROP - 0.03, z, 0.14, 0.03, 1.2, 0xfff3d6); for (const z of konce) b.box(0, STROP - 0.03, z, 0.3, 0.03, 0.3, 0xfff3d6); return b.build(); }

/** sedadlo: d = +1 pozerá smerom +z, −1 smerom −z */
export function sedadlo(b, x, z, d, col, w = 0.47, oper = true) {
  const c2 = new THREE.Color(col).multiplyScalar(0.78).getHex(); b.box(x, F + 0.4, z + d * 0.02, w, 0.13, 0.47, col).box(x, F + 0.29, z, w - 0.04, 0.1, 0.42, 0x33383a).box(x, F + 0.8, z - d * 0.25, w, 0.74, 0.1, col, 0, -d * 0.13).box(x, F + 1.2, z - d * 0.29, w * 0.72, 0.16, 0.09, c2, 0, -d * 0.13).box(x, F + 1.22, z - d * 0.245, w * 0.66, 0.13, 0.01, 0xece7da, 0, -d * 0.13).box(x, F + 0.12, z - d * 0.05, 0.08, 0.24, 0.3, 0x55595b); if (oper) for (const s of [-1, 1]) b.box(x + s * (w / 2 + 0.005), F + 0.64, z + d * 0.02, 0.035, 0.04, 0.34, 0x26292b);
}
/** polica s batožinou nad oknami */
export function polica(b, s, z0, z1, r, hust = 0.6, BOD = [0x7a2a24, 0x2c4f70, 0x37553a, 0x33302e, 0x8a6a3a, 0x5a5f66]) {
  const x = s * 1.1; for (const k of [-0.16, -0.05, 0.06, 0.17]) b.rod([x + k, 3.06, z0], [x + k, 3.06, z1], 0.01, OC, 5); for (let z = z0; z <= z1 + 0.01; z += (z1 - z0) / Math.max(1, Math.round((z1 - z0) / 1.86))) b.box(x, 3.05, z, 0.46, 0.03, 0.025, 0x7d8385); for (const z of [z0, z1]) b.rod([x - 0.17, 3.06, z], [x + 0.18, 3.06, z], 0.01, OC, 5);
  for (let z = z0 + 0.35; z < z1 - 0.3; z += 0.62) if (r() < hust) { const h = 0.17 + r() * 0.08, c = BOD[r() * BOD.length | 0]; b.kufor(x, 3.07 + h / 2, z, 0.32, h, 0.38 + r() * 0.16, c, (r() - 0.5) * 0.2); }
}
export { Builder, R, CR, OC, RUB };
