// Oblečenie hráča v Nočnej zmene: bežný človek v čiernom, so šiltovkou a ruksakom (nie uniforma rušňovodiča)
import * as THREE from 'three';
import { Builder } from './build.js';

export const NENAPADNY = { hore: 0x17181b, dole: 0x131417, ciapka: 0x101012, topanky: 0x151515, uniforma: 0, civil: 1 };
/** ruksak na chrbte s popruhmi cez plecia, súradnice trupu postavy (dopredu je −z) */
export function ruksak(b) {
  const C = 0x2a2d33, P = 0x1b1d21; b.box(0, 1.2, 0.165, 0.27, 0.42, 0.13, C).box(0, 1.1, 0.243, 0.2, 0.17, 0.03, P).box(0, 1.425, 0.16, 0.23, 0.04, 0.11, P);
  for (const s of [-1, 1]) b.box(s * 0.095, 1.27, -0.118, 0.032, 0.3, 0.012, P).box(s * 0.095, 1.44, -0.01, 0.032, 0.014, 0.23, P).box(s * 0.118, 1.06, 0.03, 0.02, 0.014, 0.26, P);
}
/** doplní ruksak na hotovú postavu hráča (src/peso.js) */
export function pridajRuksak(G, mat) { const b = new Builder(); ruksak(b); const g = b.build(); g.userData.hned = 1; const m = new THREE.Mesh(g, mat); m.castShadow = true; ((G.userData.kostra && G.userData.kostra.trup) || G).add(m); }
