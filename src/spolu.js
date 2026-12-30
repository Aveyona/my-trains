// Rovnaké veci jedným kreslením: kolesá, podvozky, vozne a iné veci, ktoré majú ten istý tvar aj materiál a hýbu sa, sa počas prípravy snímky
// len zapíšu do spoločnej hromady a karta ich nakreslí naraz. Sám objekt sa nemení, ostáva v scéne aj v tieňoch. Každé kreslenie navyše stojí procesor rovnako, nech je akokoľvek malé.
// Volá sa z miesta v Three.js, ktoré pridáva tools/zostav.mjs (projectObject). Krajina a trať, ktoré stoja, sú v src/baliky.js.
import * as THREE from 'three';
const OD = 3, NIC = THREE.Object3D.prototype.onBeforeRender, POTOM = THREE.Object3D.prototype.onAfterRender, CISTY = THREE.Material.prototype.onBeforeCompile, NULA = new THREE.Matrix4().makeScale(0, 0, 0);
export class Spolu {
  constructor(scene, R) {
    this.B = new Map(); this.G = new THREE.Group(); this.G.name = 'spolu'; this.G.visible = false; this.vyp = false; this.G.matrixAutoUpdate = false; scene.add(this.G); const over = (o) => this.over(o);
    // hromady musia byť v scéne posledné, aby sa kreslili, až keď sú zapísané všetky veci
    scene.onBeforeRender = () => { const C = scene.children; if (C[C.length - 1] !== this.G) { const i = C.indexOf(this.G); if (i >= 0) C.splice(i, 1); C.push(this.G); } this.uprac(); if (this.vyp) return; this.G.visible = true; R.spolu = over; };
    scene.onAfterRender = () => { this.G.visible = false; R.spolu = undefined; }; /* mimo svojho kreslenia sú hromady skryté, inak by ich kreslenie s vlastným onBeforeRender (živý obraz na pulte) ukázalo so starými polohami */
  }
  /** vynuluje počty; hromadu, ktorá sa dlho nepoužila, zahodí, inak by držala v pamäti tvary z krajiny za vlakom */
  uprac() {
    for (const [k, b] of this.B) { if (b.k || b.n) b.stara = 0; else if (++b.stara > 600) { this.B.delete(k); b.m = null; if (b.o) { this.G.remove(b.o); b.o.dispose(); b.o = null; } continue; } b.n = b.k = 0; }
  }
  /** do ktorej hromady vec patrí; null = musí sa kresliť sama */
  hromada(o) {
    const m = o.material, g = o.geometry; if (o.isInstancedMesh || o.isSkinnedMesh || !o.isMesh || o.kusy || Array.isArray(m) || m.isShaderMaterial || g.isInstancedBufferGeometry || g.morphAttributes.position || o.onBeforeRender !== NIC || o.onAfterRender !== POTOM) return null;
    if (!m.userData.spolu && (m.transparent || m.onBeforeCompile !== CISTY)) return null; /* priehľadné závisia od poradia, upravené programy nemusia poznať hromadu */ if (o.matrixWorld.determinant() < 0) return null;
    const k = g.id + '|' + m.id + '|' + (o.receiveShadow ? 1 : 0) + '|' + o.renderOrder; let b = this.B.get(k); if (!b) this.B.set(k, b = { k: 0, n: 0, g, m, t: o.receiveShadow, r: o.renderOrder, o: null, max: 0, stara: 0 }); return b;
  }
  zaloz(b, n) {
    const st = b.o, o = b.o = new THREE.InstancedMesh(b.g, b.m, n); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.receiveShadow = b.t; o.renderOrder = b.r; o.hromadne = b; o.count = 0; o.matrixAutoUpdate = false; o.raycast = () => {}; b.max = n;
    if (st) { o.instanceMatrix.array.set(st.instanceMatrix.array); o.kreslene = st.kreslene; this.G.remove(st); st.dispose(); } this.G.add(o);
  }
  /** true = nakresliť samostatne ako doteraz */
  over(o) {
    const h = o.hromadne; if (h) { if (!o.kreslene) { o.setMatrixAt(0, NULA); o.count = 1; } else if (!(o.count = h.n)) return false; const a = o.instanceMatrix; a.clearUpdateRanges(); a.addUpdateRange(0, o.count * 16); a.needsUpdate = true; return true; } // prvýkrát prázdna, aby si karta pripravila program
    let s = o.spol; if (s === undefined || s.g !== o.geometry || s.m !== o.material || s.b !== null && s.b.m === null) s = o.spol = { g: o.geometry, m: o.material, b: this.hromada(o) };
    const b = s.b; if (b === null || s.g.drawRange.count !== Infinity) return true; if (b.o === null) { if (++b.k >= OD) this.zaloz(b, 32); return true; } if (!b.o.kreslene) return true;
    if (b.n >= b.max) this.zaloz(b, b.max * 2); o.matrixWorld.toArray(b.o.instanceMatrix.array, b.n++ * 16); return false;
  }
}
