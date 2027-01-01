// Biely dym (para) z továrenských komínov: oblaky počíta grafická karta, stúpajú, rozširujú sa, vietor ich odnáša a miznú.
import * as THREE from 'three';

/** čas, slnko a obloha spoločné s krajinou; naplní ich land.js */
export const SVET = {};
/** Vietor sveta [na východ, na juh] v m/s aj s nárazmi: jeden pre všetko, čo sa podľa neho hýbe (dym z komínov a rušňov, drobné častice, tráva). Nastavuje ho počasie (src/pocasie.js) z toho istého vetra, ktorý cíti let
 *  a ukazuje hra: skutočný, na Choči vo vlakoch južný, v My Planes podľa zvoleného počasia. V shaderi je to uniform uV, v kóde VIETOR.value. */
export const VIETOR = { value: new THREE.Vector2(1.8, 0.8) };
/** diel (rukáv, vlajka) sa sám natáča po vetre sveta: +x dielu ukazuje, kam fúka. a0 = smer v bezvetrí, rodič smie byť otočený len okolo zvislej osi, sklon = o koľko v bezvetrí ovisne (rad) */
export const poVetre = (o, a0 = 0, sklon = 0) => {
  o.rotation.order = 'YZX'; o.rotation.y = a0; let a = a0;
  o.onBeforeRender = () => { const W = VIETOR.value, s = Math.hypot(W.x, W.y), t = performance.now() / 1000; let c = s > 0.3 ? Math.atan2(-W.y, W.x) - (o.parent ? o.parent.rotation.y : 0) : a0, d = c - a; d -= Math.round(d / 6.2832) * 6.2832; a += d * 0.06; o.rotation.y = a + Math.sin(t * 3.1 + o.id) * (0.04 + Math.min(s, 8) * 0.014); if (sklon) o.rotation.z = -sklon * (1 - Math.min(1, s / 6)); o.updateMatrixWorld(); };
  return o;
};
let MAT = null;
function material() {
  return MAT || (MAT = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: SVET.uT, uSun: SVET.uSun, uSunC: SVET.uSunC, uZen: SVET.uZen, uHor: SVET.uHor, uNight: SVET.uNight, uV: VIETOR },
    vertexShader: `attribute vec4 ia; attribute vec3 iv; uniform float uT; uniform vec3 uSun; uniform vec2 uV; varying vec2 vU; varying float vA,vS,vD; varying vec3 vL;
void main(){
  float zi=iv.z, a=fract(uT/zi+ia.x), s=a*zi, r0=iv.x, q=ia.y*6.2832+floor(uT/zi+ia.x)*2.4;
  float vie=0.75+0.25*sin(uT*0.05+ia.x*1.5);                                  // poryvy vetra
  vec3 p=vec3(0.0); p.y=46.0*(1.0-exp(-s/8.0))+s*0.75; float sv=length(uV), dl=iv.y/4.5*clamp(sv,0.4,11.0)*vie*(s-5.0*(1.0-exp(-s/5.0))); vec2 sm=sv>0.05?uV/sv:vec2(1.0,0.0); // dym ide tam, kam fúka vietor sveta, v bezvetrí stúpa skoro kolmo
  p.xz=sm*dl+vec2(-sm.y,sm.x)*dl*(0.10*sin(uT*0.03+a*2.0)); p.y*=1.0-0.35*smoothstep(4.0,11.0,sv);
  float roz=r0*0.35+s*0.13; p+=vec3(cos(q),sin(q*1.7)*0.6,sin(q))*roz*(0.35+0.65*ia.z)*min(1.0,s/3.0);
  float R=r0*1.7+s*0.62*(0.7+0.6*ia.z);
  vec4 mv=modelViewMatrix*vec4(p,1.0); mv.xy+=position.xy*R; vD=-mv.z;
  vU=position.xy; vS=ia.w; vA=smoothstep(0.0,0.02,a)*pow(1.0-a,1.1)*0.9; vL=normalize((viewMatrix*vec4(uSun,0.0)).xyz);
  gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uSunC,uZen,uHor; uniform float uNight,uT; varying vec2 vU; varying float vA,vS,vD; varying vec3 vL;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  float d=length(vU); if(d>1.0) discard; vec2 w=vU*2.1+vS*37.0+vec2(0.0,uT*0.05);
  float f=n(w)*0.55+n(w*2.3)*0.29+n(w*4.9)*0.16, k=smoothstep(0.98,0.42,d+(f-0.5)*0.85);
  vec3 N=normalize(vec3(vU+(f-0.5)*0.8,sqrt(max(0.05,1.0-d*d)))); float l=0.5+0.5*dot(N,vL);
  vec3 c=vec3(0.93,0.94,0.96)*(uSunC*(0.30+0.62*l)+uZen*0.45+uHor*0.55); c=mix(c,vec3(dot(c,vec3(0.3,0.55,0.15)))*vec3(0.92,0.97,1.08)*0.42,uNight);
  c=mix(uHor,c,exp(-pow(vD*0.00005,2.0))); gl_FragColor=vec4(c,k*vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` })); }

/** oblak nad komínom: x, y, z = ústie, r = polomer ústia, vietor v m/s (na východ), zivot = sekundy, kým oblak zmizne */
export function dymKomina(x, y, z, r = 3, vietor = 4.5, zivot = 52, N = 190) {
  const g = new THREE.InstancedBufferGeometry(), A = new Float32Array(N * 4), B = new Float32Array(N * 3), q = (i, k) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (let i = 0; i < N; i++) { A.set([(i + q(i, 3) * 0.6) / N, q(i, 1), q(i, 2), q(i, 4)], 4 * i); B.set([r, vietor, zivot], 3 * i); }
  g.setAttribute('ia', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iv', new THREE.InstancedBufferAttribute(B, 3)); g.instanceCount = N; const L = vietor * zivot; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 40, 0), Math.max(L, 11 / 4.5 * L * 0.6) + 70); /* vietor môže fúkať na každú stranu */
  const m = new THREE.Mesh(g, material()); m.position.set(x, y, z); m.renderOrder = 5; m.raycast = () => {}; m.name = 'dym'; return m;
}
