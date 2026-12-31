// Plošinové vozne s prvým bratislavským kupé z roku 1982, len v misiách automobilky v Devínskej Novej Vsi: auto pod plachtou (sedí nižšie vzadu, lebo má motor vzadu) a odkryté auto. Tvar je zjednodušený, rozmery (4,2 × 1,6 × 1,4 m) približné, bez značky.
import * as THREE from 'three';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';
import { plosina } from './handlova.js';

const L = 13.4, Y = 1.24, DK = 0x1c1e20;
/** bočný obrys [z, y] natiahnutý na šírku w; predok je pri kladnom z */
function obrys(b, P, w, c, m) { const s = new THREE.Shape(P.map(([z, y]) => new THREE.Vector2(z, y))), g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 1 }); g.translate(0, 0, -w / 2); g.rotateY(-Math.PI / 2); b.geo(g, c, m); }
function kupe(plachta) {
  const b = new Builder(); plosina(b, L); const n = (b.nk = new Builder()), sk = new THREE.Matrix4().makeRotationX(plachta ? -0.055 : -0.02).setPosition(0, Y + 0.02, 0);
  for (const z of [-1.2, 1.2]) for (const s of [-1, 1]) n.rod([s * 0.62, Y + 0.3, z], [s * 0.79, Y + 0.3, z], 0.3, DK, 18).rod([s * 0.79, Y + 0.3, z], [s * 0.805, Y + 0.3, z], 0.17, 0xb8bcbe, 14).box(s * 0.7, Y + 0.08, z + 0.42, 0.2, 0.16, 0.2, 0xa8834f).box(s * 0.7, Y + 0.08, z - 0.42, 0.2, 0.16, 0.2, 0xa8834f);
  if (plachta) { obrys(n, [[-2.2, 0.28], [-2.18, 0.86], [-1.5, 1.0], [-0.55, 1.42], [0.2, 1.44], [1.0, 0.98], [2.1, 0.8], [2.22, 0.28]], 1.78, 0x7d7a5a, sk); for (const z of [-1.3, 0, 1.3]) for (const s of [-1, 1]) n.rod([s * 0.9, Y + 0.72, z], [s * 1.3, Y + 0.02, z * 1.15], 0.02, 0xc9bfa0, 5); for (const z of [-1.3, 0, 1.3]) n.box(0, Y + (z ? 1.02 : 1.47), z, 1.82, 0.025, 0.05, 0xc9bfa0); }
  else {
    const C = 0xb3221d; obrys(n, [[-2.08, 0.34], [-2.1, 0.8], [-1.95, 0.88], [1.15, 0.84], [2.02, 0.7], [2.1, 0.55], [2.06, 0.32]], 1.6, C, sk); obrys(n, [[-1.75, 0.86], [-0.55, 1.36], [0.2, 1.37], [1.02, 0.84]], 1.36, 0x27333a, sk); obrys(n, [[-0.66, 1.345], [-0.5, 1.4], [0.18, 1.41], [0.3, 1.34]], 1.4, C, sk); // karoséria, sklá, strecha
    for (const s of [-1, 1]) n.box(s * 0.55, Y + 0.66, 2.06, 0.34, 0.15, 0.08, 0xeceade).box(s * 0.55, Y + 0.68, -2.12, 0.42, 0.14, 0.05, 0x8a1512).box(s * 0.695, Y + 1.1, -0.42, 0.02, 0.44, 0.07, C); n.box(0, Y + 0.46, 2.12, 1.58, 0.14, 0.1, DK).box(0, Y + 0.46, -2.14, 1.58, 0.14, 0.1, DK); for (const s of [-1, 1]) for (const e of [-1, 1]) n.rod([s * 0.6, Y + 0.35, e * 1.95], [s * 1.2, Y + 0.02, e * 2.9], 0.02, 0x8d9394, 5);
  }
  return b;
}
const len = { odmena: true, lenKupa: true, tara: 13500, podv: () => y25() };
export const KUPE_VOZNE = {
  KPL: { ...V('KPL', 'Plošinový vozeň s autom pod plachtou', 'auto pod plachtou', 14.58, 3.4, 1000, () => kupe(1)), ...len, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Motor na zlej strane.' },
  KPE: { ...V('KPE', 'Plošinový vozeň s prvým kupé', 'prvé auto', 14.58, 3.4, 1000, () => kupe(0)), ...len, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Zajtrajšia fotka.' },
};
