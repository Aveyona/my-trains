// Kreslenie áut pre premávku a parkoviská: podrobný model nablízko, ľahký do diaľky, všetko hromadne. Modely sú vo vozidla.js.
import * as THREE from 'three';
import { model, DRUHY, pred } from './vozidla.js';
import { autoSvetla } from './svetla.js';

export { DRUHY };
export const FARBY = [0xe9eaec, 0xb9bdc2, 0x2a2d31, 0x5d646b, 0x9c1f1f, 0x1f3f7a, 0x2f5f3f, 0xc9b27a, 0x7a2a1c, 0x3f6f9a, 0xf2f2ef, 0x16181b, 0x8d949b, 0x243a5e, 0xb5442a];
const T = 0x0d0d0e;
/** dážď 0–1 pre všetky vozidlá: podľa neho idú stierače (dazd.js) */
export const DAZD = { value: 0 };

/** kolesá a karoséria zásahových áut (zasah.js) */
export function wheels(b, w, zs, r = 0.32) { for (const s of [-1, 1]) for (const z of zs) { b.rod([s * (w - 0.2), r, z], [s * (w + 0.005), r, z], r, T, 14); b.rod([s * (w + 0.005), r, z], [s * (w + 0.012), r, z], r * 0.6, 0x8e9294, 10); } }
/** karoséria z bočného obrysu [z, y], predok = −z */
export function shell(b, prof, w, col, inset = 0) { const n = prof.length; for (let i = 0; i < n; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[(i + 1) % n], x = (y) => w - inset * Math.max(0, y - 0.9); b.quad([-x(y0), y0, z0], [-x(y1), y1, z1], [x(y1), y1, z1], [x(y0), y0, z0], col); }
  const c = [prof.reduce((a, p) => a + p[0], 0) / n, prof.reduce((a, p) => a + p[1], 0) / n]; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[(i + 1) % n], X = (y) => s * (w - inset * Math.max(0, y - 0.9)), a = [X(y0), y0, z0], d = [X(y1), y1, z1], m = [X(c[1]), c[1], c[0]]; if (s > 0) b.tri(m, a, d, col); else b.tri(m, d, a, col); } }

/** osobné auto na autovozeň */
export const car = () => model(0, true);
// v diaľke nad DALEKO m stačí jeden tvar pre podobné vozidlá natiahnutý na ich rozmer: na obraze majú pár bodov a kreslia sa jedným príkazom
const DALEKO = 240, PODOBNE = { 1: [0, 5, 6, 7, 8, 20], 3: [9, 17, 18, 19, 22] }, ZASTUP = {}; for (const z in PODOBNE) for (const k of PODOBNE[z]) ZASTUP[k] = +z;
const roz = (k) => { const g = tvar(k, 1); if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox.max; }, MIERKA = {}, mierka = (k) => MIERKA[k] || (MIERKA[k] = ((a, b) => new THREE.Vector3(a.x / b.x, a.y / b.y, a.z / b.z))(roz(k), roz(ZASTUP[k])));
const BLIZKO = 85, NB = 40; // odkiaľ sa kreslí podrobný model a koľko najviac z jedného druhu
/** jeden materiál pre všetky vozidlá: lak, sklo, guma aj svetlá podľa vrcholov, stav auta podľa inštancie; st = [prejdené metre, predné svetlá, zadné svetlá, smerovka] */
function material() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.3 }); m.customProgramCacheKey = () => 'vozidla'; m.cas = { value: 0 }; m.onBeforeCompile = (s) => {
    s.uniforms.uCas = m.cas; s.uniforms.uDaz = DAZD;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 kl; attribute float mt; attribute vec4 st; uniform float uCas,uDaz; varying float vMt; varying vec3 vSt; varying vec4 vB; varying float vHo;').replace('#include <color_vertex>', 'vColor=color; if(mt<0.5) vColor*=instanceColor; vMt=mt; vSt=st.yzw; vB=vec4(0.0); if(kl.z<0.0&&kl.z>-1.5){ vec3 q=position-vec3(0.0,kl.xy); vB=vec4(q.x,dot(q,vec3(0.0,0.98822,-0.153)),dot(q,vec3(0.0,0.153,0.98822)),1.0); }').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHo=normal.y;\n#ifdef USE_INSTANCING\nvHo=normalize((instanceMatrix*vec4(normal,0.0)).xyz).y;\n#endif\n/* koleso */ if(kl.z>0.0){ float q=-st.x/kl.z,c=cos(q),s=sin(q); vec2 d=transformed.yz-kl.xy; transformed.yz=kl.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c); } else if(kl.z<-1.5&&uDaz>0.03&&st.y>0.01){ /* stierač */ float a=(0.5-0.5*cos((uCas+instanceColor.x*7.0)*mix(2.6,6.2,uDaz)))*1.45,c=cos(a),s=sin(a); vec2 d=transformed.xy-kl.xy,e=vec2(d.x*c+d.y*s,-d.x*s+d.y*c); transformed.xy=kl.xy+e; transformed.z+=(e.y-d.y)*(-2.0-kl.z)-0.012*s; }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCas; varying float vMt; varying vec3 vSt; varying vec4 vB; varying float vHo;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat sne=0.0; /* sneh na streche a kapote, námraza na sklách; po oškrabaní sklá ostanú čisté */ if(vSt.z<-1.5){ sne=smoothstep(0.55,0.86,vHo); if(vMt>0.5&&vMt<1.5) sne=max(sne,0.82)*clamp(-vSt.z-2.0,0.0,1.0); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),sne); }\nif(vB.w>0.5&&fract(atan(vB.y,vB.x)/3.14159265+vB.z*0.42-uCas*0.22)>0.2) diffuseColor.rgb=vec3(0.72,0.72,0.69);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(vMt>0.5&&vMt<1.5) roughnessFactor=0.05; else if(vMt>1.5&&vMt<2.5) roughnessFactor=0.85; roughnessFactor=mix(roughnessFactor,0.95,sne);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif(vMt>0.5&&vMt<1.5) metalnessFactor=0.7; else if(vMt>1.5&&vMt<2.5) metalnessFactor=0.0; metalnessFactor*=1.0-sne;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vMt>2.5&&vMt<3.5) totalEmissiveRadiance+=vec3(1.0,0.95,0.84)*vSt.x; else if(vMt>3.5&&vMt<4.5) totalEmissiveRadiance+=vec3(1.0,0.0,0.0)*vSt.y; else if((vMt>4.5&&vMt<5.5&&vSt.z<-0.5&&vSt.z>-1.5)||(vMt>5.5&&vMt<6.5&&vSt.z>0.5)) totalEmissiveRadiance+=vec3(1.0,0.3,0.0)*1.1; else if(vMt>10.5){ if(fract(uCas*1.1)<0.4) totalEmissiveRadiance+=vec3(1.0,0.42,0.02)*2.2; } else if(vMt>8.5){ float f=fract(uCas*1.25+(vMt>9.5?0.5:0.0)); if(f<0.09||(f>0.17&&f<0.26)) totalEmissiveRadiance+=vec3(0.06,0.24,1.0)*2.6; } else if(vMt>7.5) totalEmissiveRadiance+=vColor*0.9;'); };
  return m;
}
const TVARY = []; // siete sú spoločné pre premávku aj parkoviská
const tvar = (k, j) => { const q = TVARY[k] || (TVARY[k] = []); return q[j] || (q[j] = model(k, !j)); };

/** hromadné kreslenie áut */
export class Flota {
  constructor(scene, max, shadow = true) {
    this.scene = scene; this.max = max; this.mat = material();
    const siet = (k, j) => { const n = j ? max : Math.min(max, NB), g = new THREE.BufferGeometry(), z = tvar(k, j); for (const a in z.attributes) g.setAttribute(a, z.attributes[a]); const o = new THREE.InstancedMesh(g, this.mat, n); g.setAttribute('st', (o.st = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4))); for (const a of [o.st, o.instanceMatrix]) a.setUsage(THREE.DynamicDrawUsage); o.count = 0; o.kap = n; o.visible = false; o.frustumCulled = false; o.castShadow = shadow && !j; o.receiveShadow = !j; o.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(o); return o; };
    this.m = DRUHY.map((_, k) => siet(k, 0)); this.f = DRUHY.map((_, k) => siet(k, 1));
    this.sv = autoSvetla(scene, max); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(0, 0, 0, 'YXZ'); this._p = new THREE.Vector3(); this._1 = new THREE.Vector3(1, 1, 1); this._c = new THREE.Color(); this.n = DRUHY.map(() => [0, 0]);
  }
  /** cars: [{ k, x, y, z, a (smer), p (sklon), r (náklon), c (farba), ro (prejdené metre), brz, sm }], ox/oz = miestny počiatok, noc = svietia kužele, cam = odkiaľ sa hráč pozerá */
  draw(cars, ox, oz, noc, cam) {
    this.mat.cas.value = (performance.now() / 1000) % 1000; const n = this.n, blik = performance.now() % 760 < 400; for (const q of n) q[0] = q[1] = 0; this.sv.zac(ox, oz);
    for (const c of cars) {
      const dx = cam ? cam.x - c.x : 1e3, dz = cam ? cam.z - c.z : 0, D2 = dx * dx + dz * dz; let j = D2 < BLIZKO * BLIZKO ? 0 : 1; if (!j && n[c.k][0] >= this.m[c.k].kap) j = 1; const kr = j && cam && D2 > DALEKO * DALEKO && ZASTUP[c.k] !== undefined ? ZASTUP[c.k] : c.k, o = (j ? this.f : this.m)[kr], i = n[kr][j]; if (i >= o.kap) continue; n[kr][j]++;
      this._q.setFromEuler(this._e.set(c.p || 0, c.a, c.r || 0)); this._m.compose(this._p.set(c.x - ox, c.y, c.z - oz), this._q, kr === c.k ? this._1 : mierka(c.k)); o.setMatrixAt(i, this._m); o.setColorAt(i, this._c.setHex(c.c)); o.st.setXYZW(i, c.ro || 0, c.off ? 0 : noc ? 1.8 : 0.8, c.off ? 0 : c.brz ? 1.25 : noc ? 0.22 : 0.04, c.sn >= 0 ? -2 - c.sn : c.sm && blik ? c.sm : 0); // sn = námraza na sklách zaparkovaného auta v snehu, 1 až 0
      if (noc && !c.off && D2 < 1.4e6) { const h = pred(c.k) + 0.05, fx = -Math.sin(c.a), fz = -Math.cos(c.a); this._m.compose(this._p.set(c.x - ox + fx * h, c.y, c.z - oz + fz * h), this._q, this._1); this.sv.auto(this._m, c.x - ox, c.y + (c.k === 3 || c.k === 4 || c.k === 9 || c.k === 10 || c.k === 14 || c.k > 16 && c.k < 20 || c.k === 22 ? 0.2 : 0), c.z - oz, fx, fz, h, dx, dz, c.brz, c.k === 9 || c.k === 20 ? 1 : c.k === 10 || c.k === 21 ? 2 : 0, c.k === 11 || c.k === 16 ? 0.02 : 0.66); }
    }
    this.sv.hotovo(); for (const [j, M] of [this.m, this.f].entries()) M.forEach((o, k) => { const q = n[k][j]; o.count = q; o.visible = q > 0; if (!q) return; o.position.set(ox, 0, oz); for (const [a, v] of [[o.instanceMatrix, 16], [o.instanceColor, 3], [o.st, 4]]) { a.clearUpdateRanges(); a.addUpdateRange(0, q * v); a.needsUpdate = true; } }); // na kartu ide len to, čo sa naozaj kreslí
  }
  clear() { this.sv.zac(0, 0); this.sv.hotovo(); for (const o of [...this.m, ...this.f]) { o.count = 0; o.visible = false; } }
}
