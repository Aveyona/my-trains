// Akrobatický dym za rogalom: farebná stopa ostáva za strojom, unáša ju vietor, rozširuje sa a mizne. Stopy všetkých pilotov kreslí grafická karta naraz jedným volaním.
// Obláčiky sú v kruhovom zásobníku, procesor zapisuje len nové. Kým nikto nedymí, nekreslí sa nič.
import * as THREE from 'three';

export const ZDROJE = { zaves: [[-0.74, 0.12, 0.2], [0.74, 0.12, 0.2]], motor: [[-0.9, 0.7, 1.3], [0.9, 0.7, 1.3]] }; // konce hrazdy a zadné kolesá: doprava, hore, dozadu v m
const ZIVOT = 16, ZIVOT_L = 9; // s, na mobile menej

export class AkroDym {
  /** lahke = mobil: menej a redšie obláčiky */
  constructor(scene, lahke) { this.scene = scene; this.N = lahke ? 480 : 2600; this.krok_ = lahke ? 1.9 : 0.8; this.ziv = lahke ? ZIVOT_L : ZIVOT; this.P = new Map(); this.i = 0; this.t = 0; this.do = -1; this.M = null; this.C = new THREE.Color(); }
  tvor() {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1), a = (n, k) => { const b = new THREE.InstancedBufferAttribute(new Float32Array(this.N * k), k).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; }; g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    this.A = { kde: a('kde', 4), vie: a('vie', 3), far: a('far', 3) }; this.A.kde.array.fill(-1e6); g.instanceCount = this.N; this.u = { uCas: { value: 0 }, uZiv: { value: this.ziv } };
    const m = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false }); m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 kde; attribute vec3 vie, far; uniform float uCas, uZiv; varying vec3 vFar; varying vec2 vP; varying float vK;').replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);').replace('#include <project_vertex>', `float vek = uCas - kde.w, k = clamp(vek / uZiv, 0.0, 1.0), zije = step(0.0, vek) * step(vek, uZiv), h1 = fract(sin(kde.w * 91.7 + kde.x) * 437.5), h2 = fract(h1 * 57.3);
vec3 stred = kde.xyz + vie * vek + vec3(h1 - 0.5, h2 - 0.35, h2 - h1) * 2.4 * k; float vel = (1.0 + 4.4 * sqrt(k)) * (0.8 + 0.4 * h2) * zije; vFar = far; vP = position.xy * 2.0; vK = zije * 0.62 * pow(1.0 - k, 1.4) * smoothstep(0.0, 0.05, vek);
vec4 mvPosition = modelViewMatrix * vec4(stred, 1.0); mvPosition.xy += position.xy * vel; vK *= smoothstep(1.0, 5.0, -mvPosition.z); gl_Position = projectionMatrix * mvPosition;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFar; varying vec2 vP; varying float vK;').replace('#include <map_fragment>', 'float d = dot(vP, vP); if (d > 1.0 || vK < 0.004) discard; diffuseColor.rgb = vFar; diffuseColor.a = vK * (1.0 - d) * (1.0 - d);');
    }; m.customProgramCacheKey = () => 'akrodym'; this.M = new THREE.Mesh(g, m); this.M.frustumCulled = false; this.M.renderOrder = 5; this.scene.add(this.M);
  }
  /** pilot dymí: id, poloha T { x, y, z, a, r }, zdroje na stroji, farba 0xrrggbb, vietor [východ, juh] v m/s */
  pust(id, T, zdroje, farba, w) {
    if (!this.M) this.tvor(); const s = Math.sin(T.a), c = Math.cos(T.a), R = -(T.r || 0), cr = Math.cos(R), sr = Math.sin(R), p = this.P.get(id) || {}, B = zdroje.map(([x, y, z]) => { const X = x * cr - y * sr, Y = x * sr + y * cr; return [T.x + X * c + z * s, T.y + Y, T.z - X * s + z * c]; }); this.P.set(id, p);
    const st = p.B, D = st ? Math.hypot(B[0][0] - st[0][0], B[0][1] - st[0][1], B[0][2] - st[0][2]) : 0; if (!st || D > 60 || this.t - p.t > 0.5) { p.B = B; p.t = this.t; p.zv = 0; p.c = this.t; return; } const n = Math.floor((p.zv + D) / this.krok_), t0 = p.c; this.C.setHex(farba); const od = this.i, V = [(w && w[0]) || 0, (w && w[1]) || 0];
    for (let j = 1; j <= n; j++) { const k = Math.min(1, (j * this.krok_ - p.zv) / D), cas = t0 + (this.t - t0) * k; B.forEach((b, q) => { const o = st[q], i = this.i; this.A.kde.setXYZW(i, o[0] + (b[0] - o[0]) * k, o[1] + (b[1] - o[1]) * k, o[2] + (b[2] - o[2]) * k, cas); this.A.vie.setXYZ(i, V[0], -0.12, V[1]); this.A.far.setXYZ(i, this.C.r, this.C.g, this.C.b); this.i = (i + 1) % this.N; }); }
    if (n) { const poc = n * B.length; for (const a of Object.values(this.A)) { const z = a.itemSize; if (od + poc <= this.N) a.addUpdateRange(od * z, poc * z); else { a.addUpdateRange(od * z, (this.N - od) * z); a.addUpdateRange(0, this.i * z); } a.needsUpdate = true; } this.do = this.t + this.ziv; }
    p.zv += D - n * this.krok_; p.B = B; p.t = p.c = this.t;
  }
  /** raz za snímku pred pust(); raw = počiatok krajiny, po jeho zmene staré stopy zmiznú */
  krok(dt, raw) { this.t += dt; if (raw !== this.raw) { this.raw = raw; this.zmaz(); } if (!this.M) return; if (this.t > this.do && this.do >= 0) return this.zmaz(); this.u.uCas.value = this.t; }
  zmaz() { this.P.clear(); this.i = 0; this.do = -1; this.t = 0; if (!this.M) return; this.scene.remove(this.M); this.M.geometry.dispose(); this.M.material.dispose(); this.M = null; }
}
