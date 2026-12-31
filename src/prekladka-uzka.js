// Prekládka dreva z lesnej železnice v Hronci (misia hmon3): stroj berie kmene z malého vozňa na úzkom rozchode 760 mm. Na susednej koľaji sú preto počas nakládky medzi koľajnicami ešte dve úzke.
// Že sa v stanici Hronec prekladalo práve takto, je odhad; rozchod a rozmery vozňa zodpovedajú lesným železniciam.
import * as THREE from 'three';
import { Builder } from './build.js';
import { uzkeKolesa, ramUzky } from './modely/vagony/korytnicka.js';
import { kmen } from './modely/vagony/snps.js';
import { nahoda } from './modely/vagony/ludia.js';

const L = 10.8, K = 4.7, POD = 3.1, Y = 0.92, X = 0.95, HR = [2.08, -2.08]; // dĺžka cez spriahadlá, polovica rámu, podvozok, výška rámu, polovica šírky, stredy hromád (prvá sedí na dosah nakladača za čelom vozňa)
const KOV = 0x3a3d3f, DR = 0x7a6246, KORA = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f, 0x73563f];
/** malý vozeň v tvare, aký čaká nakladač: G = vozeň, B = podvozky, z = rozmery, nk = náklad */
export function uzkyVozen(mat) {
  const b = new Builder(), r = nahoda(41), G = new THREE.Group(); ramUzky(b, L, K, 0, X, Y); b.box(0, Y - 0.01, 0, 2 * X, 0.06, 2 * K, DR);
  for (const zc of HR) for (const d of [-1.35, 1.35]) { b.box(0, Y + 0.08, zc + d, 2 * X, 0.12, 0.16, KOV); for (const s of [-1, 1]) b.box(s * (X - 0.05), Y + 0.72, zc + d, 0.09, 1.3, 0.1, KOV).rod([s * (X - 0.05), Y + 0.2, zc + d + 0.3], [s * (X - 0.05), Y + 0.9, zc + d], 0.025, KOV, 6); }
  const telo = new THREE.Mesh(b.build(), mat); telo.castShadow = telo.receiveShadow = true; G.add(telo);
  const n = new Builder(), casti = []; for (const zc of HR) { let y = Y + 0.3; [5, 4, 5, 4].forEach((m) => { for (let i = 0; i < m; i++) { kmen(n, (i - (m - 1) / 2) * 0.33 + (r() - 0.5) * 0.02, y, zc + (r() - 0.5) * 0.12, 1.92 + r() * 0.08, 0.15 + r() * 0.02, KORA[r() * 5 | 0]); casti.push(n.p.length / 3); } y += 0.285; }); }
  const nk = new THREE.Mesh(n.build(), mat); nk.castShadow = true; nk.userData.d = { casti }; G.add(nk);
  const B = [1, -1].map(() => { const g = new THREE.Group(), w = []; for (const z of [-0.6, 0.6]) { const q = uzkeKolesa(); q.position.z = z; w.push(...q.userData.wheels); g.add(q); } const p = new Builder(); for (const s of [-1, 1]) p.box(s * 0.62, 0.4, 0, 0.07, 0.2, 1.7, KOV).box(s * 0.62, 0.56, 0, 0.12, 0.14, 0.4, KOV); p.box(0, 0.62, 0, 1.3, 0.14, 0.34, KOV); g.add(new THREE.Mesh(p.build(), mat)); g.userData.wheels = w; return g; });
  return { G, B, z: { len: L, bogie: POD }, nk, nal: 1, nc: casti.length, t: { m: { id: 'uzky', tara: 1 } } };
}
/** dve úzke koľajnice medzi koľajnicami susednej koľaje; O = jej body z nakladača */
export function uzkeKolajnice(O, mat) {
  const b = new Builder(), i0 = O.find((q) => q.ok); if (!i0) return null; const bod = (q, e, y) => [q.x - i0.x + Math.cos(q.ry) * e, q.y - i0.y + y, q.z - i0.z - Math.sin(q.ry) * e];
  for (let i = 1; i < O.length; i++) { const p = O[i - 1], q = O[i]; if (!p.ok || !q.ok) continue; for (const s of [-1, 1]) { const a = s * 0.38, c = a + s * 0.055, l = Math.min(a, c), h = Math.max(a, c), V = [[bod(p, l, 0), bod(p, h, 0), bod(q, h, 0), bod(q, l, 0)], [bod(p, l, -0.11), bod(p, l, 0), bod(q, l, 0), bod(q, l, -0.11)], [bod(p, h, 0), bod(p, h, -0.11), bod(q, h, -0.11), bod(q, h, 0)]]; V.forEach((A, j) => { const f = j ? 0x5b4030 : 0xa9adb0; b.quad(...A, f); b.quad(...A.slice().reverse(), f); }); } }
  const m = new THREE.Mesh(b.build(), mat); m.position.set(i0.x, i0.y, i0.z); m.receiveShadow = true; return m;
}
