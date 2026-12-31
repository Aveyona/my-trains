// Točne pri depách: kruhová jama s otočným mostom. Miesto, priemer a koľaje okolo sú skutočné (assets/tocne.json, vytvára tools/tocne.py z OpenStreetMap), vzhľad mosta je všeobecný.
// Most sa otáča v src/tocne.js cez m.most. Osi: u = na východ, v = na juh, y = 0 temeno koľajnice.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import TOCNE from '../../../assets/tocne.json';

const DNO = -1.5, BET = 0xa8a399, KAM = 0x8f887b, TB = 0x8a867d, OC = 0x5d6f63, TO = 0x3f4b45, KOL = 0x9a9187, DR = 0x7b6750, ZL = 0xe0b020, CI = 0xb3262b;
const MOST = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.15 });

function tocna(t, i) {
  const m = { nazov: 'Točňa ' + t.s + (TOCNE.filter((q) => q.s === t.s).length > 1 ? ' ' + (TOCNE.slice(0, i + 1).filter((q) => q.s === t.s).length) : ''), stanica: t.s, tocna: i, druh: 'tocna', p: t.p, os: [1, 0], podlazia: 1, casti: [], stred: [0, 0], obrys: [[0, 0]], oblast: true };
  /** false = koľaje okolo ešte nie sú načítané */
  m.priprav = (net) => {
    const T = net.toc.get(i); if (!T) return false; m.T = T; m.nm = T.y + net.raw.h0; const R = T.r; m.obrys = [...Array(24)].map((_, k) => [Math.cos(k / 12 * Math.PI) * (R + 0.6), Math.sin(k / 12 * Math.PI) * (R + 0.6)]);
m.kruh = [R + 1.7, DNO - 0.3]; return true;
  };
  m.postav = () => postav(m); return m;
}

export function postav(m) {
  const { r: R, u, K } = m.T, G = new THREE.Group(), b = new Builder(), n = 48, bod = (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r], pas = (r0, y0, r1, y1, col) => { for (let k = 0; k < n; k++) { const a = k / n * 2 * Math.PI, c = (k + 1) / n * 2 * Math.PI; b.quad(bod(a, r0, y0), bod(a, r1, y1), bod(c, r1, y1), bod(c, r0, y0), col); b.quad(bod(a, r0, y0), bod(c, r0, y0), bod(c, r1, y1), bod(a, r1, y1), col); } };
  pas(0.01, DNO, R + 0.02, DNO, TB); pas(R + 0.02, DNO, R + 0.02, -0.17, BET); pas(R + 0.02, -0.17, R + 0.55, -0.17, 0xbab5aa); pas(R + 0.55, -0.17, R + 0.55, -0.42, BET); pas(R + 0.55, -0.42, R + 3, -0.5, KAM); pas(R + 3, -0.5, R + 3.6, -1.2, KAM); // dno, stena a veniec jamy
  pas(R - 0.62, DNO + 0.16, R - 0.55, DNO + 0.16, KOL); pas(R - 0.62, DNO, R - 0.62, DNO + 0.16, 0x5c4636); pas(R - 0.55, DNO + 0.16, R - 0.55, DNO, 0x5c4636); // kruhová koľajnica pre kolesá mosta
  for (let k = 0; k < 40; k++) { const a = k / 40 * 2 * Math.PI; b.box(Math.cos(a) * (R - 0.58), DNO + 0.03, Math.sin(a) * (R - 0.58), 0.9, 0.08, 0.22, DR, -a); } b.rod([0, DNO, 0], [0, DNO + 0.55, 0], 1.05, BET, 20).rod([0, DNO + 0.5, 0], [0, -0.8, 0], 0.5, TO, 16);
  for (const { u: a } of K) for (const e of [-1, 1]) { const c = Math.cos(a), s = Math.sin(a); b.box(c * (R + 0.3) - s * e * 0.7525, -0.07, s * (R + 0.3) + c * e * 0.7525, 0.6, 0.14, 0.07, KOL, -a); } // koľajnice na venci
  const q = new Builder(), L = 2 * R - 0.12, H = L / 2; for (const e of [-1, 1]) { // most pozdĺž osi x
    q.box(0, -0.07, e * 0.7525, L, 0.14, 0.07, KOL).box(0, -0.62, e * 0.95, L - 0.3, 0.78, 0.06, OC).box(0, -0.25, e * 0.95, L - 0.3, 0.05, 0.34, OC).box(0, -1.0, e * 0.95, L - 0.3, 0.05, 0.34, OC); for (let x = -H + 0.8; x < H - 0.4; x += 1.45) q.box(x, -0.62, e * 1.03, 0.06, 0.74, 0.12, TO);
    q.box(0, -0.2, e * 1.72, L - 0.1, 0.07, 1.25, 0x6f7470).box(0, -0.3, e * 2.3, L - 0.1, 0.16, 0.07, OC); for (let x = -H + 0.1; x <= H; x += (L - 0.2) / Math.round(L / 2)) q.rod([x, -0.2, e * 2.28], [x, 0.88, e * 2.28], 0.028, ZL, 5); for (const y of [0.42, 0.88]) q.rod([-H + 0.1, y, e * 2.28], [H - 0.1, y, e * 2.28], 0.026, ZL, 5);
    for (const g of [-1, 1]) { q.rod([g * (R - 0.585), DNO + 0.5, e * 1.0 - 0.1], [g * (R - 0.585), DNO + 0.5, e * 1.0 + 0.1], 0.34, 0x6a6e70, 18).box(g * (R - 0.585), -0.98, e * 1.0, 0.5, 0.3, 0.4, TO); for (let k = 0; k < 4; k++) q.box(g * (H - 0.12), -0.15, e * (1.2 + k * 0.3), 0.22, 0.04, 0.28, k % 2 ? 0x1c1c1c : ZL); }
  } for (let x = -H + 0.35; x < H - 0.2; x += 0.6) q.box(x, -0.19, 0, 0.24, 0.1, 2.1, DR); q.box(0, -1.05, 0, 1.6, 0.35, 1.9, TO);
  { const x = H - 2.1, z = 3.1; q.box(x, -0.28, z, 1.9, 0.14, 1.75, OC).box(x, 0.35, z, 1.7, 1.1, 1.5, 0xd8d2bd).box(x, 1.3, z, 1.62, 0.85, 1.42, 0x39505a).box(x, 1.98, z, 2, 0.14, 1.8, 0x6a3b32); for (const g of [-0.81, 0.81]) for (const e of [-0.71, 0.71]) q.box(x + g, 1.3, z + e, 0.1, 0.85, 0.1, 0xd8d2bd); q.box(x - 1.4, -0.05, 2.75, 0.5, 0.55, 0.6, 0x3a6ea5).rod([x, 2.05, z], [x, 2.35, z], 0.09, ZL, 8); } // búdka obsluhy a motor
  for (const g of [-1, 1]) q.rod([g * (H - 0.9), -0.2, 1.45], [g * (H - 0.9), 0.75, 1.3], 0.03, CI, 6).box(g * (H - 0.9), 0.78, 1.29, 0.1, 0.12, 0.1, CI); // páky závor
  const M = (m.most = new THREE.Group()), e = new THREE.Mesh(q.build(), MOST); e.castShadow = e.receiveShadow = true; M.add(e); M.rotation.y = -u; G.add(M);
  return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla: [] };
}

export const TOCNE_STAVBY = TOCNE.map(tocna);
