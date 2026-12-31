// Nakladač a príves na zemi: v areáli píly stojí stroj na spevnenej ploche vedľa vlečky, nie na susednej koľaji. Príves má rovnaký tvar ako prekladací vozeň, preto s ním nakladač (src/nakladanie.js) pracuje rovnako.
// Že píla používa práve takýto stroj a príves, je odhad.
import * as THREE from 'three';
import { Builder } from './build.js';
import { kmen } from './modely/vagony/snps.js';
import { nahoda } from './modely/vagony/ludia.js';

const L = 11.6, K = 5.2, X = 1.22, KOV = 0x3a3d3f, GUM = 0x17191a, KORA = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f, 0x73563f], STIEPKY = [0xc2a67c, 0xb0946a, 0xd0b78c];
/** stredy hromád dreva od stredu prívesu */
const HR = [2.45, -2.45];
/** drevo = príves s klanicami a guľatinou, inak korba so štiepkami; kov = farby šrotu, korba je potom sivá a plná starého železa alebo s tým, čoho farby sú vo farby */
export function prives(mat, drevo, farby, kov) {
  const ST = farby || STIEPKY;
  const ZEL = kov ? 0x5c6266 : 0x2f6a45;
  const b = new Builder(), r = nahoda(57), G = new THREE.Group(), Y = 1.05; for (const x of [-0.42, 0.42]) b.box(x, Y - 0.14, 0, 0.14, 0.24, 2 * K, ZEL);
  for (const z of [-3.4, -2.2, 3.4]) { b.rod([-0.95, 0.5, z], [0.95, 0.5, z], 0.07, KOV, 8); for (const s of [-1, 1]) b.rod([s * 0.82, 0.5, z], [s * 1.18, 0.5, z], 0.5, GUM, 22).rod([s * 1.18, 0.5, z], [s * 1.2, 0.5, z], 0.24, 0x9aa0a4, 14).box(s * 0.42, 0.72, z, 0.12, 0.34, 0.3, KOV); }
  b.rod([0, 0.75, -K], [0, 0.6, -K - 0.55], 0.06, KOV, 8);
  const n = new Builder(), casti = []; let nh = 0; if (drevo) {
    for (const zc of HR) { for (const d of [-1.4, 1.4]) { b.box(0, Y + 0.06, zc + d, 2 * X, 0.14, 0.18, ZEL); for (const s of [-1, 1]) b.box(s * (X - 0.05), Y + 0.9, zc + d, 0.09, 1.65, 0.1, ZEL); } let y = Y + 0.3; for (const m of [6, 5, 6, 5, 6]) { for (let i = 0; i < m; i++) { kmen(n, (i - (m - 1) / 2) * 0.36 + (r() - 0.5) * 0.02, y, zc + (r() - 0.5) * 0.12, 2.0 + r() * 0.08, 0.16 + r() * 0.02, KORA[r() * 5 | 0]); casti.push(n.p.length / 3); } y += 0.3; } }
  } else {
    nh = 1.2; b.box(0, Y, 0, 2 * X, 0.06, 2 * K, KOV); for (const s of [-1, 1]) { b.box(s * X, Y + 0.7, 0, 0.05, 1.4, 2 * K, ZEL); for (let z = -K + 0.1; z <= K; z += 1.28) b.box(s * (X + 0.05), Y + 0.7, z, 0.07, 1.4, 0.09, ZEL); b.box(0, Y + 0.7, s * K, 2 * X, 1.4, 0.05, ZEL); }
    n.box(0, Y + 0.7, 0, 2 * X - 0.08, 1.2, 2 * K - 0.1, kov ? kov[0] : ST[0]); if (kov) for (let i = 0; i < 150; i++) n.box((r() - 0.5) * 1.9, Y + 1.28 + r() * 0.22, (r() - 0.5) * (2 * K - 1), 0.3 + r() * 0.7, 0.05 + r() * 0.2, 0.25 + r() * 0.6, kov[r() * kov.length | 0], r() * 3, (r() - 0.5) * 0.6); else for (let i = 0; i < 260; i++) n.geo(new THREE.IcosahedronGeometry(0.1 + r() * 0.09, 0), ST[r() * ST.length | 0], new THREE.Matrix4().makeTranslation((r() - 0.5) * 2.1, Y + 1.28 + r() * 0.1, (r() - 0.5) * (2 * K - 0.5)));
  }
  const telo = new THREE.Mesh(b.build(), mat); telo.castShadow = telo.receiveShadow = true; const nk = new THREE.Mesh(n.build(), mat); nk.castShadow = true; nk.userData.d = drevo ? { casti } : { nh }; G.add(telo, nk);
  return { G, B: [], z: { len: L, bogie: 3 }, nk, nal: 1, nc: casti.length, t: { m: { id: 'prives', tara: 1 } } };
}
