// Obloha, slnko, mesiac, hviezdy, hmla a svetlo podľa dňa a hodiny. Oblaky sú počítané v shaderi, bez obrázkov.
import * as THREE from 'three';
import { Tiene } from './tiene.js';
import { lenivo } from './lenive.js';
import { POC } from './rocne.js';
import { TMA } from './tma.js';
import { Hmla } from './hmla.js';
import { Oblaky, PAN, TIEN_OBL, DRUHY } from './oblaky.js';
import { smer, dni, hviezdnyCas, mesiac, slnko, HVIEZDY } from './nebo.js';

const C = (h) => new THREE.Color(h);
// výška slnka (°) -> zenit, obzor, slnko, sila slnka, sila oblohy
const RAMP = [
  [-14, C('#04070f'), C('#0b1220'), C('#5b6fa8'), 0.42, 0.30],
  [-5, C('#122146'), C('#4a4a66'), C('#6f7fb5'), 0.45, 0.42],
  [1, C('#2c4f8c'), C('#e79a62'), C('#ff9a55'), 1.7, 0.8],
  [10, C('#2f6bb5'), C('#dcc9a8'), C('#ffd09a'), 2.8, 1.0],
  [28, C('#2767b8'), C('#bcd3e6'), C('#fff0d8'), 3.4, 1.05],
  [65, C('#1f5fb4'), C('#b5d0e8'), C('#fffaf0'), 3.8, 1.15],
];

/** oblaky: krytie od 0 do 1 v smere v, výšková vrstva sa posúva vetrom (uVo) */
const OBLAKY = `float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<6;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=0.5; } return s; }
      vec2 obl(vec3 v){ return v.xz/(v.y+0.12)*1.5-uVo; }
      float kryt(float f){ return smoothstep(1.0-cloud-0.06,1.0-cloud+0.26,f); }`;
/** o koľko rozjasní krajinu blesk */
export const BLESK = 2.6;
export class Sky {
  constructor(renderer, scene) {
    this.scene = scene; this.renderer = renderer;
    this.u = { zen: { value: C('#2767b8') }, hor: { value: C('#bcd3e6') }, sunC: { value: C('#fff') }, sun: { value: new THREE.Vector3(0, 1, 0) }, t: { value: 0 }, night: { value: 0 }, cloud: { value: 0.5 }, sivo: { value: 0 }, blesk: { value: new THREE.Vector4(0, 0.3, 1, 0) }, tma: { value: 0 }, zor: { value: 0 }, zs: { value: new THREE.Vector2(0, 1) }, uVo: { value: new THREE.Vector2() }, uRi: { value: -1 }, uSl: { value: new THREE.Vector3(0, 1, 0) }, uMe: { value: new THREE.Vector3(0, -1, 0) }, uMf: { value: 0 }, uHv: { value: new THREE.Matrix3() }, uL: POC.uLesk, uHm: { value: 0 } /* hustota hmly pri zadanom dohľade (My Planes), inak 0 */ }; this.oblaky = new Oblaky(renderer); Object.assign(this.u, this.oblaky.u); this.tma = 0; this.blesk = 0; this.den = 172; this.obl = 0.5; this.sivo = 0; this.vis = 40000; this.biela = 0;
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
      vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo; uniform vec4 blesk; uniform float tma,zor,uMf,uL; uniform vec2 zs,uVo; uniform float uRi; uniform vec3 uSl,uMe; uniform mat3 uHv; uniform float uPz,uHm;
      ${OBLAKY}
      ${PAN}
      // hviezdy v mriežke na kocke okolo hráča, otáčajú sa s oblohou; Mliečna cesta je pás hustejších a slabších
      vec3 hviezdy(vec3 v){ vec3 e=uHv*v, a=abs(e); float m=max(a.x,max(a.y,a.z)); vec2 q=(a.x==m?e.yz/e.x+vec2(e.x>0.0?0.0:7.0,0.0):a.y==m?e.xz/e.y+vec2(e.y>0.0?14.0:21.0,3.0):e.xy/e.z+vec2(e.z>0.0?28.0:35.0,6.0))*52.0;
        float mc=dot(e,vec3(-0.868,-0.198,0.456)), pas=exp(-mc*mc*22.0), o=n(e.xy*5.0+e.z*4.0)*0.6+n(e.yz*11.0+e.x*9.0)*0.4; vec2 c=floor(q), p=fract(q)-0.5; float r=h(c), j=h(c+37.7);
        vec2 s=(vec2(h(c+3.1),h(c+9.7))-0.5)*0.7; float jas=pow(j,9.0)*1.1+0.10, d=length(p-s), hv=step(0.80-0.45*pas*o,r)*smoothstep(0.075+0.05*jas,0.02,d)*jas*(0.75+0.25*sin(t*(3.0+5.0*j)+r*40.0)*step(v.y,0.55));
        return mix(vec3(0.75,0.85,1.15),vec3(1.15,0.92,0.72),h(c+21.3))*hv+vec3(0.034,0.037,0.052)*pas*smoothstep(0.25,0.8,o); }
      // mesiac: guľa osvetlená zo skutočného smeru slnka, moria a krátery, neosvetlenú časť slabo prisvetľuje Zem
      vec4 mesiac(vec3 v){ float c=dot(v,uMe); if(c<0.99985) return vec4(0.0); vec3 x=normalize(cross(vec3(0.0,1.0,0.0),uMe)), y=cross(uMe,x); vec2 p=vec2(dot(v,x),dot(v,y))/0.0125; float r=dot(p,p); if(r>1.0) return vec4(0.0);
        vec3 N=x*p.x+y*p.y-uMe*sqrt(1.0-r); float sv=smoothstep(-0.03,0.22,dot(N,uSl)), mo=smoothstep(0.42,0.66,n(p*1.9+vec2(4.3,8.1))*0.7+n(p*4.5+2.0)*0.3), kr=n(p*9.0)*0.6+n(p*21.0)*0.4;
        vec3 b=vec3(1.0,0.97,0.90)*mix(0.72+0.42*kr,0.42+0.16*kr,mo)*sv+vec3(0.012,0.016,0.024)*(1.0-sv); return vec4(b,smoothstep(1.0,0.86,r)*mix(1.0,sv,1.0-night)); }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.0);
        vec3 c=mix(hor,zen,pow(smoothstep(0.0,0.75,y),0.55));
        float s=max(dot(v,sun),0.0);
        // zore: žiara pri obzore okolo slnka, oproti slabý ružový pás; pri slnku oranžová, ďalej ružová až fialová
        float zg=0.0; vec3 zf=vec3(0.0); if(zor>0.01){ zg=dot(v.xz,zs)/max(length(v.xz),1e-3)*0.5+0.5; float zu=zg*zg*zg; zf=mix(vec3(0.50,0.17,0.27),mix(vec3(0.95,0.19,0.09),vec3(1.10,0.34,0.05),zu),smoothstep(0.35,0.95,zg));
          c=mix(c,zf*vec3(1.0,0.86,0.80),zor*(0.14+0.72*zu)*exp(-y*mix(9.0,4.2,zu))); c+=vec3(1.0,0.40,0.10)*zor*(pow(s,30.0)*0.35+pow(s,300.0)*0.9); }
        float zak=1.0-sivo; vec3 vesm=c; if(uL<0.5) c+=sunC*(pow(s,8.0)*0.10+pow(s,64.0)*0.22)*(1.0-night*0.8);
        else { float sl=max(dot(v,uSl),0.0), dn=1.0-night; // slnko: široký opar, jasná žiara tesne pri kotúči, kotúč na kraji tmavší
          c+=sunC*(pow(sl,6.0)*0.09+pow(sl,48.0)*0.17+pow(sl,700.0)*0.75*zak)*dn; if(sl>0.9999) c+=sunC*zak*dn*13.0*sqrt(clamp((sl-0.99994)/0.00006,0.0,1.0));
          if(night>0.25){ float hj=smoothstep(0.25,0.9,night)*zak*smoothstep(-0.01,0.22,v.y); if(hj>0.01) c+=hviezdy(v)*hj*(1.0-0.55*uMf); }
          float ml=max(dot(v,uMe),0.0); vec4 me=mesiac(v); if(me.a>0.0) c=mix(c,me.rgb*mix(0.55,1.5,night)*mix(vec3(1.0,0.62,0.36),vec3(1.0),smoothstep(0.0,0.26,uMe.y))+c*(1.0-night)*0.6,me.a*smoothstep(-0.012,0.01,v.y)); c+=vec3(0.55,0.66,0.95)*uMf*night*zak*(pow(ml,14.0)*0.022+pow(ml,220.0)*0.07+pow(ml,3000.0)*0.16)*smoothstep(-0.05,0.05,uMe.y); }
        if(uL<0.5) c+=sunC*smoothstep(0.99975,0.99990,s)*mix(14.0,2.0,night);
        if(v.y>0.015){
          if(uL>0.5&&sivo<0.9){ // vysoké riasy: jemné vlákna nad kopovitými oblakmi
            vec2 z=v.xz/(v.y+0.30)*0.85-uVo*0.35, zk=vec2(n(z*0.9+3.0),n(z*0.9+11.0))-0.5; z+=zk*1.5; float ri=fbm(vec2(z.x*0.8+z.y*0.6,(z.y*0.8-z.x*0.6)*2.3)*1.5), rk=smoothstep(0.44,0.92,ri*0.75+n(z*0.7+5.0)*0.42)*(uRi<0.0?0.10+0.42*cloud:uRi)*zak*smoothstep(0.02,0.28,v.y);
            vec3 rc=mix(mix(hor,sunC,0.55)*1.05+sunC*pow(s,24.0)*0.5,(hor*0.5+vec3(0.10,0.12,0.18)*uMf*0.6)*1.0,night); if(zor>0.01) rc=mix(rc,zf*1.25,zor*0.8); c=mix(c,rc,rk); }
          if(uPz>0.5){ // priestorové oblaky (oblaky.js)
            vec4 o=pan(v); float K=o.a, pr=clamp(o.b/max(K,0.02),0.0,1.0), dn=1.0-night, si=sivo*sivo, op=smoothstep(0.015,mix(0.15,0.06,sivo),v.y); // farby sa rátajú rovno s krytím, preto okraje nemajú lem
            vec3 ob=mix(hor,zen,0.30), sl=mix(sunC,vec3(dot(sunC,vec3(0.33))),0.25)*dn; if(zor>0.01) sl=mix(sl,zf*(0.55+1.0*zg),zor*0.85);
            vec3 cc=ob*(0.24*K+0.42*o.g)*mix(vec3(1.0),vec3(0.86,0.93,1.04),zak)*mix(1.0,0.10,night)+sl*o.r*zak*(0.74+1.5*pow(s,5.0)*pr)+hor*o.b*0.30*(0.4+0.6*sivo)*mix(1.0,0.10,night);
            cc+=sunC*dn*zak*(pow(s,40.0)*0.7+pow(s,400.0)*2.0)*o.b*pr*(1.0-K*0.85);
            if(night>0.2){ // mesiac osvetľuje oblaky a cez ne presvitá rozmazane: cez tenké silno, cez husté slabšie
              float ml=max(dot(v,uMe),0.0), mf=uMf*uMf*night*smoothstep(-0.02,0.06,uMe.y); vec3 mc=mix(vec3(0.95,0.72,0.50),vec3(0.66,0.74,0.92),smoothstep(0.03,0.30,uMe.y));
              cc+=vec3(0.50,0.60,0.88)*uMf*night*step(0.0,uMe.y)*0.075*o.r*zak+mc*mf*(1.0-tma)*(pow(ml,6000.0)*0.9*pr*pr+pow(ml,1500.0)*0.42*pr+pow(ml,160.0)*0.12*(0.35+0.65*pr)+pow(ml,18.0)*0.035)*mix(K,1.0,si)*mix(1.0,0.55,sivo); }
            cc+=hor*(0.52+0.1*sivo)*mix(1.0,0.22,night)*(1.0-K)*si; cc*=mix(vec3(1.0),vec3(0.30,0.33,0.38)*(0.6+0.9*pr),tma*0.9);
            float KK=mix(K,1.0,si), hz=smoothstep(0.012,0.05,v.y); c=mix(c,c*(1.0-KK)+mix(c*KK,cc,0.30+0.70*op),hz);
          } else {
          vec2 q=obl(v);
          float f=fbm(q+fbm(q*0.7)*0.6), k=kryt(f);
          float f2=fbm(q+sun.xz*0.12+fbm(q*0.7)*0.6);
          float lit=clamp(0.62+(f-f2)*mix(2.6,0.9,sivo),0.25,1.15);
          vec3 cc=mix(hor*0.62,mix(sunC,vec3(1.0),0.55)*1.12,lit)*mix(1.0,0.08,night)*mix(vec3(1.0),vec3(0.20,0.225,0.26)*(0.75+0.55*f),tma);
          if(uL>0.5){ cc*=mix(1.0,0.80+0.32*smoothstep(0.75,0.2,k),1.0-sivo); cc+=sunC*(1.0-night)*zak*(pow(s,18.0)*0.35+pow(s,160.0)*1.1)*(1.0-k)*k*2.6; // hrubý stred tmavší, okraj pri slnku žiari
            if(night>0.2){ float ml=max(dot(v,uMe),0.0); cc+=vec3(0.50,0.60,0.88)*uMf*night*step(0.0,uMe.y)*(0.020*lit+(pow(ml,26.0)*0.10+pow(ml,300.0)*0.4)*(1.0-0.8*k)*zak); } }
          if(zor>0.01){ float zl=clamp(0.35+(f-f2)*3.2+zg*0.35,0.0,1.0); cc=mix(cc,mix(vec3(0.20,0.13,0.20)+zf*0.10,zf*(0.62+0.75*zg),zl),zor*(0.55+0.4*zg)); cc+=vec3(1.0,0.42,0.12)*zor*pow(s,10.0)*(1.0-k)*0.7; } // spodok oblakov svieti od slnka, okraje najviac
          c=mix(c,cc,min(1.0,k+sivo)*smoothstep(0.015,mix(0.16,0.06,sivo),v.y)*mix(0.92,1.0,sivo)); }
        }
        if(blesk.w>0.001) c+=vec3(0.62,0.70,0.95)*blesk.w*(0.16+1.1*pow(max(0.0,dot(normalize(v),blesk.xyz)),9.0))*smoothstep(-0.05,0.1,v.y);
        if(uL<0.5&&night>0.3){ vec2 g=v.xz/(v.y+0.4)*220.0; float st=step(0.9975,h(floor(g)))*smoothstep(0.5,0.0,length(fract(g)-0.5)); c+=vec3(st)*night*(1.0-sivo)*smoothstep(0.05,0.3,v.y)*0.8; }
        if(uHm>0.0) c=mix(c,hor,uHm*smoothstep(0.55,0.02,v.y)); // obloha nad obzorom splynie s hmlou
        gl_FragColor=vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), mat);
    this.dome.frustumCulled = false; this.dome.renderOrder = -1000;
    scene.add(this.dome);
    // súhvezdia: najjasnejšie skutočné hviezdy na svojich miestach
    { const g = new THREE.BufferGeometry(), a = new Float32Array(HVIEZDY.length * 3), b = new Float32Array(HVIEZDY.length * 2); HVIEZDY.forEach(([ra, dec, m, f], i) => { const x = ra * Math.PI / 12, y = dec * Math.PI / 180; a.set([Math.cos(y) * Math.cos(x), Math.cos(y) * Math.sin(x), Math.sin(y)], 3 * i); b.set([10 ** (-0.16 * m), f], 2 * i); }); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('jf', new THREE.BufferAttribute(b, 2));
      this.hv = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...this.u, uPx: { value: 1 } }, transparent: true, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending,
        vertexShader: `attribute vec2 jf; uniform mat3 uHv; uniform float t,night,cloud,sivo,uMf,uPx; uniform vec2 uVo; uniform float uPz; varying vec3 vF; ${OBLAKY}
${PAN}
        void main(){ vec3 v=position*uHv; float k=0.0; if(v.y>0.015){ vec2 q=obl(v); k=uPz>0.5?pan(v).a:kryt(fbm(q+fbm(q*0.7)*0.6)); } float j=jf.x*(0.85+0.15*sin(t*6.0+position.x*90.0)); vF=mix(vec3(0.78,0.88,1.15),vec3(1.2,0.82,0.55),jf.y)*j*1.5*smoothstep(0.35,0.9,night)*(1.0-sivo)*(1.0-k)*smoothstep(-0.01,0.2,v.y)*(1.0-0.2*uMf);
          vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(v,1.0); gl_Position=dot(vF,vec3(1.0))>0.01?p.xyww:vec4(2.0,2.0,2.0,1.0); gl_PointSize=uPx*(1.7+1.5*jf.x); }`,
        fragmentShader: `varying vec3 vF; void main(){ float d=length(gl_PointCoord-0.5)*2.0; gl_FragColor=vec4(vF*(smoothstep(0.55,0.1,d)+0.12*smoothstep(1.0,0.0,d)),1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); this.hv.frustumCulled = false; this.hv.renderOrder = -999; scene.add(this.hv); }
    this.hmla = new Hmla(0xbcd3e6); scene.fog = this.hmla.f;
    this.sun = new THREE.DirectionalLight(0xffffff, 3); POC.uMh.value = this.u.hor.value; POC.uMz.value = this.u.zen.value; POC.uMs.value = this.u.sun.value;  // tie isté farby odrážajú mokré plochy
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x5a6a35, 1);
    scene.add(this.sun, this.sun.target, this.hemi);
    this.tiene = new Tiene(scene, this.sun);
    this.renderer = renderer; this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene(); this.envDome = new THREE.Mesh(this.dome.geometry, mat); this.envDome.frustumCulled = false; this.envScene.add(this.envDome);
    const gr = new THREE.Mesh(new THREE.CircleGeometry(50, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4a5a2a })); gr.position.y = -2; this.envGround = gr; this.envScene.add(gr);
    this.dir = new THREE.Vector3();
  }

  /** tiene slnka: vyp, niz, norm; kval = celková kvalita */
  nastavTiene(rezim, kval) { this.tiene.nastav(rezim, kval, Math.min(4096, this.renderer.capabilities.maxTextureSize)); }

  setHour(h) {
    this.hour = h;
    const lat = 49.1 * Math.PI / 180, dec = -23.44 * Math.cos((this.den + 10) / 365 * 6.2832) * Math.PI / 180, H = (h - (this.den > 88 && this.den < 299 ? 12.72 : 11.72)) * 15 * Math.PI / 180; // letný a zimný čas
    const sinE = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H), el = Math.asin(sinE);
    const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)); // od juhu na západ
    const E = el * 180 / Math.PI;
    let i = 1; while (i < RAMP.length - 1 && RAMP[i][0] < E) i++;
    const a = RAMP[i - 1], b = RAMP[i], k = Math.min(1, Math.max(0, (E - a[0]) / (b[0] - a[0])));
    this.u.zen.value.lerpColors(a[1], b[1], k); this.u.hor.value.lerpColors(a[2], b[2], k); this.u.sunC.value.lerpColors(a[3], b[3], k);
    const s = this.sivo, siv = (c, k) => { const l = (c.r * 0.3 + c.g * 0.59 + c.b * 0.11) * k; c.r += (l * 0.95 - c.r) * s; c.g += (l * 0.99 - c.g) * s; c.b += (l * 1.06 - c.b) * s; }; siv(this.u.hor.value, 0.78); siv(this.u.zen.value, 1.55); this.u.sivo.value = s; this.u.cloud.value = this.obl; this.u.tma.value = this.tma; if (this.tma > 0.01) { this.u.hor.value.multiplyScalar(1 - 0.5 * this.tma); this.u.zen.value.multiplyScalar(1 - 0.58 * this.tma); } const hm = Math.max(0, 1 - this.vis / 5000); this.u.zen.value.lerp(this.u.hor.value, hm); this.E = E;
    this.u.zor.value = POC.uLesk.value > 0.5 ? THREE.MathUtils.smoothstep(E, -8, -1.5) * (1 - THREE.MathUtils.smoothstep(E, 3, 13)) * (1 - THREE.MathUtils.smoothstep(s, 0.25, 0.8)) * Math.max(0, 1 - 1500 / this.vis) : 0; this.u.zs.value.set(-Math.sin(az), Math.cos(az));
    const D = this.d2000 = dni(this.den, h), th = hviezdnyCas(D), me = mesiac(D), U = this.u; smer(me.ra, me.dec, th, U.uMe.value); { const o = slnko(D), x = this._x || (this._x = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]); smer(o.ra, o.dec, th, U.uSl.value); smer(0, 0, th, x[0]); smer(Math.PI / 2, 0, th, x[1]); smer(0, Math.PI / 2 - 1e-6, th, x[2]); U.uHv.value.set(x[0].x, x[0].y, x[0].z, x[1].x, x[1].y, x[1].z, x[2].x, x[2].y, x[2].z); }
    const mv = U.uMe.value, mes = this.mes = Math.pow(me.f, 1.4) * THREE.MathUtils.smoothstep(mv.y, -0.02, 0.3); U.uMf.value = me.f; // koľko svieti mesiac
    const e2 = Math.max(el, 0.035); this.dir.set(-Math.sin(az) * Math.cos(e2), Math.sin(e2), Math.cos(az) * Math.cos(e2)); if (E > -4) U.uSl.value.set(-Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    if (E < -5) { if (mes > 0.03) this.dir.set(mv.x, Math.max(mv.y, 0.14), mv.z); else this.dir.set(-0.35, 0.8, 0.45); } /* v noci svieti mesiac, bez neho slabé svetlo hviezd zhora */ this.dir.normalize(); const noc = THREE.MathUtils.smoothstep(-E, 5, 8), prech = E < 0 ? 0.25 + 0.75 * THREE.MathUtils.smoothstep(Math.abs(E + 5), 0, 1.6) : 1;
    U.sunC.value.multiplyScalar(1 - noc * (1 - (0.12 + 0.88 * mes))); U.sun.value.copy(this.dir); POC.uMc.value.copy(U.sunC.value).multiplyScalar(Math.max(0, 1 - 1.06 * s));
    this.night = this.u.night.value = Math.min(1, Math.max(0, (2 - E) / 8));
    this.sun.color.lerpColors(a[3], b[3], k); this.sila = this.sun.intensity = (a[4] + (b[4] - a[4]) * k) * (1 - 0.92 * s) * prech * (1 + noc * (0.75 + 2.9 * mes - 1)); this.tiene.sila = (1 - THREE.MathUtils.smoothstep(s, 0.45, 0.85)) * Math.max(1 - THREE.MathUtils.smoothstep(-E, 0.5, 4), noc * THREE.MathUtils.smoothstep(mes, 0.04, 0.3)); this.tiene.mesiac = E < -4; // pod mrakom tiene slabnú; po západe slnka a v noci bez mesiaca nie sú žiadne, vtedy sa ani nekreslia
    this.hemi.color.lerpColors(this.u.zen.value, this.u.hor.value, 0.6).lerp(this._n || (this._n = new THREE.Color(0x414b66)), this.night * 0.55); this.hemi.intensity = (a[5] + (b[5] - a[5]) * k) * 1.25 * (1 + 0.8 * s + Math.max(0, 1 - Math.abs(E - 13) / 20) * 0.75 + this.night * (1.5 + this.biela * 1.4)) * (1 - 0.15 * this.tma) + BLESK * this.blesk; this.hemi.groundColor.setHex(0x5a6a35).lerp(this._w || (this._w = new THREE.Color(0xaab4c4)), this.biela);
    this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value, 0.22);
    this.envGround.material.color.setHex(0x4a5a2a).lerp(this._w, this.biela * 0.8).multiplyScalar(0.12 + 0.88 * (1 - this.night));
    this.obloha();
  }
  /** odraz oblohy pre lesklé plochy; kým karta pripravuje jeho programy, skúsi sa o chvíľu znova */
  obloha() {
    let e; this.znova = lenivo(this.renderer, () => { e = this.pmrem.fromScene(this.envScene, 0, 0.1, 100); }, 60) ? 12 : 0;
    if (this.znova && this.env) { this.pmrem.volny = e; return; } if (this.env) this.pmrem.volny = this.env; /* dva obrazy sa striedajú */ this.env = e; this.scene.environment = e.texture; this.scene.environmentIntensity = 0.45 + this.night * (1.6 + 6 * (1 - Math.max(this.sivo, this.obl * 0.6))); /* v noci slabé svetlo z okolia, aby rušne a vozne neboli čierne; zem a stromy to nemení, tie odraz oblohy nemajú; jasná nočná obloha je tmavšia ako mraky, treba viac */
  }

  update(cam, dt, vonku = true) { this.u.uRi.value = DRUHY.ri; this.u.uHm.value = this.dohlad ? 1 - THREE.MathUtils.smoothstep(this.vis, 1000, 12000) : this.inv ? this.hmla.hore(cam.position.y) : 0; POC.uMt.value = this.u.t.value % 3600; POC.uMn.value = this.night; if (!dt) this.hmla.krok(cam.position, { vis: this.vis, E: this.E ?? 30, h: this.hour ?? 12, den: this.den, sivo: this.sivo, inv: this.inv, prsi: POC.uPrsi.value, mokro: POC.uMok.value, efekt: POC.uLesk.value > 0.5, presne: this.dohlad }); if (TMA.t && !dt) TMA.t.krok(cam, this.night, this.biela);
    this.u.t.value += dt; if (dt) { const w = this.vietor; this.u.uVo.value.x += dt * (w ? w.x : -2) * 0.0022; this.u.uVo.value.y += dt * (w ? w.y : -0.8) * 0.0022; this.oblaky.posun(dt, (w ? w.x : -2) * 2, (w ? w.y : -0.8) * 2); } else { this.oblaky.krok(cam, this); this.sun.intensity = this.sila * TIEN_OBL.uObK.value; if (this.oblaky.novy) { this.oblaky.novy = false; if (this.oblaky.skok) this.znova = 1; } } /* oblak pred slnkom zoslabí svetlo pri hráčovi */ if (!dt) { this.hv.visible = this.night > 0.35 && this.sivo < 0.95 && POC.uLesk.value > 0.5; this.hv.material.uniforms.uPx.value = Math.max(1, this.renderer.domElement.height / 760) * Math.min(2, 50 / (cam.fov || 50)); } if (this.znova && !--this.znova) this.obloha();
    this.sun.target.position.copy(cam.position); this.sun.position.copy(this.dir).multiplyScalar(350).add(cam.position); this.tiene.krok(cam, this.dir, vonku);
  }
}
