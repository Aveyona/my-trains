// Baterka vozmajstra: v noci si svieti na brzdu a na cestu popri vlaku. Svetlo je lúč, škvrna na vozni, kruh na zemi a žiara pri ruke,
// všetko sa len pričíta k obrazu; svetlo scény sa nepridáva, preto sa materiály neprekladajú znova. Vidno ho z kabíny aj v spätnom zrkadle.
import * as THREE from 'three';

const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), DOLE = new THREE.Vector3(0, -1, 0), HORE = new THREE.Vector3(0, 1, 0), VON = new THREE.Vector3(0, 0, 1);
/** vec v ľavej ruke; v pravej má vozmajster kladivko */
export const baterka = (q) => q.rod([0, -0.52, -0.02], [0, -0.7, -0.02], 0.021, 0x1a1c1e, 8).rod([0, -0.7, -0.02], [0, -0.77, -0.02], 0.034, 0xe0b21c, 10);
let Z = null;
function diely() {
  if (Z) return Z; const mat = (o) => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, ...o });
  const farba = (g, f) => { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = f(p, i); c.set([k, k * 0.93, k * 0.74], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
  const skvrna = (k) => farba(new THREE.RingGeometry(0, 1, 28, 6), (p, i) => k * (1 - Math.min(1, Math.hypot(p.getX(i), p.getY(i)))) ** 1.4);
  const T = 32, D = new Uint8Array(T * T * 4); for (let i = 0; i < T * T; i++) { const r = Math.hypot(i % T - 15.5, (i / T | 0) - 15.5) / 15.5, k = Math.max(0, 1 - r) ** 2.2 * 255; D.set([k, k * 0.94, k * 0.76, 255], i * 4); } const t = new THREE.DataTexture(D, T, T); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return (Z = { m: mat(), skvrna: skvrna(0.5), zem: skvrna(0.5).rotateX(-Math.PI / 2), kuzel: farba(new THREE.ConeGeometry(1, 1, 18, 1, true).translate(0, -0.5, 0), (p, i) => (p.getY(i) > -0.5 ? 0.16 : 0)), ziara: new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }) });
}
export class Baterka {
  constructor(scene, ces) { this.scene = scene; this.ces = ces; }
  /** c = postava, w = najbližšie teleso vlaku alebo null, L = polovica jeho dĺžky, noc 0–1 */
  krok(c, w, L, noc) {
    const ano = noc > 0.4 && c.g.visible && !c.hotovy; if (!ano) { if (this.g) this.g.visible = false; return; }
    if (!this.g) { const z = diely(), g = (this.g = new THREE.Group()), s = (q) => { const o = new THREE.Mesh(q, z.m); o.renderOrder = 3; g.add(o); return o; }; this.k = s(z.kuzel); this.s = s(z.skvrna); this.p = s(z.zem); this.z = new THREE.Sprite(z.ziara); this.z.renderOrder = 4; g.add(this.z); g.traverse((o) => { o.frustumCulled = false; }); this.scene.add(g); }
    this.g.visible = true; const znak = /^b[ZOD]/.test(c.akt), R = c.g.children[4]; if (!znak) R.rotation.set(c.akt === 'klepe' || c.akt === 'bPozera' ? 0.4 : c.akt === 'klaci' ? 0.7 : 0.95, 0, 0.06); // ruka s baterkou vpred
    c.g.updateMatrixWorld(true); R.localToWorld(a.set(0, -0.79, -0.02)); const sx = -Math.sin(c.a), sz = -Math.cos(c.a); let naVoz = false;
    if (w && !znak) { w.updateMatrixWorld(true); const q = w.worldToLocal(b.set(c.x, c.y, c.z)), str = Math.sign(q.x) || 1, k = d.set(sx, 0, sz).transformDirection(w.matrixWorld.clone().invert()); // smer pohľadu v osiach vozňa
      if (Math.abs(q.z) < L + 0.6 && Math.abs(q.x) < 5) { const z = Math.max(-L + 0.5, Math.min(L - 0.5, q.z + k.z * 1.7)); w.localToWorld(b.set(str * 1.56, 0, z)); b.y = c.y + 0.82; d.set(str, 0, 0).transformDirection(w.matrixWorld); this.s.position.copy(b); this.s.quaternion.setFromUnitVectors(VON, d); naVoz = true; } }
    if (!naVoz) { const o = znak ? 3.4 : 2.6; b.set(c.x + sx * o, 0, c.z + sz * o); b.y = this.ces.zem(b.x, b.z, c.y) + 0.06; }
    this.s.visible = naVoz; if (naVoz) this.s.scale.setScalar(0.85); const px = naVoz ? c.x + (b.x - c.x) * 0.75 : b.x, pz = naVoz ? c.z + (b.z - c.z) * 0.75 : b.z; this.p.position.set(px, this.ces.zem(px, pz, c.y) + 0.06, pz); this.p.scale.setScalar(naVoz ? 1.1 : 1.35);
    d.copy(b).sub(a); const l = d.length(); this.k.position.copy(a); this.k.quaternion.setFromUnitVectors(DOLE, d.normalize()); const r = Math.min(naVoz ? 0.5 : 0.7, l * 0.3); this.k.scale.set(r, l, r); this.k.visible = c.akt !== 'bZabrzdi'; /* ruky nad hlavou: rušňovodič vidí len svetlo */ this.z.position.copy(a).addScaledVector(HORE, 0.01); this.z.scale.setScalar(znak ? 0.95 : 0.6);
  }
  zahod() { if (this.g) { this.scene.remove(this.g); this.g = null; } }
}
/** teleso vlaku pri postave: [teleso, polovica dĺžky]; T = zoznam takých dvojíc */
export function pri(c, T) { let n = [null, 0], m = 1e9; for (const t of T) { if (!t[0].parent) continue; const p = t[0].position, o = Math.max(0, Math.hypot(p.x - c.x, p.z - c.z) - t[1]); if (o < m) { m = o; n = t; } } return n; }
