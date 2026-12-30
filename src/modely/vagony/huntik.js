// Banský vozík na rudu na rozchod 600 mm: nitovaná oceľová koryto na dvoch nápravách. Vlastný model, rozmery podľa bežných vozíkov s objemom okolo pol kubíka sú odhad.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { hromada, V } from './nakladne.js';
import { nahoda } from './ludia.js';

const HRD = 0x6b4a38, HR2 = 0x4e382c, CI = 0x24282a, R = 0.17, L = 1.9, Z = 0.72;
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.2 }); let G = null;
/** náprava banského vozíka alebo rušňa: kolesá s okolesníkom na rozchod 600 mm */
export function napravaBana(r = R) {
  const b = new Builder(); for (const s of [-1, 1]) { b.rod([s * 0.3, 0, 0], [s * 0.365, 0, 0], r, 0x4a4441, 22).rod([s * 0.278, 0, 0], [s * 0.3, 0, 0], r + 0.02, 0x8f8c88, 22).rod([s * 0.365, 0, 0], [s * 0.39, 0, 0], 0.045, CI, 10); for (let i = 0; i < 5; i++) { const a = i * 1.2566; b.rod([s * 0.367, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62], [s * 0.37, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62], r * 0.14, 0x241f1c, 8); } }
  return b.rod([-0.3, 0, 0], [0.3, 0, 0], 0.03, 0x5b5552, 10).build();
}
const podv = () => { const B = new THREE.Group(), q = new THREE.Mesh(G || (G = napravaBana()), MAT); q.position.y = R; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B; };
function vozik() {
  const b = new Builder(), H = 1.12, D = 0.44, W = 0.46, S = 0.3, obe = (A, c, d) => { b.quad(...A, c); b.quad(...A.slice().reverse(), d); };
  for (const s of [-1, 1]) { // šikmé boky a čelá koryta, rebrá, lem s nitmi
    obe([[s * S, D, s * Z], [s * S, D, -s * Z], [s * W, H, -s * Z], [s * W, H, s * Z]], HRD, HR2); obe([[-s * S, D, s * Z], [s * S, D, s * Z], [s * W, H, s * Z], [-s * W, H, s * Z]], HRD, HR2);
    b.rod([s * W, H, -Z], [s * W, H, Z], 0.02, HR2, 8).rod([-W, H, s * Z], [W, H, s * Z], 0.02, HR2, 8); for (const z of [-0.36, 0, 0.36]) b.rod([s * (S + 0.01), D, z], [s * (W + 0.01), H, z], 0.016, HR2, 6);
    for (let i = 0; i < 9; i++) b.rod([s * W, H - 0.05, -Z + 0.08 + i * 0.16], [s * (W + 0.014), H - 0.05, -Z + 0.08 + i * 0.16], 0.011, 0x8a6a54, 6);
    b.box(s * 0.24, 0.35, 0, 0.07, 0.1, 1.62, CI); for (const z of [-0.36, 0.36]) b.box(s * 0.26, 0.22, z, 0.08, 0.17, 0.16, 0x33383a).rod([s * 0.3, R, z], [s * 0.315, R, z], 0.045, 0x7f8683, 10);
    b.box(0, 0.35, s * 0.83, 0.34, 0.16, 0.07, CI).box(0, 0.35, s * 0.89, 0.2, 0.13, 0.06, 0x55595b).rod([0, 0.35, s * 0.9], [0, 0.31, s * 0.96], 0.018, 0x7f8683, 8); // čelník, nárazník a oko spojky
  }
  b.box(0, D, 0, 2 * S, 0.03, 2 * Z, HR2).box(W + 0.03, 0.8, -0.18, 0.008, 0.17, 0.24, 0xd9d5c6);
  hromada(b.nk = new Builder(), 2 * W - 0.05, 2 * Z - 0.05, 1.0, 0.2, 0x9a8f78, nahoda(417)); b.nh = 0.5; b.uz = 0.3; b.dl = 2 * Z - 0.05; return b;
}
export const BANSKE = { BVO: { ...V('BVO', 'Banský vozík na rudu', 'KB', L, 0.36, 1900, vozik), tara: 620, roz: { len: L, bogie: 0.36, wheel: R, mass: 1900 }, rozchod: 600, podv, napis: ['', ''], texty: [['KB 13', 0.11, 0.8, -0.18, '#2b2420', 0.497]] } };
