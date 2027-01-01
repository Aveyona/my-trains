// Drobné efekty z častíc: voda z hadice, para, dym, plamene, iskry, prach a kvapky. Všetko je jedno kreslenie.
import * as THREE from 'three';
import { SVET, VIETOR } from './dym.js';

/** [život s, veľkosť na začiatku a konci v m, tiaž, odpor vzduchu, farba, krytie, svieti] */
const DRUH = {
  dych: [1.3, 0.07, 0.42, -0.12, 1.4, [0.32, 0.33, 0.34], 0.2, 0],
  hmla: [6, 2.2, 6, -0.09, 0.35, [0.3, 0.31, 0.32], 0.3, 0],
  voda: [0.9, 0.07, 0.42, 9.8, 0.25, [0.48, 0.58, 0.68], 0.5, 0], para: [2.4, 0.4, 2.4, -0.9, 0.9, [0.5, 0.52, 0.54], 0.24, 0], dym: [4.2, 0.35, 3.0, -1.3, 0.55, [0.13, 0.13, 0.14], 0.5, 0], biely: [3.4, 0.3, 2.2, -0.8, 0.7, [0.3, 0.3, 0.31], 0.26, 0],
  ohen: [0.55, 0.42, 0.1, -3.2, 0.8, [1.0, 0.42, 0.08], 0.75, 1], iskry: [0.75, 0.05, 0.025, 7.5, 0.4, [1.0, 0.68, 0.25], 1, 1], sneh: [0.9, 0.09, 0.22, 6.5, 0.4, [0.86, 0.9, 0.95], 0.85, 0], prach: [1.5, 0.15, 1.1, 0.3, 1.8, [0.52, 0.47, 0.4], 0.32, 0], zrno: [0.7, 0.05, 0.06, 9, 0.2, [0.78, 0.6, 0.25], 0.9, 0], strk: [0.8, 0.09, 0.3, 9, 0.5, [0.34, 0.32, 0.29], 0.75, 0], substrat: [0.8, 0.07, 0.26, 9, 0.5, [0.16, 0.1, 0.06], 0.8, 0], repa: [0.8, 0.15, 0.13, 9, 0.2, [0.5, 0.4, 0.27], 0.95, 0], uhlie: [0.8, 0.09, 0.3, 9, 0.5, [0.06, 0.06, 0.065], 0.75, 0], piliny: [0.9, 0.05, 0.05, 9, 0.8, [0.8, 0.62, 0.36], 0.9, 0], kvapky: [0.6, 0.06, 0.05, 9.8, 0, [0.5, 0.56, 0.3], 0.8, 0], strek: [0.6, 0.12, 0.85, 2.6, 1.6, [0.42, 0.46, 0.5], 0.2, 0], lupene: [2.6, 0.035, 0.035, 0.9, 1.7, [0.95, 0.78, 0.84], 0.95, 0], blesk: [0.12, 1.6, 2.2, 0, 0, [1, 1, 1], 0.9, 1],
};
class Efekty {
  constructor(max = 900) {
    this.max = max; this.L = []; const g = this.g = new THREE.BufferGeometry(); for (const [k, n] of [['position', 3], ['ac', 4], ['as', 2]]) { const a = new THREE.BufferAttribute(new Float32Array(max * n), n); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } g.setDrawRange(0, 0);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uNight: SVET.uNight || { value: 0 }, uH: { value: 800 } },
      vertexShader: 'attribute vec4 ac; attribute vec2 as; uniform float uH; varying vec4 vC; varying float vS; void main(){ vC=ac; vS=as.y; vec4 p=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*p; gl_PointSize=clamp(as.x*uH*projectionMatrix[1][1]/max(0.1,-p.z),1.0,420.0); }',
      fragmentShader: 'uniform float uNight; varying vec4 vC; varying float vS; void main(){ float d=length(gl_PointCoord-0.5)*2.0; if(d>1.0) discard; float a=vC.a*(1.0-d*d)*(1.0-0.35*d); vec3 c=vC.rgb*(vS>0.5?1.0:1.0-0.78*uNight); gl_FragColor=vec4(c*a,vS>0.5?a*0.15:a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    this.o = new THREE.Points(g, m); this.o.frustumCulled = false; this.o.renderOrder = 6; this.o.visible = false; this.m = m;
  }
  /** n častíc z bodu P rýchlosťou v, roz = náhodný rozptyl rýchlosti, r = rozptyl miesta */
  daj(druh, P, v, n = 1, roz = 0.4, r = 0.05) { const D = DRUH[druh], q = () => Math.random() - 0.5; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); for (let i = 0; i < n && this.L.length < this.max; i++) this.L.push({ D, t: 0, z: D[0] * (0.75 + Math.random() * 0.5), x: P[0] + q() * r * 2, y: P[1] + q() * r, zz: P[2] + q() * r * 2, vx: v[0] + q() * roz * 2, vy: v[1] + q() * roz * 2, vz: v[2] + q() * roz * 2 }); }
  krok(dt, vyska = 800) {
    if (!this.L.length) { this.o.visible = false; return; } this.m.uniforms.uH.value = vyska / 2; const { position: P, ac: C, as: S } = this.g.attributes; let n = 0; const W = VIETOR.value;
    this.L = this.L.filter((q) => { q.t += dt; if (q.t > q.z) return false; const D = q.D, o = Math.exp(-D[4] * dt); q.vx *= o; q.vz *= o; q.vy = q.vy * o - D[3] * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.zz += q.vz * dt; if (D[3] < 0.5) { const u = Math.min(1, q.t * 1.5) * dt * (D[3] < 0 ? 1 : 0.5); q.x += W.x * u; q.zz += W.y * u; } /* dym, paru, hmlu a prach odnáša vietor sveta, ťažké kvapky a zrno nie */ const k = q.t / q.z, c = D[5]; P.setXYZ(n, q.x, q.y, q.zz); C.setXYZW(n, c[0], c[1], c[2], D[6] * Math.min(1, k * 8) * (1 - k)); S.setXY(n, D[1] + (D[2] - D[1]) * k, D[7]); n++; return true; });
    this.g.setDrawRange(0, n); for (const [a, v] of [[P, 3], [C, 4], [S, 2]]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * v); a.needsUpdate = true; } this.o.visible = n > 0;
  }
  zmaz() { this.L = []; this.o.visible = false; }
}
let E = null;
/** jedny efekty pre celú hru */
export function efekty(scene) { if (!E) E = new Efekty(); if (scene && E.o.parent !== scene) scene.add(E.o); return E; }
