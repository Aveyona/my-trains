// Spájanie krajiny v diaľke: 16 susedných štvorcov (800 × 800 m) sa nakreslí naraz. Procesor tak dáva karte niekoľkonásobne menej príkazov.
// Stromy (obrázky) sa spájajú všade, budovy a terén až tam, kam nesiahajú tiene. Pôvodné štvorce ostávajú, len sa nekreslia;
// keď sa niektorý zmení, spojený celok sa hneď zruší a o chvíľu postaví znova.
import * as THREE from 'three';
import { kluc, zlej, zahod } from './zlej.js';

const N = 4, POKOJ = 1.2, BUD = 560, ZEM = 1250, REZ = 90, OKRAJ = 4, CASTI = ['imp', 'bud', 'zem']; // štvorcov na stranu; s pokoja pred spojením; od akej diaľky v m; rezerva proti prepínaniu; s pokoja neúplného bloku
const PAMAT = (navigator.deviceMemory || 8) >= 8; // pri dostatku pamäte ostanú textúry na karte, po rozpojení sa nemusia nahrávať znova
const spoj = (A, T, n) => { const o = new T(n); let k = 0; for (const a of A) { o.set(a, k); k += a.length; } return o; };

export class Spajanie {
  constructor(land, C) { this.land = land; this.C = C; this.B = new Map(); this.t = 0; }
  /** kúsok rozrobeného celku */
  krok() {
    const t0 = performance.now(); let q; while ((q = this.rob) && performance.now() - t0 < 1.2) { let hot = q.b.p[q.t] !== q.p || !this.B.size; if (!hot) hot = q.it.next().done; if (hot) this.rob = null; }
  }
  /** každú snímku; naraz postaví najviac jeden celok */
  update(cam, dt) {
    this.krok();
    this.t += dt; const { land, C } = this, S = C * N, M = new Map();
    for (const c of land.ch.values()) { const a = Math.floor(c.cx / N), b = Math.floor(c.cz / N), k = a + ',' + b; let q = M.get(k); if (!q) M.set(k, q = { a, b, L: [], p: { imp: 0, bud: 0, zem: 0 } }); q.L.push(c); if (!c.sid) c.sid = this.id = (this.id || 0) + 1; const v = c.G.visible ? 1 : 0; q.p.imp = (q.p.imp * 31 + (c.imp ? c.imp.id : 1) * 2 + v) % 4294967291; q.p.bud = (q.p.bud * 31 + (c.bld ? c.bld.id : 1) * 2 + v) % 4294967291; q.p.zem = (q.p.zem * 31 + c.sid * 2 + v) % 4294967291; }
    let naj = null, najT = null, najO = 1e9; for (const [k, q] of M) { // každá časť sa ruší len pri vlastnej zmene: nový povrch zeme nezruší spojené domy a stromy
      let b = this.B.get(k); if (!b) this.B.set(k, b = { p: { imp: -1, bud: -1, zem: -1 }, od: { imp: 0, bud: 0, zem: 0 }, nic: {}, imp: null, bud: null, zem: null }); b.L = q.L; b.a = q.a; b.b = q.b; for (const t of CASTI) if (b.p[t] !== q.p[t]) { if (b[t]) this.uvolni(b, t); b.p[t] = q.p[t]; b.od[t] = this.t; }
      const vid = q.L.every((c) => c.G.visible), cele = vid && q.L.length === N * N, /* okraj dohľadu: blok nie je úplný, spojí sa, až keď sa chvíľu nemení */ cast = (t) => cele || (vid && (b[t] || this.t - b.od[t] > OKRAJ)), dx = Math.max(0, q.a * S - cam.x, cam.x - q.a * S - S), dz = Math.max(0, q.b * S - cam.z, cam.z - q.b * S - S), d = Math.hypot(dx, dz);
      const chce = { imp: cast('imp'), bud: d > BUD + (b.bud ? 0 : REZ) && cast('bud'), zem: cele && d > ZEM + (b.zem ? 0 : REZ) && q.L.every((c) => !c.zle) };
      { const m = this.land.stromyD && d > this.land.stromyD + 60 ? 0 : 1; if (b.imp) b.imp.mesh.layers.mask = m; for (const c of q.L) if (c.imp) c.imp.layers.mask = m; } // stromy za nastavenou dohľadnosťou sa nekreslia
      for (const t of CASTI) { if (!chce[t]) { if (b[t]) this.uvolni(b, t); } else if (!b[t] && this.t - b.od[t] > POKOJ && b.nic[t] !== b.p[t] && !(this.rob && t !== 'imp') && b.od[t] < najO) { naj = b; najT = t; najO = b.od[t]; } }
    }
    // prvý ide blok, ktorý sa najdlhšie nezmenil: tie pri vlaku sa menia stále a ostatné by sa inak nikdy nedočkali
    if (naj) { const X = naj.a * S, Z = naj.b * S; if (najT === 'imp') { this.imp(naj, X, Z); if (!naj.imp) naj.nic.imp = naj.p.imp; } else this.rob = { b: naj, t: najT, p: naj.p[najT], it: this[najT](naj, X, Z) }; }
    for (const [k, b] of this.B) if (!M.has(k)) { this.zrus(b); this.B.delete(k); }
  }
  uvolni(b, t) { const o = b[t]; b[t] = null; for (const q of o.viac || []) { land_von(this.land.scene, q); zahod(q); } land_von(this.land.scene, o.mesh); o.mesh.geometry.dispose(); if (o.mat) { o.mat.map.dispose(); o.mat.userData.mask.value.dispose(); o.mat.dispose(); } for (const q of o.skryte) q.visible = true; }
  zrus(b) { for (const t of CASTI) if (b[t]) this.uvolni(b, t); }
  reset() { this.rob = null; for (const b of this.B.values()) this.zrus(b); this.B.clear(); }
  vloz(b, t, g, mat, X, Z, skryte, vlastny) {
    const m = new THREE.Mesh(g, mat); m.position.set(X, 0, Z); m.updateMatrixWorld(); m.matrixAutoUpdate = false; g.userData.hned = 1; if (t !== 'imp') { g.computeBoundingSphere(); m.receiveShadow = true; } this.land.scene.add(m); for (const q of skryte) q.visible = false; b[t] = { mesh: m, skryte, mat: vlastny ? mat : null };
  }
  imp(b, X, Z) {
    const L = b.L.filter((c) => c.imp); if (L.length < 2) return; const n = L.reduce((s, c) => s + c.imp.geometry.instanceCount, 0), A = new Float32Array(n * 4), B = new Float32Array(n * 3); let k = 0, y0 = 1e9, y1 = -1e9;
    for (const c of L) { const g = c.imp.geometry, a = g.attributes.ia.array, m = g.instanceCount, dx = c.G.position.x - X, dz = c.G.position.z - Z; A.set(a.subarray(0, m * 4), k * 4); B.set(g.attributes.ib.array.subarray(0, m * 3), k * 3); for (let i = k; i < k + m; i++) { A[i * 4] += dx; A[i * 4 + 2] += dz; const y = A[i * 4 + 1]; if (y < y0) y0 = y; if (y > y1) y1 = y; } k += m; }
    const o = L[0].imp.geometry, g = new THREE.InstancedBufferGeometry(); for (const q of ['position', 'normal', 'uv']) g.setAttribute(q, o.attributes[q].clone()); g.setIndex(o.index.clone()); g.setAttribute('ia', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('ib', new THREE.InstancedBufferAttribute(B, 3)); g.instanceCount = n;
    const S = this.C * N / 2; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(S, (y0 + y1) / 2 + 10, S), Math.hypot(S * 1.42, (y1 - y0) / 2 + 20) + 15); this.vloz(b, 'imp', g, L[0].imp.material, X, Z, L.map((c) => c.imp));
  }
  * bud(b, X, Z) {
    const L = []; for (const c of b.L) if (c.bld) for (const o of c.bld.children) if (o.isMesh && o.material === this.land.wall && o.geometry.attributes.wuv && !o.geometry.index) L.push([o, c]); const ploty = b.L.flatMap((c) => (c.bld ? c.bld.children.filter((o) => o.userData.plot) : [])); if (!L.length) { b.nic.bud = b.p.bud; return; }
    const g = new THREE.BufferGeometry(); for (const [k, n] of [['position', 3], ['normal', 3], ['color', 3], ['wuv', 3]]) { const A = L.map(([o]) => o.geometry.attributes[k].array); g.setAttribute(k, new THREE.BufferAttribute(spoj(A, Float32Array, A.reduce((s, a) => s + a.length, 0)), n)); yield; }
    const p = g.attributes.position.array; let k = 0; for (const [o, c] of L) { const n = o.geometry.attributes.position.array.length, dx = c.G.position.x - X, dz = c.G.position.z - Z; for (let i = k; i < k + n; i += 3) { p[i] += dx; p[i + 2] += dz; } k += n; } yield;
    // pouličné lampy, mosty a ďalšie časti so spoločným materiálom
    const M = new Map(); for (const c of b.L) if (c.bld) c.bld.traverse((o) => { if (!o.visible || !(o.isMesh || o.isPoints) || o.material === this.land.wall || o.userData.plot || (o.isMesh && o.material.transparent) || o.children.length) return; const e = kluc(o); if (e) (M.get(e) || M.set(e, []).get(e)).push(o); });
    yield; const viac = [], skry = []; for (const q of M.values()) { if (q.length < 2) continue; viac.push(yield* zlej(q, X, Z)); skry.push(...q); yield; } for (const o of viac) this.land.scene.add(o);
    this.vloz(b, 'bud', g, this.land.wall, X, Z, [...L.map(([o]) => o), ...ploty, ...skry]); b.bud.viac = viac;
  }
  * zem(b, X, Z) {
    const L = b.L.filter((c) => c.mesh && !c.tun && !c.osm); if (L.length < 4) { b.nic.zem = b.p.zem; return; } const T = Math.min(...L.map((c) => c.mat.map.image.width)), K = Math.min(...L.map((c) => c.mat.userData.mask.value.image.width)), plat = (n) => { const c = document.createElement('canvas'); c.width = c.height = n * N; return c; }, a = plat(T), m = plat(K), ga = a.getContext('2d'), gm = m.getContext('2d'); let np = 0, ni = 0; for (const c of L) { np += c.geo.attributes.position.count; ni += c.geo.index.count; }
    const P = new Float32Array(np * 3), Q = new Float32Array(np * 3), U = new Float32Array(np * 2), I = new Uint32Array(ni); let k = 0, q = 0;
    for (const c of L) { const i = ((c.cx % N) + N) % N, j = ((c.cz % N) + N) % N, p = c.geo.attributes.position.array, u = c.geo.attributes.uv.array, x = c.geo.index.array, n = p.length / 3, dx = c.G.position.x - X, dz = c.G.position.z - Z; ga.drawImage(c.mat.map.image, i * T, j * T, T, T); gm.drawImage(c.mat.userData.mask.value.image, i * K, j * K, K, K); P.set(p, k * 3); Q.set(c.geo.attributes.normal.array, k * 3);
      for (let e = 0; e < n; e++) { P[(k + e) * 3] += dx; P[(k + e) * 3 + 2] += dz; U[(k + e) * 2] = (i + u[e * 2]) / N; U[(k + e) * 2 + 1] = 1 - (j + 1 - u[e * 2 + 1]) / N; } for (let e = 0; e < x.length; e++) I[q + e] = x[e] + k; k += n; q += x.length; if (i % 2) yield; }
    yield; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(new THREE.BufferAttribute(I, 1));
    this.vloz(b, 'zem', g, this.land.matZeme(a, m, 1 / N), X, Z, L.map((c) => c.mesh), true); if (!PAMAT) for (const c of L) { c.mat.map.dispose(); c.mat.userData.mask.value.dispose(); } // pamäť karty: späť sa nahrajú, až keď ich treba
  }
}
const land_von = (scene, m) => scene.remove(m);
