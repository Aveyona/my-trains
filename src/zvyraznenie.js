// Zvýraznenie tratí v map editore: každá koľaj má červenú čiaru, svetlomodrú tam, kde sú budovy a ploty podľa mapy a leteckých snímok (assets/okraj),
// a tmavomodrú tam, kde sú domy upravené podľa fotografií (src/hotove.json). Čiara má aj z diaľky stálu hrúbku na obrazovke.
// Cez kopce, stromy, domy a tunely presvitá slabšie, takže trať sa nikde nestratí.
import * as THREE from 'three';
import HOTOVE from './hotove.json';
import OKRAJ from './okraj-zoznam.json';

const DL = new Set(OKRAJ), PI = Math.PI;

const VS = `attribute vec3 a; attribute vec3 b; attribute float hl; attribute float mo; varying float vM; uniform vec2 uRoz; uniform float uPx; varying float vK;
void main(){ vM=mo;
  vec4 A=modelViewMatrix*vec4(a,1.0), B=modelViewMatrix*vec4(b,1.0); float n=-0.3;
  if(A.z>n&&B.z>n){ gl_Position=vec4(2.0,2.0,2.0,1.0); return; }
  if(A.z>n) A=mix(A,B,(A.z-n)/(A.z-B.z)); else if(B.z>n) B=mix(B,A,(B.z-n)/(B.z-A.z));
  vec4 P=projectionMatrix*A, Q=projectionMatrix*B; vec2 p=P.xy/P.w*uRoz, q=Q.xy/Q.w*uRoz, d=q-p; float l=length(d); d=l>0.001?d/l:vec2(1.0,0.0);
  vec4 C=position.x<0.5?A:B, c=position.x<0.5?P:Q; float m=projectionMatrix[1][1]*uRoz.y/c.w;      // počet bodov na meter v tejto vzdialenosti
  float w=max(uPx*mix(0.8,1.3,hl),0.9*m*0.5);                                                    // zblízka široká 0,9 m
  vec2 o=(vec2(-d.y,d.x)*position.y+d*(position.x*2.0-1.0)*0.5)*w; c.xy+=o/uRoz*c.w;
  vec4 blizsie=projectionMatrix*vec4(C.xyz*(1.0-min(0.02,(0.4+min(14.0,-C.z*0.01))/max(1.0,-C.z))),1.0); c.z=blizsie.z/blizsie.w*c.w; // terén v diaľke je hrubší, preto malý posun ku kamere
  gl_Position=c; }`, FS = 'uniform float uKr; uniform vec3 uZap; varying float vM; void main(){ bool f=vM>1.5&&uZap.y>0.5, o=vM>0.5&&uZap.z>0.5; if(!f&&!o&&uZap.x<0.5) discard; gl_FragColor=vec4(f?vec3(0.03,0.2,1.0):o?vec3(0.1,0.78,1.0):vec3(1.0,0.04,0.04),uKr); }';

export class Zvyraznenie {
  constructor(scene, net, cam) {
    Object.assign(this, { net, cam, G: new THREE.Group(), on: false, gen: -1, n: 0 }); this.G.visible = false; scene.add(this.G); const u = this.u = { uRoz: { value: new THREE.Vector2(800, 450) }, uPx: { value: 1.7 }, uZap: { value: new THREE.Vector3(1, 0, 0) } };
    const mat = (kr, f) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { ...u, uKr: { value: kr } }, transparent: true, depthWrite: false, depthFunc: f, side: THREE.DoubleSide, toneMapped: false }); this.M = [mat(0.3, THREE.GreaterDepth), mat(1, THREE.LessEqualDepth)];
  }
  /** cervene = všetky trate, modre = domy podľa fotografií, okolie = budovy podľa mapy */
  zap(cervene, modre, okolie) { const on = !!(cervene || modre || okolie); this.u.uZap.value.set(cervene ? 1 : 0, modre ? 1 : 0, okolie ? 1 : 0); this.on = this.G.visible = on; if (on) this.doplnit(); }
  /** leží bod trate pri hotovom úseku? do 90 m od jeho osi alebo do 450 m od krajnej stanice */
  hotovy(x, z) {
    if (!this.H) { const X = (q) => this.net.X(q * 1e7), Z = (q) => this.net.Z(q * 1e7), dv = (L) => L.reduce((o, v, i) => (i % 2 ? o[o.length - 1].push(Z(v)) : o.push([X(v)]), o), []); this.H = HOTOVE.map((h) => ({ k: dv(h.k), p: dv(h.p) })); }
    return this.H.some((h) => h.k.some((q) => Math.hypot(q[0] - x, q[1] - z) < 450) || h.p.some((q, i) => { const r = h.p[i + 1]; if (!r) return false; const dx = r[0] - q[0], dz = r[1] - q[1], t = Math.max(0, Math.min(1, ((x - q[0]) * dx + (z - q[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(q[0] + dx * t - x, q[1] + dz * t - z) < 90; }));
  }
  /** má dlaždica s týmto miestom budovy podľa skutočnosti? */
  okolie(x, z) { const { lon, lat, kx, ky } = this.net.raw, lo = lon + x / kx, la = (lat - z / ky) * PI / 180; return DL.has(Math.floor((lo + 180) / 360 * 2048) + '_' + Math.floor((1 - Math.asinh(Math.tan(la)) / PI) / 2 * 2048)); }
  /** pridá čiary pre koľaje, ktoré sa odvtedy načítali */
  doplnit() {
    const { net } = this; if (this.gen !== net.gen) { this.gen = net.gen; this.n = 0; this.H = null; for (const m of [...this.G.children]) { this.G.remove(m); m.geometry.dispose(); } }
    if (this.n >= net.list.length) return; const a = [], b = [], hl = [], mo = [];
    for (; this.n < net.list.length; this.n++) { const E = net.list[this.n]; let p = null; for (let k = 0; k < E.n; k++) { const m = k ? Math.max(1, Math.ceil((E.s[k] - E.s[k - 1]) / 50)) : 1; for (let t = k ? 1 : m; t <= m; t++) { const f = t / m, j = k ? k - 1 : 0, s = E.s[j] + (E.s[k] - E.s[j]) * f, q = [E.x[j] + (E.x[k] - E.x[j]) * f, net.y(E.i, s) + 0.25, E.z[j] + (E.z[k] - E.z[j]) * f]; if (p) { a.push(...p); b.push(...q); hl.push(E.main ? 1 : 0); { const mx = (p[0] + q[0]) / 2, mz = (p[2] + q[2]) / 2; mo.push(this.hotovy(mx, mz) ? 2 : this.okolie(mx, mz) ? 1 : 0); } } p = q; } } }
    if (!hl.length) return; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a', new THREE.InstancedBufferAttribute(new Float32Array(a), 3)); g.setAttribute('b', new THREE.InstancedBufferAttribute(new Float32Array(b), 3)); g.setAttribute('hl', new THREE.InstancedBufferAttribute(new Float32Array(hl), 1)); g.setAttribute('mo', new THREE.InstancedBufferAttribute(new Float32Array(mo), 1)); g.instanceCount = hl.length;
    this.M.forEach((m, i) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 20 + i; o.raycast = () => {}; this.G.add(o); });
  }
  velkost(w, h) { this.u.uRoz.value.set(w / 2, h / 2); }
}
