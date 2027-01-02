// Prášenie snehu: vietor ženie nízko nad zemou jemný sneh a v stupni PC Ultra víri aj spod kolies idúceho vlaku.
// Pohyb častíc počíta grafická karta, procesor zapisuje len miesto a čas vzniku nových.
import * as THREE from 'three';
import { POC } from './rocne.js';
import { HMLA } from './hmla.js';
import { SVIETI } from './luce.js';

const KON = '#include <tonemapping_fragment>\n#include <colorspace_fragment>', med = (x, a, b) => THREE.MathUtils.smoothstep(x, a, b), a3 = new THREE.Vector3(), b3 = new THREE.Vector3(), Q0 = new THREE.Vector3();
/** farba podľa denného svetla a lámp, mäkký obláčik */
const FS = `uniform float uF; varying float vA; varying vec3 vL; void main(){ vec2 q=gl_PointCoord*2.0-1.0; float d=dot(q,q); if(d>1.0) discard; float a=(1.0-d)*(1.0-d)*vA; if(a<0.004) discard; gl_FragColor=vec4(vec3(1.10,1.14,1.20)*uF+vL*0.8,a);\n${KON}\n}`;

const K = 32, KR = 4; // políčka výšok zeme: počet a m
export class Prasenie {
  /** u = spoločné hodnoty zrážok (pocasie.js) */
  constructor(scene, u) {
    this.u = u; this.H = new Float32Array(K * K); this.C = new Int32Array(K * K * 2).fill(1 << 30); this.tx = new THREE.DataTexture(this.H, K, K, THREE.RedFormat, THREE.FloatType); this.us = { value: 0 }; this.uo = { value: new THREE.Vector2() }; this.ub = { value: new THREE.Vector2() }; this.uw = { value: new THREE.Vector2(1, 0) };
    // sneh hnaný vetrom: tri priesvitné vrstvy nad zemou s pásmi, ktoré bežia po vetre; výšky zeme sú v malej textúre a pri jazde sa dopĺňajú len nové políčka
    const g = new THREE.InstancedBufferGeometry(), P = [], I = [], n = K - 1; for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { P.push(x, 0, z); if (x < n - 1 && z < n - 1) { const a = z * n + x; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); } } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('vr', new THREE.InstancedBufferAttribute(new Float32Array([0, 1, 2]), 1)); g.instanceCount = 3;
    this.v = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...u, uVy: { value: this.tx }, uB: this.ub, uS: this.us, uOv: this.uo, uSm: this.uw, uMn: POC.uMn }, vertexShader: `attribute float vr; uniform sampler2D uVy; uniform vec2 uB; varying vec3 vP,vL; varying float vR; ${SVIETI}
void main(){ ivec2 c=ivec2(uB)+ivec2(position.xz); ivec2 t=ivec2(mod(vec2(c),${K}.0)); vP=vec3(float(c.x)*${KR}.0,texelFetch(uVy,t,0).r+0.12+vr*(0.22+vr*0.16),float(c.y)*${KR}.0); vR=vr; vL=svieti(vP); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.0); }`, fragmentShader: `uniform float uF,uS,uMn; uniform vec2 uOv,uSm; varying vec3 vP,vL; varying float vR;
float h2(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){ float d=distance(vP,cameraPosition), k=smoothstep(1.5,6.0,d)*smoothstep(56.0,26.0,d); if(k<0.01) discard; vec2 q=vP.xz-uOv*(1.0+0.22*vR), s=vec2(dot(q,vec2(-uSm.y,uSm.x)),dot(q,uSm)); s.x+=1.3*n2(s*0.13+vR*9.0)+0.35*n2(s*vec2(0.5,0.4));
 float g=smoothstep(0.62-0.34*uS,0.95-0.2*uS,n2(vec2(s.x*0.16,s.y*0.05)+vR*3.7)), a=n2(vec2(s.x*1.5,s.y*0.16)+vR*17.0)*0.62+n2(vec2(s.x*4.3,s.y*0.45)+vR*5.0)*0.38; a=smoothstep(0.36,0.86,a)*(0.35+0.65*g)*g*k*uS*(0.85-0.2*vR); if(a<0.004) discard;
 gl_FragColor=vec4(vec3(1.12,1.16,1.22)*uF*(1.0-0.55*uMn)+vL*0.8,a);\n${KON}\n}` }));
    // sneh spod kolies: p0 = miesto a čas vzniku, v0 = rýchlosť a veľkosť
    const M = this.M = 4500, k = this.k = new THREE.BufferGeometry(), at = (n) => { const x = new THREE.BufferAttribute(new Float32Array(M * 4), 4); x.setUsage(THREE.DynamicDrawUsage); k.setAttribute(n, x); return x; }; this.p0 = at('p0'); this.v0 = at('v0'); for (let i = 0; i < M; i++) this.p0.setW(i, -99); k.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * 3), 3)); this.ut = { value: 0 }; this.i = 0; this.dl = 0;
    this.d = new THREE.Points(k, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...u, uTk: this.ut }, vertexShader: `attribute vec4 p0,v0; uniform float uTk,uP; uniform vec2 uW; varying float vA; varying vec3 vL; ${SVIETI}
void main(){ float t=uTk-p0.w, z=1.5+fract(p0.x*7.3)*1.3, f=t/z; if(f<0.0||f>1.0){ gl_Position=vec4(2.0,2.0,2.0,1.0); gl_PointSize=1.0; vA=0.0; vL=vec3(0.0); return; }
 float o=(1.0-exp(-1.5*t))/1.5; vec3 p=p0.xyz+v0.xyz*o+vec3(uW.x,0.0,uW.y)*(t-o)*0.8; p.y+=0.35*t-0.22*t*t; vec4 m=viewMatrix*vec4(p,1.0); float d=length(m.xyz); vA=0.6*smoothstep(0.0,0.08,f)*(1.0-f)*(1.0-f)*smoothstep(1.2,4.0,d); vL=svieti(p); gl_Position=projectionMatrix*m; gl_PointSize=clamp(uP*v0.w*(0.5+3.2*sqrt(f))/max(0.4,-m.z),1.0,260.0); }`, fragmentShader: FS }));
    for (const o of [this.v, this.d]) { o.frustumCulled = false; o.visible = false; o.renderOrder = 5; scene.add(o); } this.T = 0; this.sila = 0; this.vl = new Map();
  }
  /** nová častica: miesto, rýchlosť, veľkosť v m */
  daj(x, y, z, vx, vy, vz, r) { const i = this.i; this.p0.setXYZW(i, x, y, z, this.ut.value); this.v0.setXYZW(i, vx, vy, vz, r); this.i = (i + 1) % this.M; this.nov++; }
  /** s = stav počasia, biela = pokrytie zeme snehom pri vlaku 0–1, vlaky = [{ o: teleso, l: dĺžka, prvy }] */
  krok(dt, cam, s, w, biela, tunel, vlaky) {
    const L = HMLA.land, st = this.st = POC.uLesk.value, c = cam.position, suchy = biela * (1 - med(POC.uMok.value, 0.1, 0.4)), vie = Math.hypot(w.x, w.y);
    const zije = L && st > 0.5 && suchy > 0.25 && dt > 0; this.nov = 0; this.jazda = 0; const zac = this.i; this.ut.value += dt; if (zije && vlaky) this.kolesa(dt, c, vlaky, suchy, !!(L.ultra && L.ultra.prasenie) && st > 1.5);
    const k = !zije || tunel ? (dt > 0 ? 0 : this.sila) : suchy * Math.min(1, 0.12 + med(vie, 1.5, 9) * 0.8 + s.sneh * 0.3 + this.jazda * 0.5); this.sila += (k - this.sila) * Math.min(1, dt * 0.7); this.us.value = this.sila; this.v.visible = this.sila > 0.03;
    if (this.v.visible) { this.uo.value.x += w.x * dt * 1.5; this.uo.value.y += w.y * dt * 1.5; if (vie > 0.3) this.uw.value.set(w.x / vie, w.y / vie); this.vysky(L, c); }
    if (this.nov) { this.kon = this.ut.value + 3; for (const a of [this.p0, this.v0]) { if (a.updateRanges.length > 24) { a.clearUpdateRanges(); a.addUpdateRange(0, this.M * 4); } else { const n1 = Math.min(this.nov, this.M - zac); a.addUpdateRange(zac * 4, n1 * 4); if (n1 < this.nov) a.addUpdateRange(0, (this.nov - n1) * 4); } a.needsUpdate = true; } } this.d.visible = this.ut.value < (this.kon || 0); if (this.ut.value > 4000 && !this.d.visible) this.ut.value = 0;
  }
  /** výšky zeme okolo kamery, po novom riadku políčok */
  vysky(L, c) {
    const x0 = Math.floor(c.x / KR) - (K >> 1), z0 = Math.floor(c.z / KR) - (K >> 1); if (this.ub.value.x === x0 && this.ub.value.y === z0 && this.n0 && (this.n0 = (this.n0 + 1) % 90)) return; const cele = !this.n0; this.n0 = 1; this.ub.value.set(x0, z0); let zm = false;
    for (let z = z0; z < z0 + K; z++) for (let x = x0; x < x0 + K; x++) { const i = ((z % K + K) % K) * K + (x % K + K) % K; if (!(cele && this.H[i] < -9000) && this.C[2 * i] === x && this.C[2 * i + 1] === z) continue; this.C[2 * i] = x; this.C[2 * i + 1] = z; this.H[i] = L.y(x * KR, z * KR, -9999); zm = true; } if (zm) this.tx.needsUpdate = true;
  }
  /** spod kolies každého vozidla do 230 m: rýchlosť sa berie z posunu telesa, čelo vlaku víri najviac */
  kolesa(dt, c, vlaky, sila, ultra) {
    const V = new Map(); for (const { o, l, prvy, posl } of vlaky()) {
      const p = o.position, m = this.vl.get(o), d = p.distanceTo(c); V.set(o, [p.x, p.y, p.z]); if (!m || d > 230) continue; const vx = (p.x - m[0]) / dt, vz = (p.z - m[2]) / dt, v = Math.hypot(vx, vz); if (v < 4 || v > 90) continue; if (d < 70) this.jazda = Math.max(this.jazda, med(v, 6, 36)); if (!ultra) continue; const den = this.tma ? this.tma.den(b3.set(p.x, p.y + 2, p.z)) : 1; if (den < 0.2) continue;
      const k = med(v, 4, 38), fx = vx / v, fz = vz / v, rx = -fz, rz = fx, mn = (30 + 130 * k) * k * sila * (d < 90 ? 1 : 0.5) * dt; let n = Math.floor(mn * (1 + (prvy ? 0.8 : 0) + (posl ? 1.2 : 0)) + Math.random());
      while (n-- > 0) { const s = Math.random() < 0.5 ? -1 : 1, celo = prvy && Math.random() < 0.5, kon = !celo && posl && Math.random() < 0.6, u = kon ? -l / 2 - Math.random() * 1.5 : celo ? l / 2 + 0.4 - Math.random() * 1.6 : (Math.random() - 0.5) * l * 0.92, b = kon ? Math.random() * 1.3 : 0.9 + Math.random() * 0.8, von = 0.8 + Math.random() * Math.random() * 5 * (0.3 + k), t = 0.25 + Math.random() * 0.35;
        this.daj(p.x + fx * u + rx * s * b, p.y + 0.12 + Math.random() * 0.25, p.z + fz * u + rz * s * b, vx * t + rx * s * von, 0.3 + Math.random() * Math.random() * (0.8 + (kon ? 5.4 : 3.8) * k), vz * t + rz * s * von, (kon ? 0.6 : 0.4) + Math.random() * 0.5); }
    } this.vl = V;
  }
}
