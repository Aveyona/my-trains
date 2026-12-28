// Plochy s textúrou v metroch a nočné nasvietenie stien, spoločné pre hrady a kostoly.
import * as THREE from 'three';
import { SVET } from './dym.js';
import { PREL } from './nature.js';

const _c = new THREE.Color();
/** nočné nasvietenie teplým svetlom reflektorov zdola: steny najviac, skala a strecha len trochu; svieti od súmraku */
export function nasviet(m, sila) {
  const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.uHradN = SVET.uNight || { value: 0 }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uHradN;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float hn=smoothstep(0.35,0.85,uHradN), sv=0.62+0.38*sin(vSw.x*0.21+1.3*sin(vSw.z*0.17))*sin(vSw.z*0.19); vec3 nh=normalize(cross(dFdx(vSw),dFdy(vSw))); sv*=0.62+0.5*abs(nh.x*0.83+nh.z*0.56); totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.0,0.72,0.42)*(hn*sv*${sila.toFixed(2)}); }`); }; return m;
}
const CELY = { value: 1 };
/** plynulé vynáranie v diaľke: v poslednej sedmine dohľadu (atribút aR v metroch) sa stavba skladá z bodov ako les; bez atribútu je vidno celú */
export function vynaraj(m, podiel = CELY) {
  const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.uDohlad = podiel;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aR; uniform float uDohlad; varying float vVy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvVy=1.0; if(aR>0.0){ float dR=aR*uDohlad; vVy=clamp((dR-distance(modelMatrix[3].xz,cameraPosition.xz))/(dR*0.15),0.0,1.0); }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vVy; ' + PREL).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vVy<1.0&&prel(gl_FragCoord.xy)>=vVy) discard;'); }; return m;
}
/** odkiaľ v metroch stavbu vidno */
export function dohlad(g, R) { g.setAttribute('aR', new THREE.BufferAttribute(new Uint16Array(g.attributes.position.count).fill(R), 1)); return g; }
/** plochy s textúrou v metroch; normála sa zadáva, poradie bodov sa podľa nej opraví */
export class Plochy {
  constructor(m) { this.m = m; this.p = []; this.n = []; this.u = []; this.c = []; }
  tri(a, b, c, n, col) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let k = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...k); if (l < 1e-6) return; if (k[0] * n[0] + k[1] * n[1] + k[2] * n[2] < 0) { [b, c] = [c, b]; k = k.map((v) => -v); }
    _c.set(col); const N = k.map((v) => v / l), h = Math.hypot(N[0], N[2]), tx = h > 0.05 ? -N[2] / h : 1, tz = h > 0.05 ? N[0] / h : 0; for (const q of [a, b, c]) { this.p.push(...q); this.n.push(...N); this.c.push(_c.r, _c.g, _c.b); const s = q[0] * tx + q[2] * tz; this.u.push(s / this.m, (h > 0.05 ? q[1] / h : q[2]) / this.m); } }
  quad(a, b, c, d, n, col) { this.tri(a, b, c, n, col); this.tri(a, c, d, n, col); }
  /** vodorovná alebo šikmá plocha nad obrysom P, y = funkcia výšky */
  kryt(P, y, n, col) { const V = P.map((p) => new THREE.Vector2(p[0], p[1])); for (const t of THREE.ShapeUtils.triangulateShape(V, [])) this.tri(...t.map((i) => [P[i][0], y(P[i][0], P[i][1], i), P[i][1]]), n, col); }
  get prazdne() { return !this.p.length; }
  build() { const g = new THREE.BufferGeometry(); for (const [k, v, s] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.c, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, s)); return g; }
}
