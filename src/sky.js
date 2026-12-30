// Obloha, slnko, hmla a svetlo podľa hodiny (Liptov, jún). Oblaky sú počítané v shaderi, bez obrázkov.
import * as THREE from 'three';
import { Tiene } from './tiene.js';
import { lenivo } from './lenive.js';
import { POC } from './rocne.js';
import { TMA } from './tma.js';
import { Hmla } from './hmla.js';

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

/** o koľko rozjasní krajinu blesk */
export const BLESK = 2.6;
export class Sky {
  constructor(renderer, scene) {
    this.scene = scene; this.renderer = renderer;
    this.u = { zen: { value: C('#2767b8') }, hor: { value: C('#bcd3e6') }, sunC: { value: C('#fff') }, sun: { value: new THREE.Vector3(0, 1, 0) }, t: { value: 0 }, night: { value: 0 }, cloud: { value: 0.5 }, sivo: { value: 0 }, blesk: { value: new THREE.Vector4(0, 0.3, 1, 0) }, tma: { value: 0 }, zor: { value: 0 }, zs: { value: new THREE.Vector2(0, 1) } }; this.tma = 0; this.blesk = 0; this.den = 172; this.obl = 0.5; this.sivo = 0; this.vis = 40000; this.biela = 0;
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
      vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo; uniform vec4 blesk; uniform float tma,zor; uniform vec2 zs;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<6;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=0.5; } return s; }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.0);
        vec3 c=mix(hor,zen,pow(smoothstep(0.0,0.75,y),0.55));
        float s=max(dot(v,sun),0.0);
        // zore: žiara pri obzore okolo slnka, oproti slabý ružový pás; pri slnku oranžová, ďalej ružová až fialová
        float zg=0.0; vec3 zf=vec3(0.0); if(zor>0.01){ zg=dot(v.xz,zs)/max(length(v.xz),1e-3)*0.5+0.5; float zu=zg*zg*zg; zf=mix(vec3(0.50,0.17,0.27),mix(vec3(0.95,0.19,0.09),vec3(1.10,0.34,0.05),zu),smoothstep(0.35,0.95,zg));
          c=mix(c,zf*vec3(1.0,0.86,0.80),zor*(0.14+0.72*zu)*exp(-y*mix(9.0,4.2,zu))); c+=vec3(1.0,0.40,0.10)*zor*(pow(s,30.0)*0.35+pow(s,300.0)*0.9); }
        c+=sunC*(pow(s,8.0)*0.10+pow(s,64.0)*0.22)*(1.0-night*0.8);
        c+=sunC*smoothstep(0.99975,0.99990,s)*mix(14.0,2.0,night);
        if(v.y>0.015){
          vec2 q=v.xz/(v.y+0.12)*1.5+vec2(t*0.004,t*0.0015);
          float f=fbm(q+fbm(q*0.7)*0.6), k=smoothstep(1.0-cloud-0.06,1.0-cloud+0.26,f);
          float f2=fbm(q+sun.xz*0.12+fbm(q*0.7)*0.6);
          float lit=clamp(0.62+(f-f2)*mix(2.6,0.9,sivo),0.25,1.15);
          vec3 cc=mix(hor*0.62,mix(sunC,vec3(1.0),0.55)*1.12,lit)*mix(1.0,0.08,night)*mix(vec3(1.0),vec3(0.20,0.225,0.26)*(0.75+0.55*f),tma);
          if(zor>0.01){ float zl=clamp(0.35+(f-f2)*3.2+zg*0.35,0.0,1.0); cc=mix(cc,mix(vec3(0.20,0.13,0.20)+zf*0.10,zf*(0.62+0.75*zg),zl),zor*(0.55+0.4*zg)); cc+=vec3(1.0,0.42,0.12)*zor*pow(s,10.0)*(1.0-k)*0.7; } // spodok oblakov svieti od slnka, okraje najviac
          c=mix(c,cc,min(1.0,k+sivo)*smoothstep(0.015,mix(0.16,0.06,sivo),v.y)*mix(0.92,1.0,sivo));
        }
        if(blesk.w>0.001) c+=vec3(0.62,0.70,0.95)*blesk.w*(0.16+1.1*pow(max(0.0,dot(normalize(v),blesk.xyz)),9.0))*smoothstep(-0.05,0.1,v.y);
        if(night>0.3){ vec2 g=v.xz/(v.y+0.4)*220.0; float st=step(0.9975,h(floor(g)))*smoothstep(0.5,0.0,length(fract(g)-0.5)); c+=vec3(st)*night*(1.0-sivo)*smoothstep(0.05,0.3,v.y)*0.8; }
        gl_FragColor=vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), mat);
    this.dome.frustumCulled = false; this.dome.renderOrder = -1000;
    scene.add(this.dome);
    this.hmla = new Hmla(0xbcd3e6); scene.fog = this.hmla.f;
    this.sun = new THREE.DirectionalLight(0xffffff, 3); POC.uMh.value = this.u.hor.value; POC.uMz.value = this.u.zen.value; POC.uMs.value = this.u.sun.value; POC.uMc.value = this.u.sunC.value; // tie isté farby odrážajú mokré plochy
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
    const e2 = E < -4 ? 0.7 : Math.max(el, 0.035); // v noci svieti „mesiac“
    this.dir.set(-Math.sin(az) * Math.cos(e2), Math.sin(e2), Math.cos(az) * Math.cos(e2)).normalize();
    this.u.sun.value.copy(this.dir);
    this.night = this.u.night.value = Math.min(1, Math.max(0, (2 - E) / 8));
    this.sun.color.copy(this.u.sunC.value); this.sun.intensity = (a[4] + (b[4] - a[4]) * k) * (1 - 0.92 * s); this.tiene.sila = 1 - THREE.MathUtils.smoothstep(s, 0.45, 0.85); // pod mrakom tiene slabnú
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

  update(cam, dt, vonku = true) { POC.uMt.value = this.u.t.value % 3600; POC.uMn.value = this.night; if (!dt) this.hmla.krok(cam.position, { vis: this.vis, E: this.E ?? 30, h: this.hour ?? 12, den: this.den, sivo: this.sivo, prsi: POC.uPrsi.value, mokro: POC.uMok.value, efekt: POC.uLesk.value > 0.5 }); if (TMA.t && !dt) TMA.t.krok(cam, this.night, this.biela);
    this.u.t.value += dt; if (this.znova && !--this.znova) this.obloha();
    this.sun.target.position.copy(cam.position); this.sun.position.copy(this.dir).multiplyScalar(350).add(cam.position); this.tiene.krok(cam, this.dir, vonku);
  }
}
