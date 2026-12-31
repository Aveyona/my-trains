// Sklad dreva s vlečkou v Považskej Bystrici (medzi stanicou a Váhom): kopy guľatiny okolo dvoch koľají, dlhá hala s kanceláriou, spevnený dvor a stožiar so svetlami.
// Polohy kôp sú z leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), zem z laserového merania (© ÚGKK SR, CC BY 4.0), vyrába ich tools/sklad-dreva-pb.py.
// Hala: pôdorys a farby strechy zo snímky, výška strechy z laserového merania. Odhad: brány, okná a farba stien, výška kôp, výška stožiara a farba dvora.
import * as THREE from 'three';
import { D } from './udaje-sklad-dreva-pb.js';
import { drevo } from './mondi-areal.js';
import { novy, kv } from './svit-areal.js';

/** všetky kopy v dvoch sieťach (kôra, čelá kmeňov); kopa sa hore zužuje, preto nie je kváder; [u, v, dĺžka radu, dĺžka kmeňov, smer, výška] */
export function kopy(K) {
  const V = [[], []], T = [[], []], KM = 3.4; // jeden obrázok čiel = 10 kmeňov na 3,4 m
  const stvor = (s, [a, b, c, d], uv) => { for (const i of [0, 1, 2, 0, 2, 3]) { V[s].push(...[a, b, c, d][i]); T[s].push(...uv[i]); } };
  for (const [u, v, L, l, r, h] of K) {
    const C = Math.cos(r), S = Math.sin(r), k = Math.min(L * 0.22, h * 0.75), P = (x, y, z) => [u + x * C - z * S, y, v + x * S + z * C], a = L / 2, b = L / 2 - k, w = l / 2, o = (u * 0.37 + v * 0.61) % 1, sk = Math.hypot(k, h);
    for (const z of [1, -1]) stvor(1, [P(-a * z, -0.15, w * z), P(a * z, -0.15, w * z), P(b * z, h, w * z), P(-b * z, h, w * z)], [[o, 0], [o + L / KM, 0], [o + (L - k) / KM, h / KM], [o + k / KM, h / KM]]);
    stvor(0, [P(-b, h, w), P(b, h, w), P(b, h, -w), P(-b, h, -w)], [[o, 0], [o + 2 * b / KM, 0], [o + 2 * b / KM, 1], [o, 1]]);
    for (const x of [1, -1]) stvor(0, [P(a * x, -0.15, w * x), P(a * x, -0.15, -w * x), P(b * x, h, -w * x), P(b * x, h, w * x)], [[o, 0], [o, 1], [o + sk / KM, 1], [o + sk / KM, 0]]);
  }
  const M = drevo(), G = new THREE.Group(); V.forEach((q, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T[i], 2)); g.computeVertexNormals(); const m = new THREE.Mesh(g, M[i]); m.castShadow = m.receiveShadow = true; G.add(m); }); return G;
}
/** hala so sedlovou strechou (sever tmavý, juh svetlý plech) a kanceláriou pri východnom konci; s = metre od západu, t = metre od severnej steny */
function hala(q, [u, v, L, W, r]) {
  const { b } = q, C = Math.cos(r), S = Math.sin(r), P = (s, t, y) => [u + s * C - t * S, y, v + s * S + t * C], H = 3.8, HR = 6.6, m = W / 2, ST = 0xb9b4a6, TM = 0x4a5054, SV = 0xb4c0bc, K0 = L - 18.5, K1 = L - 1, Z = W + 8.4, o = 0.35;
  const st = (s0, t0, s1, t1, y0, y1, c) => b.quad(P(s0, t0, y0), P(s1, t1, y0), P(s1, t1, y1), P(s0, t0, y1), c);
  st(L, 0, 0, 0, -0.4, H, ST); st(0, W, L, W, -0.4, H, ST); st(0, 0, 0, W, -0.4, H, ST); st(L, W, L, 0, -0.4, H, ST); // steny
  for (const [s, a, c] of [[0, 0, W], [L, W, 0]]) b.quad(P(s, a, H), P(s, c, H), P(s, m, HR), P(s, m, HR), ST); // štíty
  const kl = (HR - H) / m; b.quad(P(L + o, -o, H - o * kl), P(-o, -o, H - o * kl), P(-o, m, HR + 0.04), P(L + o, m, HR + 0.04), TM); b.quad(P(-o, W + o, H - o * kl), P(L + o, W + o, H - o * kl), P(L + o, m, HR + 0.04), P(-o, m, HR + 0.04), SV);
  st(K0, W, K0, Z, -0.4, H, 0xd8d2c0); st(K0, Z, K1, Z, -0.4, H, 0xd8d2c0); st(K1, Z, K1, W, -0.4, H, 0xd8d2c0); // kancelária s valbovou strechou
  const h = (K0 + K1) / 2, V = P(h, Z - 5, HR), N = P(h, m, HR), A = P(K0 - o, Z + o, H - 0.1), B = P(K1 + o, Z + o, H - 0.1); b.quad(A, B, V, V, 0x5b5d5c); b.quad(P(K0 - o, W - 1, H + 0.4), A, V, N, 0x5b5d5c); b.quad(B, P(K1 + o, W - 1, H + 0.4), N, V, 0x5b5d5c);
  for (const s of [5, 15, 25, 35]) { st(s, W + 0.05, s + 4.2, W + 0.05, 0, 3.4, 0x6f7a74); st(s + 7, -0.05, s + 5, -0.05, 1.6, 2.8, 0x36424a); } // brány a okná
  for (const s of [2, 6, 12.5]) st(K0 + s, Z + 0.05, K0 + s + 1.6, Z + 0.05, 1, 2.4, 0x36424a); st(K0 + 9.4, Z + 0.05, K0 + 10.5, Z + 0.05, 0, 2.2, 0x5c4632);
  q.lampy.push(P(K0 + 10, Z + 0.4, 2.9));
}
export const SKLAD_DREVA_PB = {
  nazov: 'Sklad dreva Považská Bystrica', druh: 'sklad dreva', p: D.p, os: D.os, podlazia: 1, nm: 281.3, zem: 0, dominanta: 1500, stred: [0, 0], obrys: D.dvor, casti: [[D.hala[0], D.hala[0] + D.hala[2], D.hala[1], D.hala[1] + D.hala[3] + 1], [D.hala[0] + D.hala[2] - 18.5, D.hala[0] + D.hala[2], D.hala[1] + D.hala[3], D.hala[1] + D.hala[3] + 9.5], ...D.k.map(([u, v, L, l, r]) => { const a = (Math.abs(Math.cos(r)) * L + Math.abs(Math.sin(r)) * l) / 2, c = (Math.abs(Math.sin(r)) * L + Math.abs(Math.cos(r)) * l) / 2; return [u - a, u + a, v - c, v + c]; })],
  uzemia: [D.dvor], povrch: [{ pts: D.dvor, farba: '#85786a', maska: '#000000' }],
  postav() {
    const q = novy(), { b } = q; q.G.add(kopy(D.k)); hala(q, D.hala); const [x, z] = D.stlp[0]; // stožiar vrhá na snímke dlhý tieň
    b.rod([x, -0.5, z], [x, 14, z], 0.17, 0x7d8588, 7); kv(b, x - 1.3, x + 1.3, 13.6, 13.8, z - 0.1, z + 0.1, 0x7d8588); kv(b, x - 0.5, x + 0.5, -0.4, 0.4, z - 0.5, z + 0.5, 0xa5a39a); for (const s of [-1, 0, 1]) { kv(b, x + s - 0.22, x + s + 0.22, 13.8, 14.15, z - 0.2, z + 0.2, 0x3a4144); q.lampy.push([x + s, 13.8, z]); }
    let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 150; i++) { const k = D.k[i % D.k.length], c = Math.cos(k[4]), f = Math.sin(k[4]), a = (R() - 0.5) * (k[2] + 3), o = (R() < 0.5 ? -1 : 1) * (k[3] / 2 + 0.3 + R() * 1.6); b.box(k[0] + a * c - o * f, 0.03, k[1] + a * f + o * c, 0.2 + R() * 0.5, 0.05, 0.08 + R() * 0.12, [0x6b5a48, 0xa98a5e, 0x4f4133][i % 3], R() * 3); } // kôra a triesky
    return q;
  },
};
