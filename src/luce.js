// Lúče svetla v noci: v daždi, hmle a snežení vidno kužeľ reflektora rušňa a svetlo pod najbližšími lampami na nástupišti, vločky a kvapky v nich zažiaria.
// Svetlo rozptýlené vo vzduchu sa sčíta pozdĺž pohľadu, vzorky sú hustejšie pri lampe. Bez ďalšieho svetla v scéne, kreslí sa len v noci a len keď je vo vzduchu čo osvetliť.
import * as THREE from 'three';
import { POC } from './rocne.js';
import { HMLA } from './hmla.js';

const LAMP = 5, NIC = new THREE.Vector4(0, -1e5, 0, 0);
/** do vertex shadera zrážok: koľko svetla padá na kvapku alebo vločku v bode p */
export const SVIETI = `uniform vec3 uRp,uRd,uRc; uniform vec4 uLa[${LAMP}]; uniform vec3 uLc;
vec3 svieti(vec3 p){ vec3 c=vec3(0.0); if(uRc.r>0.001){ vec3 q=p-uRp; float r=length(q), k=(1.0-dot(q/r,uRd))/0.187; c+=uRc*(exp(-26.0*k)+0.10*exp(-5.0*k))*step(k,1.0)*22.0/(r*r*0.35+18.0); }
 if(uLc.r>0.001) for(int i=0;i<${LAMP};i++){ vec3 q=p-uLa[i].xyz; float r2=dot(q,q); c+=uLc*uLa[i].w*step(q.y,0.3)*1.6/(r2+2.0); } return c; }`;
const tvar = () => { const g = new THREE.ConeGeometry(1, 1, 28, 1, false).translate(0, -0.5, 0).rotateX(-Math.PI / 2); return g; }; // vrchol v nule, os +z, dĺžka 1
const VS = `uniform vec3 uP,uD; uniform float uDl,uTg; varying vec3 vW;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){ vec3 x=normalize(cross(abs(uD.y)>0.9?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0),uD)), y=cross(uD,x); vW=uP+(x*position.x+y*position.y)*uDl*uTg+uD*position.z*uDl; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.0);
#include <logdepthbuf_vertex>
}`;
const FS = `uniform vec3 uP,uD,uC; uniform float uK,uBl,uDl,uTg,uDno,uHu,uUz,uT; uniform int uVz; varying vec3 vW;
#include <common>
#include <logdepthbuf_pars_fragment>
float hh(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
void main(){
#include <logdepthbuf_fragment>
 vec3 v=normalize(vW-cameraPosition), o=cameraPosition-uP; float t0=0.0, t1=300.0; if(v.y<-0.001) t1=(uDno-cameraPosition.y)/v.y;
 // úsek pohľadu vnútri kužeľa
 float c2=1.0/(1.0+uTg*uTg), vd=dot(v,uD), od=dot(o,uD), A=vd*vd-c2, B=vd*od-c2*dot(o,v), C=od*od-c2*dot(o,o), D=B*B-A*C; if(abs(A)<1e-5) A=A<0.0?-1e-5:1e-5; if(D<0.0){ if(A<0.0||vd<0.0) discard; } else { D=sqrt(D); float r1=(-B-D)/A, r2=(-B+D)/A; if(A<0.0){ t0=max(t0,min(r1,r2)); t1=min(t1,max(r1,r2)); } else if(vd>0.0) t0=max(t0,max(r1,r2)); else t1=min(t1,min(r1,r2)); }
 if(vd>1e-4) t1=min(t1,(uDl-od)/vd); else if(vd<-1e-4) t0=max(t0,(uDl-od)/vd); if(t1<=t0||od+vd*0.5*(t0+t1)<0.0) discard;
 float b=dot(o,v), h=max(sqrt(max(dot(o,o)-b*b,0.0)),0.12), a0=atan((t0+b)/h), a1=atan((t1+b)/h), dk=1.0-sqrt(c2), s=0.0, j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715)))), n=float(uVz);
 for(int i=0;i<16;i++){ if(i>=uVz) break; float a=mix(a0,a1,(float(i)+0.35+0.3*j)/n), t=h*tan(a)-b; vec3 q=o+v*t; float r=length(q), k=clamp((1.0-dot(q/r,uD))/dk,0.0,1.0);
  float w=exp(-uUz*k)*(1.0-k)*(1.0-k)*smoothstep(1.0,0.35,r/uDl); s+=w*exp(-uHu*(t+r))*smoothstep(0.1,uBl,r)*(0.72+0.56*nn(vec2(q.x+uP.x,q.z+uP.z)*0.35+vec2(q.y*0.5-uT*0.35,uT*0.22))); }
 gl_FragColor=vec4(uC*uK*s*(a1-a0)/(n*h),1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export class Luce {
  /** u = spoločné hodnoty zrážok, pridajú sa k nim svetlá */
  constructor(scene, u) {
    this.scene = scene; this.u = Object.assign(u, { uRp: { value: new THREE.Vector3() }, uRd: { value: new THREE.Vector3(0, 0, 1) }, uRc: { value: new THREE.Color(0, 0, 0) }, uLa: { value: Array.from({ length: LAMP }, () => NIC.clone()) }, uLc: { value: new THREE.Color(0, 0, 0) } });
    const g = tvar(); this.M = []; this.T = 0; this.t = { value: 0 }; this.S = []; this.L = []; this.sila = 0;
    for (let i = 0; i <= LAMP; i++) {
      const U = { uP: { value: new THREE.Vector3() }, uD: { value: new THREE.Vector3(0, -1, 0) }, uC: { value: new THREE.Color() }, uDl: { value: i ? 6 : 75 }, uTg: { value: i ? 1.35 : 0.27 }, uDno: { value: 0 }, uK: { value: 1 }, uBl: { value: i ? 0.5 : 3.5 }, uHu: { value: 0 }, uUz: { value: i ? 0 : 5.5 }, uT: this.t, uVz: { value: 10 } };
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.frustumCulled = false; m.visible = false; m.renderOrder = 4; m.userData.U = U; m.onBeforeRender = (r, s, c) => this.poloz(m, i, c); scene.add(m); this.M.push(m);
    }
  }
  /** tesne pred kreslením: poloha svetla a z ktorej strany sa naň pozeráme */
  poloz(m, i, cam) {
    const U = m.userData.U, l = i ? this.L[i - 1] : this.S.find((s) => s.intensity > 0); if (!l) { U.uC.value.setRGB(0, 0, 0); return; } if (i) U.uP.value.copy(l); else U.uP.value.setFromMatrixPosition(l.matrixWorld);
    if (!i) { U.uD.value.setFromMatrixPosition(l.target.matrixWorld).sub(U.uP.value).normalize(); this.u.uRp.value.copy(U.uP.value); this.u.uRd.value.copy(U.uD.value); U.uDno.value = U.uP.value.y - 2.3; } else U.uDno.value = U.uP.value.y - 4.5;
    const q = this.q || (this.q = new THREE.Vector3()), r = q.setFromMatrixPosition(cam.matrixWorld).sub(U.uP.value).length(), blizko = i ? 1 : 0.22 + 0.78 * THREE.MathUtils.smoothstep(r, 3, 14), /* z kabíny je len slabý opar, aby bolo vidno trať */ dnu = r < U.uDl.value + 1 && (r < 0.8 || q.dot(U.uD.value) / r > Math.cos(Math.atan(U.uTg.value) + 0.6 / r)); U.uK.value = blizko; m.material.side = dnu ? THREE.BackSide : THREE.FrontSide; m.material.depthTest = !dnu;
  }
  /** najbližšie svietiace lampy: na nástupištiach (svet) aj pouličné (bodové žiary z lampy() v svetla.js) */
  lampy(c) {
    const O = [], q = new THREE.Vector3(), W = HMLA.land && HMLA.land.world, daj = (x, y, z) => { const d = Math.hypot(x - c.x, z - c.z); if (d < 130) O.push([d, x, y, z]); }; if (W) for (const l of W.lamps) daj(l[0], 4.8 + l[2], l[1]);
    const hl = (o, n) => { if (!o.visible) return; if (o.isPoints && o.material.size === 6 && o.material.isPointsMaterial) { const p = o.geometry.attributes.position, R = o.kusy ? [...o.kusy.K].filter((k) => k.vid && Math.hypot(k.x - c.x, k.zz - c.z) < k.r + 130).map((k) => [k.z, k.z + k.nv]) : [[0, p.count]]; /* spojené lampy (src/baliky.js): len obsadené kusy v okolí */ for (const [a, b] of R) for (let i = a; i < b; i++) { q.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); daj(q.x, q.y - 0.1, q.z); } } else if (n < 4 && !o.isMesh) for (const k of o.children) hl(k, n + 1); }; hl(this.scene, 0);
    O.sort((a, b) => a[0] - b[0]); this.L = []; for (const l of O) { if (this.L.length >= LAMP) break; if (!this.L.some((m) => Math.hypot(m.x - l[1], m.z - l[3]) < 2)) this.L.push(new THREE.Vector3(l[1], l[2], l[3])); }
  }
  /** s = stav počasia, noc 0–1, vrstva = hustota prízemnej hmly na meter */
  krok(dt, cam, s, noc, tunel, vrstva) {
    const st = POC.uLesk.value, hm = 1 - THREE.MathUtils.smoothstep(s.vis, 700, 3500), k = st < 0.5 || tunel ? 0 : THREE.MathUtils.smoothstep(noc, 0.25, 0.8) * Math.min(1, Math.max(hm, s.sneh * 0.65, s.dazd * 0.5, vrstva * 90));
    this.sila += (k - this.sila) * Math.min(1, dt * 0.8); this.t.value = (this.t.value + dt) % 3600; const on = this.sila > 0.01;
    if (on && (this.T -= dt) <= 0) { this.T = 1; this.S = []; this.L = []; for (const o of this.scene.children) { if (o.isSpotLight) this.S.push(o); else if (o.children.length < 12) for (const q of o.children) if (q.isSpotLight) this.S.push(q); } this.lampy(cam.position); }
    const sp = this.S.find((q) => q.intensity > 0), f = this.sila; this.M.forEach((m, i) => { const l = i ? this.L[i - 1] : sp; m.visible = on && !!l; if (!m.visible) return; const U = m.userData.U; U.uVz.value = st > 1.5 ? (i ? 7 : 12) : 6; U.uHu.value = 1.2 / Math.max(120, Math.min(6000, s.vis)); if (i) U.uC.value.setRGB(1, 0.7, 0.36).multiplyScalar(0.55 * f); else { const c = l.color, x = Math.max(c.r, c.g, c.b) || 1; U.uC.value.copy(c).multiplyScalar(6 * f / x); } });
    if (this.M[0].visible) { const c = sp.color, x = Math.max(c.r, c.g, c.b) || 1; this.u.uRc.value.copy(c).multiplyScalar(1.5 * noc / x); } else this.u.uRc.value.setRGB(0, 0, 0);
    this.u.uLa.value.forEach((v, i) => { const l = on && this.L[i]; if (l) v.set(l.x, l.y, l.z, 1); else v.copy(NIC); }); this.u.uLc.value.setRGB(1, 0.8, 0.52).multiplyScalar(on && this.L.length ? noc : 0);
  }
}
