// Padák v hale Hangára: nafúknutá plachta so šnúrami nad sedačkou na stojane. Plachta je tá istá ako v lete (src/padak-plachta.js), tvar a farby podľa záznamu zo src/planes/padaky.js.
// Počiatok je na zemi pod sedačkou, nos k −z, metre. krok(dt) plachtu jemne rozvlní, bez neho stojí.
import * as THREE from 'three';
import { PadakPlachta } from '../padak-plachta.js';
import { najdiPadak, farbyPadaka, PADAKY } from './padaky.js';
export class Padak3D {
  /** i = { id, d: { f farby }, op } */
  constructor(i) { this.G = new THREE.Group(); this.mS = new THREE.MeshStandardMaterial({ roughness: 0.7 }); this.mK = new THREE.MeshStandardMaterial({ color: 0x8d9398, roughness: 0.4, metalness: 0.5 }); this.daj(i); }
  daj({ id, d = {}, op = [] }) {
    this.i = { id, d, op }; const r = (this.r = najdiPadak(id) || PADAKY[0]), F = farbyPadaka(r, d), k = id + JSON.stringify(F);
    if (k === this.k) return; this.k = k; this.zmaz(); this.P = new PadakPlachta([F.hlavna, F.pas, F.konce], r); this.P.G.position.y = 1.15 + 6.45; this.P.U.uV.value = 0.12; this.G.add(this.P.G);
    // sedačka na stojane: sedák, opierka a stĺpik
    this.mS.color.setHex(F.pos); const s = (this.S = new THREE.Group()), o = (g, m, x, y, z, rx = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.rotation.x = rx; q.castShadow = true; s.add(q); return q; };
    o(new THREE.BoxGeometry(0.42, 0.1, 0.5), this.mS, 0, 0.62, 0.05); o(new THREE.BoxGeometry(0.42, 0.62, 0.12), this.mS, 0, 0.93, 0.36, 0.25); o(new THREE.CylinderGeometry(0.035, 0.035, 0.58, 10), this.mK, 0, 0.29, 0.1); o(new THREE.CylinderGeometry(0.32, 0.36, 0.04, 20), this.mK, 0, 0.02, 0.1);
    for (const x of [-0.22, 0.22]) o(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), this.mS, x, 0.92, 0.05); this.G.add(s);
  }
  krok(dt) { if (this.P) this.P.daj(dt); }
  zmaz() { if (this.P) { this.G.remove(this.P.G); this.P.uprac(); this.P = null; } if (this.S) { this.G.remove(this.S); this.S.traverse((m) => m.geometry && m.geometry.dispose()); this.S = null; } }
  uprac() { this.zmaz(); this.mS.dispose(); this.mK.dispose(); }
}
