// Predmety, ktoré má hráč v kabíne každého rušňa (profil.veci zo servera). Banícka lampa zavesená pred sedadlom a vedľa nej kahanec z Handlovej.
import * as THREE from 'three';
import { Builder } from './build.js';
import { halo } from './handlova.js';

/** miesto pred sedadlom: w = m nabok od očí smerom do kabíny */
function zaves(cab, g, w) { const s = cab.seats[0], c = Math.cos(s.yaw || 0), n = Math.sin(s.yaw || 0), v = -0.62, k = s.x > 0 ? -w : w; g.position.set(s.x + k * c + v * n, (cab.eyeSit || 2.6) + 0.17, s.z - k * n + v * c); g.rotation.y = s.yaw || 0; g.scale.setScalar(0.55); cab.scene.add(g); }
/** kahanec: železná miska na olej s viečkom, závesom a malým plameňom; dáva sa za príbeh Posledný kahanec */
function kahanec(cab) {
  const b = new Builder(), z = new Builder(), F = 0x4a4038, S = 0x6e6052; b.rod([0, 0.16, 0], [0, 0.42, 0], 0.004, 0x3a3f42, 6).rod([0, 0.13, 0.03], [0, 0.17, 0], 0.006, F, 6); // hák
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI, q = (i + 1) / 8 * Math.PI, P = (t) => [0, 0.02 + Math.sin(t) * 0.115, 0.075 * Math.cos(t) + 0.005]; b.rod(P(a), P(q), 0.0055, F, 6); } // oblúk držadla
  b.rod([0, -0.05, 0.005], [0, -0.012, 0.005], 0.062, F, 18).rod([0, -0.012, 0.005], [0, 0.02, 0.005], 0.078, S, 18).rod([0, 0.02, 0.005], [0, 0.028, 0.005], 0.07, F, 18).rod([0, 0.028, 0.02], [0, 0.042, 0.02], 0.014, 0xa98a42, 10).rod([0, 0.0, -0.06], [0, 0.03, -0.115], 0.014, S, 10); // miska, viečko, gombík a zobáčik s knôtom
  for (const [y, r] of [[0.03, 0.009], [0.043, 0.013], [0.057, 0.011], [0.071, 0.007], [0.083, 0.003]]) z.rod([0, y, -0.115], [0, y + 0.014, -0.115], r, y < 0.05 ? 0xff9a3a : 0xffe2a0, 9);
  const g = (cab.kahanec = new THREE.Group()), h = halo(0.34, 0.5); h.position.set(0, 0.055, -0.115); g.add(new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })), new THREE.Mesh(z.build(), new THREE.MeshBasicMaterial({ vertexColors: true })), h); zaves(cab, g, 0.52);
}
export function veciKabiny(cab, veci) {
  if (!cab || !cab.scene || !cab.seats || !cab.seats[0] || !veci) return; if (veci.includes('kahanec') && !cab.kahanec) kahanec(cab); if (!veci.includes('lampa') || cab.lampa) return; const s = cab.seats[0], b = new Builder(), z = new Builder();
  b.rod([0, 0.13, 0], [0, 0.42, 0], 0.003, 0x3a3f42, 6).rod([0, 0.075, 0], [0, 0.1, 0], 0.036, 0x8a6a2c, 16).rod([0, 0.1, 0], [0, 0.13, 0], 0.018, 0x8a6a2c, 12).rod([0, -0.085, 0], [0, -0.03, 0], 0.04, 0x8a6a2c, 16); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4, x = Math.cos(a) * 0.034, y = Math.sin(a) * 0.034; b.rod([x, -0.03, y], [x, 0.076, y], 0.0035, 0x6d5222, 6); } z.rod([0, -0.03, 0], [0, 0.075, 0], 0.024, 0xffd58a, 14);
  const g = (cab.lampa = new THREE.Group()); g.add(new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })), new THREE.Mesh(z.build(), new THREE.MeshBasicMaterial({ vertexColors: true }))); const c = Math.cos(s.yaw || 0), n = Math.sin(s.yaw || 0), v = -0.62, w = s.x > 0 ? -0.36 : 0.36; g.position.set(s.x + w * c + v * n, (cab.eyeSit || 2.6) + 0.17, s.z - w * n + v * c); g.scale.setScalar(0.55); cab.scene.add(g);
}
