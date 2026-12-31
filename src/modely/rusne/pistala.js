// Tlačidlo píšťaly na pulte. Húkačku mal každý pult, píšťala sa dala zapnúť len klávesom. Miesto pre každé vozidlo je v pistala-miesta.js.
import * as THREE from 'three';
import { MIESTA } from './pistala-miesta.js';

let mat, napis;
function tlacidlo() {
  if (!mat) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#e8eae6'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#10151a'; g.font = '700 42px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PÍŠŤALA', 128, 36, 236);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; napis = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }); mat = [new THREE.MeshStandardMaterial({ color: 0xb4babc, roughness: 0.4, metalness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0x2c8a8f, roughness: 0.45 })];
  }
  const G = new THREE.Group(), k = new THREE.Mesh(new THREE.CylinderGeometry(0.0145, 0.016, 0.006, 20), mat[0]), h = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0112, 0.013, 20), mat[1]), n = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.009), napis);
  k.position.y = 0.003; h.position.y = 0.0085; n.rotation.x = -Math.PI / 2; n.position.set(0, 0.0022, 0.0225); G.add(k, h, n); return G;
}
/** pridá tlačidlo na všetky stanovištia; druhé je to isté miesto otočené o 180° okolo stredu */
export function kabinaPistala(typ, cab) {
  const M = MIESTA[typ], P = cab.prvky; if (!M || !P || P.some((q) => q.id === 'pistala')) return cab; const [x, y, z, nx, ny, nz] = M, os = cab.os || 0, hore = new THREE.Vector3(0, 1, 0), Q = new THREE.Quaternion().setFromUnitVectors(hore, new THREE.Vector3(nx, ny, nz).normalize()), pol = new THREE.Quaternion().setFromAxisAngle(hore, Math.PI);
  const dva = cab.levers && cab.levers.length > 1 && cab.levers[1]; if (cab.gomb) cab.gomb.pistala = [];
  for (const m of dva ? [1, -1] : [1]) { const T = tlacidlo(); T.position.set(x * m, y, z * m + (m < 0 ? 2 * os : 0)); T.quaternion.copy(Q); if (m < 0) T.quaternion.premultiply(pol); T.name = 'pistala'; cab.scene.add(T); if (cab.gomb) cab.gomb.pistala.push(T.children[1]); }
  P.push({ id: 'pistala', p: [x, y + 0.012, z], r: 0.024 }); return cab;
}
