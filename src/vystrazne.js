// Červené výstražné svetlá na vysokých komínoch a vežiach: blikajúce alebo stále svietiace, vidno ich aj z diaľky a vo dne, v noci silnejšie.
// Jedno pravidlo pre celú mapu (podľa leteckého predpisu L 14, hlava 6): komín od 45 m bliká na vrchu a najviac po 52 m má nižšie po obvode stále svetlá. Nižšie komíny svetlo nemajú.
// Komíny v modeloch nájde osadKominy() samo, nové modely preto nemusia robiť nič. Skúška: tools/skusky/kominy.mjs.
import * as THREE from 'three';
import { SVET } from './dym.js';

let MAT = null;
function material() {
  return MAT || (MAT = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: SVET.uT, uNight: SVET.uNight },
    vertexShader: `attribute vec4 il; uniform float uT,uNight; varying vec2 vU; varying float vJ;
void main(){ vec4 mv=modelViewMatrix*vec4(il.xyz,1.0); float d=length(mv.xyz), f=fract(uT/2.0);
  vJ=il.w>0.5?0.04+0.96*smoothstep(0.0,0.10,f)*(1.0-smoothstep(0.42,0.60,f)):0.85; vJ*=exp(-d*0.00006)*(0.88+0.12*uNight);   // bliká raz za dve sekundy
  mv.xyz*=1.0-min(0.5,1.6/d); mv.xy+=position.xy*max(1.25,d*0.0030)*(1.0+0.35*uNight)*(il.w>0.5?1.35:1.0); vU=position.xy; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uNight; varying vec2 vU; varying float vJ;
void main(){ float d=length(vU); if(d>1.0) discard; float r=0.58-0.08*uNight, j=smoothstep(r,r*0.55,d), z=pow(1.0-d,2.6)*(0.22+0.12*uNight);
  vec3 c=mix(vec3(1.0,0.02,0.015),vec3(1.0,0.42,0.34),smoothstep(r*0.6,0.0,d)*0.7)*j+vec3(1.0,0.03,0.02)*z; gl_FragColor=vec4(c*vJ,(j*0.95+z*0.25)*vJ);
  #include <colorspace_fragment>
}` })); }

/** L = [[x, y, z, bliká 0/1], …] v osiach modelu */
export function vystrazne(L) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('il', new THREE.InstancedBufferAttribute(new Float32Array(L.flat()), 4)); g.instanceCount = L.length;
  const s = new THREE.Box3().setFromPoints(L.map((p) => new THREE.Vector3(p[0], p[1], p[2]))).getBoundingSphere(new THREE.Sphere()); s.radius += 60; g.boundingSphere = s;
  const m = new THREE.Mesh(g, material()); m.renderOrder = 6; m.raycast = () => {}; m.name = 'vystrazne'; m.userData.L = L; return m;
}

/** od akej výšky má komín svetlá a najväčší odstup ich radov */ export const VYSOKY = 45; const RAD = 52;
/** svetlá komína: päta x, y, z, výška h, R(výška nad pätou) = polomer; v každom rade štyri dookola, aby ich bolo vidno zo všetkých strán */
export function svetlaKomina(x, y, z, h, R, od = 0.7) {
  const L = []; if (h < VYSOKY) return L; const n = Math.ceil(h / RAD);
  for (let i = n; i > 0; i--) { const v = i === n ? h - 2 : h * i / n, r = R(v) + od; for (let k = 0; k < 4; k++) { const a = 0.6 + k * Math.PI / 2; L.push([x + Math.cos(a) * r, y + v, z + Math.sin(a) * r, i === n ? 1 : 0]); } } return L;
}
/** štíhle zvislé valce skladačky (Stavbar.valce) pospájané do komínov: [{ x, z, y0, y1, R }] od výšky VYSOKY nad nulou modelu */
export function kominy(b) {
  const O = []; for (const v of b.valce || []) { let o = O.find((q) => Math.hypot(q.x - v.x, q.z - v.z) < 0.3); if (!o) O.push(o = { x: v.x, z: v.z, V: [] }); o.V.push(v); }
  const K = []; for (const o of O) { o.V.sort((p, q) => p.y0 - q.y0); let k = null; const daj = () => { if (!k || k.y1 < VYSOKY) return; const T = k.V.filter((v) => v.y1 - v.y0 > 2.5), h = k.y1 - k.y0, R = (y) => { let r = 0; for (const v of T) if (y >= v.y0 - 0.6 && y <= v.y1 + 0.6) r = Math.max(r, v.r0 + (v.r1 - v.r0) * Math.max(0, Math.min(1, (y - v.y0) / (v.y1 - v.y0)))); return r; }, r = R(k.y1 - 2); if (r > 0.3 && h > 25 && h > r * 10) K.push({ x: o.x, z: o.z, y0: k.y0, y1: k.y1, R }); };
    for (const v of o.V) { if (k && v.y0 < k.y1 + 0.6) { k.V.push(v); k.y1 = Math.max(k.y1, v.y1); } else { daj(); k = { y0: v.y0, y1: v.y1, V: [v] }; } } daj(); } return K;
}
/** doplní svetlá komínom modelu, ktoré ich ešte nemajú; G = skupina modelu, b = jeho skladačka (pred zostavením siete) */
export function osadKominy(G, b) {
  const K = kominy(b); if (!K.length) return 0; const M = [], w = new THREE.Vector3(), L = []; G.updateMatrixWorld(true); const inv = G.matrixWorld.clone().invert(); G.traverse((o) => { if (o.name === 'vystrazne') for (const p of o.userData.L) M.push(w.set(p[0], p[1], p[2]).applyMatrix4(o.matrixWorld).applyMatrix4(inv).clone()); });
  for (const k of K) { if (M.some((p) => p.y > k.y1 - 20 && Math.hypot(p.x - k.x, p.z - k.z) < k.R(k.y1 - 2) + 4)) continue; const S = svetlaKomina(k.x, 0, k.z, k.y1, k.R, 1.3).filter((p) => p[1] > k.y0 + 3); L.push(...S);
    for (const [x, y, z] of S) { const r = Math.hypot(x - k.x, z - k.z), t = (r - 1.5) / r; b.rod([k.x + (x - k.x) * t, y - 0.35, k.z + (z - k.z) * t], [x, y - 0.35, z], 0.06, 0x6c7276, 4).box(x, y, z, 0.5, 0.55, 0.5, 0x8e1512); } } // lampa na konzole
  if (L.length) G.add(vystrazne(L)); return L.length;
}
