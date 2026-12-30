// Predmety, ktoré má hráč v kabíne každého rušňa (profil.veci zo servera). Zatiaľ banícka lampa zavesená pred sedadlom.
import * as THREE from 'three';
import { Builder } from './build.js';

export function veciKabiny(cab, veci) {
  if (!cab || !cab.scene || !cab.seats || !cab.seats[0] || !veci || !veci.includes('lampa')) return; if (cab.lampa) return; const s = cab.seats[0], b = new Builder(), z = new Builder();
  b.rod([0, 0.13, 0], [0, 0.42, 0], 0.003, 0x3a3f42, 6).rod([0, 0.075, 0], [0, 0.1, 0], 0.036, 0x8a6a2c, 16).rod([0, 0.1, 0], [0, 0.13, 0], 0.018, 0x8a6a2c, 12).rod([0, -0.085, 0], [0, -0.03, 0], 0.04, 0x8a6a2c, 16); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4, x = Math.cos(a) * 0.034, y = Math.sin(a) * 0.034; b.rod([x, -0.03, y], [x, 0.076, y], 0.0035, 0x6d5222, 6); } z.rod([0, -0.03, 0], [0, 0.075, 0], 0.024, 0xffd58a, 14);
  const g = (cab.lampa = new THREE.Group()); g.add(new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })), new THREE.Mesh(z.build(), new THREE.MeshBasicMaterial({ vertexColors: true }))); const c = Math.cos(s.yaw || 0), n = Math.sin(s.yaw || 0), v = -0.62, w = s.x > 0 ? -0.36 : 0.36; g.position.set(s.x + w * c + v * n, (cab.eyeSit || 2.6) + 0.17, s.z - w * n + v * c); g.scale.setScalar(0.55); cab.scene.add(g);
}
