// Náhľad modelov oblakov mimo hry: jeden druh zo src/oblaky-druhy.js nad jednoduchou krajinou, pohľad zďaleka a zblízka. Zostaví a spustí ho tools/oblaky/nahlady.mjs.
import * as THREE from 'three';
import { OBLAKY_DRUHY, druhOblaku } from '../../src/oblaky-druhy.js';
import { kusy } from '../../src/oblaky-modely.js';
import { kresbyMrakov, hromadaMrakov, naplnHromadu } from '../../src/oblaky-kresba.js';
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }), S = new THREE.Scene(), C = new THREE.PerspectiveCamera(55, 16 / 9, 5, 200000), HOR = new THREE.Color(0xc4d8e8);
document.body.style.margin = 0; document.body.appendChild(R.domElement);
{ const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#2f6fb8'); q.addColorStop(0.5, '#86b4dc'); q.addColorStop(0.62, '#c4d8e8'); q.addColorStop(1, '#c4d8e8'); g.fillStyle = q; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = new THREE.Mesh(new THREE.SphereGeometry(150000, 24, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); o.renderOrder = -1; S.add(o); }
S.fog = new THREE.Fog(HOR, 8000, 90000);
{ // krajina: rovina vo výške 500 m a pár kopcov, aby bolo vidno mierku a výšku
  const g = new THREE.PlaneGeometry(240000, 240000, 240, 240); g.rotateX(-Math.PI / 2); const P = g.attributes.position, K = new Float32Array(P.count * 3), f = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), h = 380 + Math.max(0, 900 * Math.sin(x / 5200 + 1) * Math.sin(z / 6100) + 500 * Math.sin(x / 2100 + z / 1700)) * Math.min(1, Math.max(0.05, (Math.hypot(x, z) - 9000) / 9000)) * (z < -2000 || x < -2000 ? 1 : 0.08); P.setY(i, h); f.setHex(h > 1500 ? 0x8a8f86 : h > 900 ? 0x3f6a3c : 0x7da05a); K.set([f.r, f.g, f.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.computeVertexNormals(); S.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }))); S.add(new THREE.HemisphereLight(0xffffff, 0x556655, 1.6)); const s = new THREE.DirectionalLight(0xfff2dd, 1.8); s.position.set(0.5, 0.8, 0.3); S.add(s);
}
const tex = kresbyMrakov(), M = hromadaMrakov(tex), U = M.material.userData.u; S.add(M); U.uHor.value.copy(HOR); U.uTien.value.copy(HOR).multiplyScalar(0.62); U.uSvet.value.setRGB(1.1, 1.08, 1.04); U.uSun.value.set(0.5, 0.8, 0.3).normalize(); U.uDal.value.set(30000, 90000);
/** nakreslí druh q; pohlad 'dalej' = celý oblak zboku, 'blizko' = z jeho okraja; vráti obrázok */
window.OBLAK = (q, pohlad, w = 960, h = 540, kv = 0.9) => {
  const D = druhOblaku(q), z = D.vzor, v = z.vrch - z.dno, P = kusy(q, { r: z.r, v, mn: z.mn / 100, s: 7 + q }), vys = Math.max(v, z.r * 0.25);
  if (pohlad === 'blizko') { C.position.set(z.r * 0.62, z.dno + v * (D.tvar === 'more' ? 1.25 : 0.45), z.r * 0.5); C.lookAt(-z.r * 0.3, z.dno + v * 0.5, -z.r * 0.2); }
  else { const d = Math.max(z.r * 1.7, vys * 1.25) + 700; C.position.set(d * 0.8, D.tvar === 'more' ? z.vrch + d * 0.12 : D.sk === 'kop' ? z.dno * 0.75 + v * 0.2 : Math.max(700, z.dno - d * 0.3), d * 0.6); C.lookAt(0, z.dno + v * 0.45, 0); }
  const p = C.position, L = P.map((c) => [c[0], z.dno + c[1], c[2], c[3], c[4], c[5], c[6] * (D.tvar === 'veza' || D.tvar === 'karfiol' ? 1 : 0.4 + z.kr * 0.006), Math.hypot(c[0] - p.x, z.dno + c[1] - p.y, c[2] - p.z), c[7], c[8], c[9], c[10]]);
  naplnHromadu(M, L, 220); R.setPixelRatio(1); R.setSize(w, h); C.aspect = w / h; C.updateProjectionMatrix(); R.render(S, C); return R.domElement.toDataURL('image/jpeg', kv);
};
window.DRUHY = OBLAKY_DRUHY.map((d) => ({ q: d.q, id: d.id, c: d.c, n: d.n }));
