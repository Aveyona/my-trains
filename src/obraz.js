// Dokončenie obrazu v PC Ultra: krajina sa nakreslí do pomocného obrazu aj s hĺbkou a grafická karta z neho dopočíta tmavšie kúty (pod vlakmi, strechami, pri múroch),
// odlesky okolia na mokrých plochách a žiaru lámp. Počíta to len karta: k stovkám kreslení pribudne najviac osem plôch cez celý obraz. Kabína sa kreslí až potom, rovno na plátno.
import * as THREE from 'three';
import { lenivo } from './lenive.js';

const VS = 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.0,1.0); }';
const HLBKA = `uniform sampler2D tH; uniform vec4 uP; /* near, far, dotyčnice polovičných uhlov */
float hl(vec2 u){ float d=texture2D(tH,u).x; return uP.x*uP.y/(uP.y-(uP.y-uP.x)*d); }
vec3 bod(vec2 u,float z){ return vec3((u*2.0-1.0)*uP.zw*z,-z); }`;
/** tmavé kúty: 8 vzoriek zblízka (kúty, štrbiny) a 8 zo širšieho okolia (pod vozňom, pod strechou) */
const KUTY = `varying vec2 vU; uniform vec2 uB; uniform float uD; ${HLBKA}
void main(){ vec2 vS=(floor(vU/uB)+0.5)*uB; /* presne na bod hĺbky, inak vznikne pás */ float z=hl(vS); if(z>uD){ gl_FragColor=vec4(1.0,z/uD,0.0,1.0); return; } vec3 p=bod(vS,z);
  vec2 dx=vec2(uB.x,0.0), dy=vec2(0.0,uB.y); vec3 a=bod(vS+dx,hl(vS+dx))-p, b=p-bod(vS-dx,hl(vS-dx)), c=bod(vS+dy,hl(vS+dy))-p, d=p-bod(vS-dy,hl(vS-dy));
  vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)); ivec2 q=ivec2(gl_FragCoord.xy)&3; float f=(float((q.x*4+q.y*7+q.x*q.y*3)&15)+0.5)/16.0*6.2832, s0=0.0, s1=0.0, mx=0.3*z*uP.w, r0=min(0.5,mx), r1=min(2.6,mx*1.5);
  for(int i=0;i<16;i++){ bool m=i<8; float k=(float(m?i:i-8)+0.5)/8.0, R=m?r0:r1, t=f+float(i)*2.39996; vec2 o=vec2(cos(t),sin(t))*R*sqrt(k)/(z*uP.zw*2.0); vec2 u=vS+o; if(u.x<0.0||u.y<0.0||u.x>1.0||u.y>1.0) continue;
    vec3 v=bod(u,hl(u))-p; float vv=dot(v,v), w=max(0.0,1.0-vv/(R*R)), h=max(0.0,dot(v,n)-0.012*z*0.25-0.01)/sqrt(vv+1e-4); if(m) s0+=h*w; else s1+=h*w; }
  float o=clamp(1.0-s0*0.26-s1*0.34,0.0,1.0); o*=mix(o,1.0,0.35); gl_FragColor=vec4(mix(o,1.0,smoothstep(uD*0.45,uD,z)),z/uD,0.0,1.0); }`;
const HLADKO = `varying vec2 vU; uniform sampler2D tA; uniform vec2 uB; void main(){ vec2 c=texture2D(tA,vU).xy; float s=0.0,w=0.0; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec2 q=texture2D(tA,vU+(vec2(x,y)-1.5)*uB).xy; float k=max(0.001,1.0-abs(q.y-c.y)/(0.004+c.y*0.05)); s+=q.x*k; w+=k; } gl_FragColor=vec4(s/w,c.y,0.0,1.0); }`;
const JASNE = `varying vec2 vU; uniform sampler2D tO; uniform vec2 uB; uniform float uPr; void main(){ vec3 s=vec3(0.0); for(int i=0;i<4;i++){ vec3 c=texture2D(tO,vU+vec2(i<2?-1.0:1.0,(i&1)==0?-1.0:1.0)*uB).rgb; if(uPr>0.0){ float m=max(c.r,max(c.g,c.b)); c*=smoothstep(uPr,1.0,m); } s+=c; } gl_FragColor=vec4(s*0.25,1.0); }`;
const SPOLU = `varying vec2 vU; uniform sampler2D tO,tA,tJ,tJ1,tJ2,tJ3; uniform float uK,uZ,uM,uCas,uD; uniform vec2 uB,uA; uniform mat4 uPr,uV; uniform vec4 uX[16],uY[16]; uniform int uN; ${HLBKA}
float podVozom(vec3 w){ float o=1.0; for(int i=0;i<16;i++){ if(i>=uN) break; vec4 X=uX[i],Y=uY[i]; vec2 d=w.xz-X.xy; if(dot(d,d)>Y.y*Y.y+9.0) continue; float h=Y.x-w.y; if(h<-0.25||h>2.6) continue; float a=abs(dot(d,X.zw)), b=abs(d.x*X.w-d.y*X.z), s=0.22+0.75*max(h,0.0); /* a = pozdĺž, b = naprieč */
  o*=1.0-0.48*smoothstep(-s,s,1.42-b)*smoothstep(-s,s,Y.y-a)*smoothstep(-0.25,0.35,h)*(1.0-smoothstep(1.6,2.6,h)); } return o; }
float hh(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
vec3 mak(sampler2D t,vec2 o){ return (texture2D(t,vU+o*vec2(1.0,1.0)).rgb+texture2D(t,vU+o*vec2(-1.0,1.0)).rgb+texture2D(t,vU+o*vec2(1.0,-1.0)).rgb+texture2D(t,vU-o).rgb)*0.25; }
void main(){ vec4 o=texture2D(tO,vU); vec3 c=o.rgb;
  if(uM>0.5&&o.a<0.985&&o.a>0.45){ // mokrá plocha: hľadá sa, čo sa v nej odráža
    float z=hl(vU), k=(1.0-o.a)*2.0*(1.0-smoothstep(22.0,55.0,z)); vec3 p=bod(vU,z), v=normalize(p), w=(uV*vec4(p,1.0)).xyz; vec2 g=(vec2(nn(w.xz*5.0),nn(w.xz*5.0+9.0))-0.5)*0.035; vec3 n=normalize((vec4(g.x,1.0,g.y,0.0)*uV).xyz), r=reflect(v,n); float kr=0.25, t=kr*(0.5+hh(gl_FragCoord.xy)), t0=0.0; vec3 q; vec2 u; bool m=false;
    for(int i=0;i<26;i++){ q=p+r*t; vec4 e=uPr*vec4(q,1.0); if(e.w<0.1) break; u=e.xy/e.w*0.5+0.5; if(u.x<0.0||u.x>1.0||u.y<0.0||u.y>1.0) break; float d=-q.z-hl(u); if(d>0.0&&d<kr*2.5+0.3){ m=true; break; } t0=t; kr*=1.2; t+=kr; }
    if(m){ for(int i=0;i<5;i++){ float s=(t0+t)*0.5; q=p+r*s; vec4 e=uPr*vec4(q,1.0); vec2 a=e.xy/e.w*0.5+0.5; if(-q.z-hl(a)>0.0){ t=s; u=a; } else t0=s; }
      vec2 kj=min(u,1.0-u); vec2 rz=uB*(1.0+min(5.0,t*0.45)); vec3 h=(texture2D(tO,u).rgb*2.0+texture2D(tO,u+rz*vec2(1.0,2.0)).rgb+texture2D(tO,u+rz*vec2(-1.0,-2.0)).rgb+texture2D(tO,u+rz*vec2(1.0,-2.0)).rgb+texture2D(tO,u+rz*vec2(-1.0,2.0)).rgb)/6.0; h+=h*smoothstep(0.7,1.0,max(h.r,max(h.g,h.b)))*0.7; c=mix(c,h,clamp(k*1.15,0.0,0.9)*smoothstep(0.0,0.08,min(kj.x,kj.y))); } }
  if(uK>0.0){ float z=hl(vU)/uD, s=0.0, w=0.0; if(uN>0&&z<0.9) c*=mix(podVozom((uV*vec4(bod(vU,z*uD),1.0)).xyz),1.0,max(smoothstep(0.6,0.9,z),0.6*smoothstep(0.3,0.65,max(c.r,max(c.g,c.b))))); /* na slnku menej */ if(z<1.0){ for(int i=0;i<4;i++){ vec2 q=texture2D(tA,vU+vec2(i<2?-0.5:0.5,(i&1)==0?-0.5:0.5)*uA).xy; float k=max(0.0005,1.0-abs(q.y-z)/(0.003+z*0.05)); s+=q.x*k; w+=k; } float l=max(c.r,max(c.g,c.b)); c*=mix(1.0,s/w,uK*(1.0-smoothstep(0.8,1.0,l)*0.75)); } }
  if(uZ>0.0){ vec3 j=mak(tJ,uB*2.0)*0.30+mak(tJ1,uB*4.0)*0.45+mak(tJ2,uB*8.0)*0.75+mak(tJ3,uB*16.0)*1.1; j*=uZ; c=1.0-(1.0-c)*(1.0-min(j,0.95)); }
  gl_FragColor=vec4(c,1.0); }`;

const DOSAH = 110; // m, do akej diaľky sa rátajú tmavé kúty
export class Obraz {
  constructor(R) {
    this.R = R; this.kam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.S = new THREE.Scene(); this.S.matrixWorldAutoUpdate = false; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.o = new THREE.Mesh(g); this.o.frustumCulled = false; this.S.add(this.o);
    const M = (f, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false, toneMapped: false }), V = () => new THREE.Vector2(), P = new THREE.Vector4();
    this.mK = M(KUTY, { tH: null, uP: P, uB: V(), uD: DOSAH }); this.mH = M(HLADKO, { tA: null, uB: V() }); this.mJ = M(JASNE, { tO: null, uB: V(), uPr: 0 }); this.mS = M(SPOLU, { tO: null, tA: null, tH: null, tJ: null, tJ1: null, tJ2: null, tJ3: null, uP: P, uB: V(), uA: V(), uK: 1, uZ: 0, uM: 0, uCas: 0, uD: DOSAH, uX: Array.from({ length: 16 }, () => new THREE.Vector4()), uY: Array.from({ length: 16 }, () => new THREE.Vector4()), uN: 0, uPr: new THREE.Matrix4(), uV: new THREE.Matrix4() });
    this.w = 0; this.h = 0; this.hotove = false; this.T = null; R.obraz = this;
  }
  velkost(w, h) {
    if (this.w === w && this.h === h) return; this.zahod(); this.w = w; this.h = h; const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType), m = (k, t = THREE.UnsignedByteType) => new THREE.WebGLRenderTarget(Math.max(1, w >> k), Math.max(1, h >> k), { depthBuffer: false, type: t, generateMipmaps: false });
    const T = this.T = new THREE.WebGLRenderTarget(w, h, { samples: 4, depthTexture: d, generateMipmaps: false }); T.texture.colorSpace = THREE.SRGBColorSpace; T.texture.internalFormat = 'RGBA8'; /* bez neho má textúra iný formát než vyhladzovaný obraz a karta ho neprenesie */ T.isXRRenderTarget = true; /* Three.js potom kreslí farby presne ako na plátno, tými istými programami */ T.hlavny = true; /* src/lenive.js: nie je to odraz ani zrkadlo */
    this.A = [m(1, THREE.HalfFloatType), m(1, THREE.HalfFloatType)]; this.J = [2, 3, 4, 5].map((k) => m(k));
  }
  /** ktoré časti hráč chce: tmavé kúty, žiara svetiel, odrazy na mokrej zemi; vypnutá časť sa ani nepočíta */
  nastav(kuty, ziara, odraz) { const c = this.cast; if (c && c.kuty === kuty && c.ziara === ziara && c.odraz === odraz) return; this.cast = { kuty, ziara, odraz }; this.hotove = false; }
  zahod() { if (this.T) { this.T.depthTexture.dispose(); for (const t of [this.T, ...this.A, ...this.J]) t.dispose(); } this.T = null; this.w = this.h = 0; }
  krok(m, kam) { this.o.material = m; this.R.setRenderTarget(kam); this.R.render(this.S, this.kam); }
  /** vozidlá v okolí, pod ktorými má byť tma: [[skupina, dĺžka], …]; karte ide najviac 16 najbližších */
  vozidla(L, cam) {
    const u = this.mS.uniforms, c = cam.position, O = []; for (const [g, d] of L) { if (!g || !g.visible) continue; const p = g.position, q = Math.hypot(p.x - c.x, p.z - c.z) - d / 2; if (q < 90) O.push([q, g, d]); } O.sort((a, b) => a[0] - b[0]); const n = u.uN.value = Math.min(16, O.length);
    for (let i = 0; i < n; i++) { const [, g, d] = O[i], e = g.matrixWorld.elements, l = Math.hypot(e[8], e[10]) || 1; u.uX.value[i].set(e[12], e[14], e[8] / l, e[10] / l); u.uY.value[i].set(e[13] + 1.12, d / 2, 0, 0); }
  }
  /** kresli = nakreslí krajinu; noc 0–1, mokro 0–1, dohlad v m. Kým karta nemá programy pripravené, kreslí sa po starom rovno na plátno. */
  kresli(cam, noc, mokro, dohlad, kresli) {
    const R = this.R, q = R.getDrawingBufferSize(this.v || (this.v = new THREE.Vector2())); this.velkost(q.x, q.y);
    if (!this.hotove) { const n = lenivo(R, () => this.dokonci(cam, 1, 1, dohlad), 60); R.setRenderTarget(null); if (n) { R.clear(); kresli(); return; } this.hotove = true; }
    R.setRenderTarget(this.T); R.clear(); kresli(); const l = R.lenive; R.lenive = false; this.dokonci(cam, noc, mokro, dohlad); R.lenive = l;
  }
  dokonci(cam, noc, mokro, dohlad) {
    const R = this.R, { T, A, J, mK, mH, mJ, mS } = this, cast = this.cast || { kuty: 1, ziara: 1, odraz: 1 }, w = this.w, h = this.h, ty = Math.tan(cam.fov * Math.PI / 360) / cam.zoom, st = [R.shadowMap.autoUpdate, R.toneMapping]; R.shadowMap.autoUpdate = false; mK.uniforms.uP.value.set(cam.near, cam.far, ty * cam.aspect, ty);
    if (cast.kuty) { mK.uniforms.tH.value = T.depthTexture; mK.uniforms.uB.value.set(1 / w, 1 / h); this.krok(mK, A[0]); mH.uniforms.tA.value = A[0].texture; mH.uniforms.uB.value.set(1 / A[0].width, 1 / A[0].height); this.krok(mH, A[1]); }
    const zi = 0.08 + 1.02 * noc; let z = T; if (cast.ziara) J.forEach((j, i) => { mJ.uniforms.tO.value = z.texture; mJ.uniforms.uB.value.set((i ? 0.5 : 1) / z.width, (i ? 0.5 : 1) / z.height); mJ.uniforms.uPr.value = i ? 0 : 0.93 - 0.28 * noc; this.krok(mJ, j); z = j; });
    const u = mS.uniforms; u.tO.value = T.texture; u.tH.value = T.depthTexture; u.tA.value = A[1].texture; J.forEach((j, i) => { u['tJ' + (i || '')].value = j.texture; }); u.uB.value.set(1 / w, 1 / h); u.uA.value.set(1 / A[1].width, 1 / A[1].height); u.uK.value = cast.kuty ? THREE.MathUtils.smoothstep(dohlad, 150, 1500) * 0.35 + 0.65 : 0; u.uZ.value = cast.ziara ? zi : 0; u.uM.value = cast.odraz && mokro > 0.05 ? 1 : 0; u.uPr.value.copy(cam.projectionMatrix); u.uV.value.copy(cam.matrixWorld);
    this.krok(mS, null); R.shadowMap.autoUpdate = st[0];
  }
}
