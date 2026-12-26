// Červené výstražné svetlá na vysokých komínoch a vežiach: blikajúce alebo stále svietiace, vidno ich aj z diaľky a vo dne.
import * as THREE from 'three';
import { SVET } from './dym.js';

let MAT = null;
function material() {
  return MAT || (MAT = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: SVET.uT, uNight: SVET.uNight },
    vertexShader: `attribute vec4 il; uniform float uT,uNight; varying vec2 vU; varying float vJ;
void main(){ vec4 mv=modelViewMatrix*vec4(il.xyz,1.0); float d=length(mv.xyz), f=fract(uT/2.0);
  vJ=il.w>0.5?0.04+0.96*smoothstep(0.0,0.10,f)*(1.0-smoothstep(0.42,0.60,f)):0.85; vJ*=exp(-d*0.00006);   // bliká raz za dve sekundy
  mv.xyz*=1.0-min(0.5,1.6/d); mv.xy+=position.xy*max(1.25,d*0.0030)*(1.0+0.35*uNight); vU=position.xy; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uNight; varying vec2 vU; varying float vJ;
void main(){ float d=length(vU); if(d>1.0) discard; float r=0.58-0.08*uNight, j=smoothstep(r,r*0.55,d), z=pow(1.0-d,2.6)*(0.22+0.12*uNight);
  vec3 c=mix(vec3(1.0,0.02,0.015),vec3(1.0,0.42,0.34),smoothstep(r*0.6,0.0,d)*0.7)*j+vec3(1.0,0.03,0.02)*z; gl_FragColor=vec4(c*vJ,(j*0.95+z*0.25)*vJ);
  #include <colorspace_fragment>
}` })); }

/** L = [[x, y, z, bliká 0/1], …] v osiach modelu */
export function vystrazne(L) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('il', new THREE.InstancedBufferAttribute(new Float32Array(L.flat()), 4)); g.instanceCount = L.length;
  const s = new THREE.Box3().setFromPoints(L.map((p) => new THREE.Vector3(p[0], p[1], p[2]))).getBoundingSphere(new THREE.Sphere()); s.radius += 60; g.boundingSphere = s;
  const m = new THREE.Mesh(g, material()); m.renderOrder = 6; m.raycast = () => {}; m.name = 'vystrazne'; return m;
}
