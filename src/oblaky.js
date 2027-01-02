// Priestorové oblaky. Celá obloha nad hráčom sa počíta do štvorcového obrazu (stereografická projekcia, najjemnejšia pri obzore) po tenkých pásoch,
// v každej snímke kúsok, preto je cena stále rovnaká a nezávisí od veľkosti obrazovky. Hotové obrazy sa plynule striedajú a posúvajú vetrom aj jazdou.
// Obraz nesie len osvetlenie a krytie (r = slnko, g = obloha, b = ako veľmi presvitá, a = krytie, prvé tri krát krytie), farby podľa dennej doby pridáva sky.js.
import * as THREE from 'three';
import { lenivo } from './lenive.js';
import { POC } from './rocne.js';
import { HMLA } from './hmla.js';

const DOBA = 2.6, DLAZ = 15000, DNO = 1150; // s na celý obraz; m, po ktorých sa pole oblakov opakuje; výška spodku oblakov nad krajinou
const NAH = (s) => () => ((s = Math.imul(s ^ (s >>> 15), s | 1), s ^= s + Math.imul(s ^ (s >>> 7), s | 61), (s ^ (s >>> 14)) >>> 0) / 4294967296);

/** pole oblačnosti 256 × 256, okraje na seba nadväzujú; hodnoty sú vyrovnané tak, že podiel plochy nad 1 − x je presne x */
export function pole() {
  const N = 256, a = new Float32Array(N * N), r = NAH(7);
  for (const [f, s] of [[7, 1], [15, 0.55], [31, 0.3], [64, 0.15]]) {
    const m = Float32Array.from({ length: f * f }, r);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N * f, y = j / N * f, X = x | 0, Y = y | 0; let u = x - X, v = y - Y; u *= u * (3 - 2 * u); v *= v * (3 - 2 * v); const X1 = (X + 1) % f, Y1 = (Y + 1) % f; a[j * N + i] += s * ((m[Y * f + X] * (1 - u) + m[Y * f + X1] * u) * (1 - v) + (m[Y1 * f + X] * (1 - u) + m[Y1 * f + X1] * u) * v); }
  }
  const p = Uint32Array.from(a.keys()).sort((x, y) => a[x] - a[y]), o = new Uint8Array(N * N); p.forEach((k, i) => { o[k] = i / p.length * 256; }); return o;
}
/** šum do priestoru 32³: r = hladký, g = guľaté hrče */
function sum3() {
  const N = 32, B = 4, r = NAH(23), b = Array.from({ length: B ** 3 }, () => [r(), r(), r()]), o = new Uint8Array(N ** 3 * 2);
  for (let z = 0, k = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, k += 2) {
    const px = x / N * B, py = y / N * B, pz = z / N * B; let d = 9;
    for (let c = -1; c < 2; c++) for (let q = -1; q < 2; q++) for (let e = -1; e < 2; e++) { const X = (px | 0) + e, Y = (py | 0) + q, Z = (pz | 0) + c, s = b[((X + B) % B) + ((Y + B) % B) * B + ((Z + B) % B) * B * B]; d = Math.min(d, (X + s[0] - px) ** 2 + (Y + s[1] - py) ** 2 + (Z + s[2] - pz) ** 2); }
    o[k] = r() * 255; o[k + 1] = Math.max(0, 1 - Math.sqrt(d)) * 255;
  }
  return o;
}

/** pre krajinu: tieň oblakov. uObP = posun poľa x, z (v dlaždiciach), krytie, sila (0 = starý výpočet); uObK = tieň v mieste kamery */
export const TIEN_OBL = { uObT: { value: null }, uObP: { value: new THREE.Vector4() }, uObK: { value: 1 } };
/** pre oblohu: obraz oblakov v smere v; uPd, uPe = o koľko výšok oblakov sa odvtedy posunul každý z dvoch obrazov, uPk = prechod medzi nimi */
export const PAN = `uniform sampler2D uPa,uPb; uniform vec2 uPd,uPe; uniform float uPk;
      vec4 panv(sampler2D T,vec3 v,vec2 d){ vec3 w=normalize(vec3(v.xz+d*v.y,v.y).xzy); return texture2D(T,w.xz/(1.0+w.y)*0.5+0.5); }
      vec4 pan(vec3 v){ return mix(panv(uPb,v,uPe),panv(uPa,v,uPd),uPk); }`;

const FS = `precision highp float; precision highp sampler3D; uniform sampler3D uS; uniform sampler2D uT; uniform vec2 uPos,uRoz; uniform vec3 uSl; uniform vec4 uC; uniform vec3 uD; out vec4 o; // uC = krytie, sivosť, búrka, vývoj v čase
const float D0=${DNO.toFixed(1)};
float hr(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }
float vyska(){ return mix(uD.x>1.0?uD.x:mix(1500.0,650.0,uC.y),2600.0,uC.z); } // uD = hrúbka vrstvy podľa druhu oblakov (0 = podľa počasia), mierka buniek, plochosť 0 kopy až 1 sloha
// hustota 0–1 v bode p (x, z v metroch, y = výška nad dnom oblakov); jemne = aj drobné hrče
float hus(vec3 p,bool jemne){ float V=vyska(), h=p.y/V; if(h<0.0||h>1.0) return 0.0;
  float pl=max(uC.y,uD.z), m=textureLod(uT,p.xz*uD.y/${DLAZ.toFixed(1)},0.0).r, k=clamp((m-1.0+uC.x)/mix(0.34,0.6,uC.x)+pl*pl*0.42,0.0,1.0); if(k<=0.0) return 0.0;
  float top=mix(mix(0.22,1.0,sqrt(k)),1.0,uD.z*0.8), tvar=smoothstep(0.0,0.07,h)*smoothstep(top,top*0.35,h); k=k*tvar*1.5; if(k<=0.02) return 0.0;
  vec3 q=vec3(p.x,p.y*1.15-uC.w,p.z); vec2 a=textureLod(uS,q/2300.0,0.0).rg, b=textureLod(uS,q/980.0+0.37,0.0).rg; float e=a.g*0.45+b.g*0.35+a.r*0.1; if(jemne){ vec2 c=textureLod(uS,q/330.0+0.71,0.0).rg, d=textureLod(uS,q/118.0,0.0).rg; e+=c.g*0.22+d.g*0.10-0.10; }
  return clamp((k-(1.0-e)*mix(0.85,0.62,pl))*mix(2.6,1.7,pl),0.0,1.0); }
// zvlnený spodok súvislej oblačnosti: svetlejšie a tmavšie miesta
float pod(vec2 p){ vec2 k=p+(textureLod(uS,vec3(p,0.0)/3100.0,0.0).rg-0.5)*420.0; return smoothstep(0.12,0.88,textureLod(uT,k/6900.0,0.0).r*0.65+textureLod(uT,k.yx/2900.0+0.3,0.0).r*0.35); }
void main(){ vec2 r=gl_FragCoord.xy/uRoz*2.0-1.0; float rr=dot(r,r); if(rr>1.02){ o=vec4(0.0); return; } vec3 v=normalize(vec3(2.0*r.x,max(1.0-rr,0.012),2.0*r.y));
  float V=vyska(), t0=D0/v.y, t1=(D0+V)/v.y; t1=min(t1,t0+mix(11000.0,V,v.y)); float ds=max(mix(26.0,110.0,clamp(t0/22000.0,0.0,1.0)),(t1-t0)/float(KROKY)*0.5), t=t0+ds*hr(gl_FragCoord.xy), T=1.0, L=0.0, A=0.0, tau=0.0; bool jem=t0<18000.0, prazdno=true;
  float hust=0.0075*mix(1.0,1.6,uC.z);
  for(int i=0;i<KROKY;i++){ if(t>t1) break; vec3 p=v*t; p.y-=D0; p.xz+=uPos; float d=hus(p,jem);
    if(d<0.01){ prazdno=true; t+=ds*2.2; continue; } if(prazdno){ prazdno=false; t-=ds*1.2; continue; } // v prázdne dlhé kroky, na okraji oblaku sa vráti
    float od=0.0, s=45.0; vec3 q=p; for(int j=0;j<SVETLO;j++){ q+=uSl*s; od+=hus(q,false)*s; s*=1.9; }
    float x=od*hust, sl=(exp(-x)*0.70+exp(-x*0.18)*0.30)*(1.0-0.45*exp(-d*3.5)), h=clamp(p.y/V,0.0,1.0), ob=mix(0.42,1.0,h)*(1.0-0.25*d)*mix(1.0,0.40+0.75*pod(p.xz)+0.35*uC.z*pod(p.zx*1.7),uC.y*uC.y), a=exp(-d*hust*ds);
    L+=T*(1.0-a)*sl; A+=T*(1.0-a)*ob; T*=a; tau+=d*hust*ds; if(T<0.012) break; t+=ds; }
  float K=1.0-T; o=vec4(L,A,exp(-tau*0.10)*K,K); }`;

/** Druh oblakov pre celoplošnú oblohu: V = hrúbka vrstvy m (0 = podľa počasia), m = mierka buniek, pl = plochosť, kr = krytie nízkych a stredných oblakov (−1 = podľa počasia), ri = množstvo rias (−1 = podľa oblačnosti) */
export const DRUHY = { V: 0, m: 1, pl: 0, kr: -1, ri: -1 };
const TVARY = { 0: [0, 1, 0], 2: [2600, 0.8, 0], 9: [450, 1.7, 0.45], 1: [350, 1, 1], 8: [1500, 0.8, 1], 6: [300, 2.6, 0.3], 7: [700, 0.9, 0.9] };
/** S = skladba() zo src/oblaky-zive.js (živá predpoveď), null = obloha len podľa počasia hry ako doteraz. Kreslenia nepribudnú, mení sa len tvar tej istej vrstvy a rias. */
export function druhyZo(S) {
  if (!S) return Object.assign(DRUHY, { V: 0, m: 1, pl: 0, kr: -1, ri: -1 }); const je = (q) => { const v = S.V.find((v) => v.q === q || (q === 2 && v.q === 16) || (q === 1 && (v.q === 14 || v.q === 15))); return v && { ...v, q }; } /* čierny búrkový oblak ráta ako búrkový, zamračené vrstvy ako sloha */, L = je(8) || je(2) || je(1) || je(0) || je(9) || je(7) || je(6), C = je(5) || je(4) || je(3);
  if (L) { const t = TVARY[L.q]; DRUHY.V = L.q === 0 ? Math.min(2600, Math.max(500, L.vrch - L.dno)) : t[0]; DRUHY.m = t[1]; DRUHY.pl = t[2]; DRUHY.kr = L.q === 2 ? Math.max(L.mn, (je(0) || L).mn) : L.mn; } else Object.assign(DRUHY, { V: 0, m: 1, pl: 0, kr: 0 });
  DRUHY.ri = C ? 0.06 + 0.5 * C.mn + (C.q === 5 ? 0.1 : 0) : 0.02; return DRUHY;
}

export class Oblaky {
  constructor(R) {
    this.R = R; this.hotove = false; this.y = -1; this.N = 0; this.k = 1; this.trva = 1; this.cas = 0; this.w = new THREE.Vector2(); this.poleD = pole();
    const T = new THREE.DataTexture(this.poleD, 256, 256, THREE.RedFormat); T.wrapS = T.wrapT = THREE.RepeatWrapping; T.magFilter = THREE.LinearFilter; T.minFilter = THREE.LinearMipmapLinearFilter; T.generateMipmaps = true; T.needsUpdate = true; TIEN_OBL.uObT.value = T;
    const S = new THREE.Data3DTexture(sum3(), 32, 32, 32); S.format = THREE.RGFormat; S.wrapS = S.wrapT = S.wrapR = THREE.RepeatWrapping; S.minFilter = S.magFilter = THREE.LinearFilter; S.unpackAlignment = 1; S.needsUpdate = true;
    this.u = { uPa: { value: null }, uPb: { value: null }, uPd: { value: new THREE.Vector2() }, uPe: { value: new THREE.Vector2() }, uPk: { value: 1 }, uPz: { value: 0 } };
    this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.0,1.0); }', fragmentShader: FS, depthTest: false, depthWrite: false, defines: { KROKY: 72, SVETLO: 4 }, uniforms: { uD: { value: new THREE.Vector3(0, 1, 0) }, uS: { value: S }, uT: { value: T }, uPos: { value: new THREE.Vector2() }, uRoz: { value: new THREE.Vector2() }, uSl: { value: new THREE.Vector3(0, 1, 0) }, uC: { value: new THREE.Vector4() } } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.s = new THREE.Scene(); this.s.matrixWorldAutoUpdate = false; const q = new THREE.Mesh(g, this.m); q.frustumCulled = false; this.s.add(q); this.kam = new THREE.Camera();
  }
  /** veľkosť obrazu a počet krokov: PC 1024, PC Ultra 2048 */
  velkost(N) {
    if (N === this.N) return; this.N = N; for (const t of this.rt || []) t.dispose(); this.hotove = false; this.y = -1; this.u.uPz.value = 0;
    this.rt = [0, 1, 2].map(() => { const t = new THREE.WebGLRenderTarget(N, N, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }); t.zapis = { poz: new THREE.Vector2(), obl: 0, sivo: 0, sl: new THREE.Vector3() }; return t; });
    Object.assign(this.m.defines, N > 1500 ? { KROKY: 120, SVETLO: 5 } : { KROKY: 90, SVETLO: 4 }); this.m.needsUpdate = true; this.u.uPa.value = this.rt[0].texture; this.u.uPb.value = this.rt[1].texture; this.m.uniforms.uRoz.value.set(N, N);
  }
  /** miesto v poli oblakov nad bodom x, z */
  miesto(x, z, o) { return o.set(x - this.w.x, z - this.w.y); }
  posun(dt, vx, vz) { this.w.x += vx * dt; this.w.y += vz * dt; this.cas += dt; this.dt = (this.dt || 0) + dt; }
  /** raz za snímku, pred kreslením: dopočíta ďalší pás oblohy */
  krok(cam, sky) {
    const st = POC.uLesk.value, L = HMLA.land, P = TIEN_OBL.uObP.value; if (st < 1.5) { this.u.uPz.value = 0; P.w = 0; TIEN_OBL.uObK.value = 1; return; }
    this.velkost(L && L.ultra && L.ultra.oblaky ? 2048 : 1024); const { R, rt, u } = this, M = this.m.uniforms, na = this.dt >= 0.033 || !this.hotove, dt = na ? Math.min(0.1, this.dt || 0) : 0; if (na) this.dt = 0; const p = this.miesto(cam.position.x, cam.position.z, this._p || (this._p = new THREE.Vector2()));
    const krytie = Math.min(1, (DRUHY.kr < 0 ? sky.obl : Math.max(0.18 + 0.82 * DRUHY.kr, sky.sivo > 0.6 ? sky.obl : 0)) * 0.78 + sky.sivo * 0.3), dr = DRUHY.V + DRUHY.m * 7 + DRUHY.pl * 13;
    if (this.y < 0) { // nový obraz: zapamätá si polohu, slnko a počasie
      const z = rt[2].zapis, a = rt[0].zapis; z.poz.copy(p); z.sl.copy(sky.dir); z.obl = krytie; z.sivo = sky.sivo; z.dr = dr; M.uD.value.set(DRUHY.V, DRUHY.m, DRUHY.pl); this.skok = !this.hotove || a.dr !== dr || a.poz.distanceTo(p) > 1500 || a.sl.dot(sky.dir) < 0.985 || Math.abs(a.obl - krytie) > 0.12 || Math.abs(a.sivo - sky.sivo) > 0.15;
      M.uPos.value.set(p.x % (DLAZ * 46), p.y % (DLAZ * 46)); M.uSl.value.copy(sky.dir); M.uC.value.set(krytie, sky.sivo, sky.tma, (this.cas * 1.3) % 32200); this.y = 0; this.zac = this.cas;
    }
    if (this.hotove && !this.skok && this.k < 1) this.k = Math.min(1, this.k + dt / this.trva); else if (this.k < 1) this.k = Math.min(1, this.k + dt / 0.6);
    const riad = Math.min(this.N - this.y, Math.max(1, Math.ceil(this.N * (this.skok ? 1 / 40 : Math.min(1 / 26, dt / DOBA)))));
    if (na) { const c = R.getRenderTarget(), ac = R.autoClear, sa = R.shadowMap.autoUpdate, ln = R.lenive; R.autoClear = false; R.shadowMap.autoUpdate = false; const T = rt[2]; T.scissorTest = true; T.scissor.set(0, this.y, this.N, riad); T.viewport.set(0, 0, this.N, this.N);
    if (riad > 0 && na && (dt || this.skok)) { const kresli = () => { R.setRenderTarget(T); R.render(this.s, this.kam); }; let n = 0; if (this.pripr === this.m.version) { R.lenive = false; kresli(); } else { n = lenivo(R, kresli, 60); if (!n) this.pripr = this.m.version; } if (!n) this.y += riad; }
    R.setRenderTarget(c); R.autoClear = ac; R.shadowMap.autoUpdate = sa; R.lenive = ln; }
    if (this.y >= this.N && (this.k >= 1 || this.skok || !this.hotove)) { rt.unshift(rt.pop()); u.uPa.value = rt[0].texture; u.uPb.value = rt[1].texture; this.trva = Math.max(0.5, (this.cas - this.zac) * 0.96); this.k = this.hotove ? 0 : 1; this.hotove = true; u.uPz.value = 1; this.y = -1; this.novy = true; }
    const V = DNO * 1.25; u.uPk.value = this.k * this.k * (3 - 2 * this.k); u.uPd.value.copy(p).sub(rt[0].zapis.poz).divideScalar(V); u.uPe.value.copy(p).sub(rt[1].zapis.poz).divideScalar(V);
    // tiene na zemi: slnko prechádza vrstvou šikmo, tieň je posunutý podľa jeho výšky
    const d = sky.dir, s = Math.min(4, 1 / Math.max(0.12, d.y)) * DNO * 1.2, ox = d.x * s - this.w.x, oz = d.z * s - this.w.y; P.set(ox / DLAZ % 1, oz / DLAZ % 1, krytie, this.hotove ? (1 - sky.night) * Math.max(0, 1 - sky.sivo * 1.3) * Math.min(1, Math.max(0, (d.y - 0.06) * 6)) : 0);
    TIEN_OBL.uObK.value = this.tien(cam.position.x, cam.position.z);
  }
  /** koľko slnka prejde oblakmi na zem v bode x, z (1 = svieti) */
  tien(x, z) {
    const P = TIEN_OBL.uObP.value; if (P.w < 0.01) return 1; const m = (v) => ((v % 256) + 256) % 256, u = m((x / DLAZ + P.x) * 256 - 0.5), v = m((z / DLAZ + P.y) * 256 - 0.5), i = u | 0, j = v | 0, a = u - i, b = v - j, D = this.poleD, g = (e, f) => D[((f & 255) << 8) + (e & 255)] / 255;
    const f = (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b, k = Math.min(1, Math.max(0, (f - 1 + P.z - 0.05) / 0.15)); return 1 - 0.42 * k * k * (3 - 2 * k) * P.w;
  }
}
/** GLSL: tieň oblakov v bode p krajiny, voči tieňu pri kamere (ten už zoslabil samotné slnko) */
export const TIEN = `uniform sampler2D uObT; uniform vec4 uObP; uniform float uObK;
float cshade(vec2 p){ if(uObP.w>0.0) return (1.0-0.42*uObP.w*smoothstep(0.05,0.20,texture2D(uObT,p/${DLAZ.toFixed(1)}+uObP.xy).r-1.0+uObP.z))/uObK; vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }`;
