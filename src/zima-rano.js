// Zimné ráno a večer pri trati: z komínov domov stúpa dym, zaparkované autá sú zasnežené a ráno ich ľudia škrabú pri bežiacom motore, pred stanicou sa odhŕňa sneh a ľuďom vidno dych.
// Kde a kedy sa čo deje, vychádza z miesta na mape a zo spoločného času (plan-aut.js), všetci hráči vidia to isté. Ľudí kreslí Cestujuci (cez pri-domoch.js), autá okolie.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { chlad } from './dav-model.js';
import { SVET, VIETOR } from './dym.js';
import { efekty } from './efekty.js';

const KOM = 48, OBL = 15, DYM = 430, AUTA = 330, mod = (a, n) => ((a % n) + n) % n;
/** podiel domov, kde sa práve kúri, podľa hodiny */
export const kuri = (H) => (H < 4.5 ? 0.28 : H < 6 ? 0.28 + (H - 4.5) * 0.3 : H < 9 ? 0.73 : H < 15 ? 0.4 : H < 17 ? 0.4 + (H - 15) * 0.17 : H < 22.5 ? 0.74 : 0.4);
/** dym zo všetkých komínov naraz: jedno kreslenie, oblaky počíta grafická karta. ia = [fáza, náhoda, náhoda, sila], ip = ústie komína */
function dymDomov() {
  const N = KOM * OBL, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [k, s] of [['ia', 4], ['ip', 3]]) { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } g.instanceCount = 0;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: SVET.uT, uSun: SVET.uSun, uSunC: SVET.uSunC, uZen: SVET.uZen, uHor: SVET.uHor, uNight: SVET.uNight, uV: VIETOR },
    vertexShader: `attribute vec4 ia; attribute vec3 ip; uniform float uT; uniform vec2 uV; varying vec2 vU; varying float vA,vS,vD;
void main(){ float zi=13.0, a=fract(uT/zi+ia.x), s=a*zi, q=ia.y*6.2832+floor(uT/zi+ia.x)*2.4, w=0.7+0.3*sin(uT*0.07+ia.y);
  vec3 p=ip; p.y+=5.5*(1.0-exp(-s/4.0))+s*0.16; float sv=length(uV); vec2 sm=sv>0.05?uV/sv:vec2(1.0,0.0); p.xz+=sm*w*clamp(sv,0.3,9.0)/2.0*(s*0.75-1.6*(1.0-exp(-s/2.2))); // dym z komínov domov ide s vetrom sveta p+=vec3(cos(q),0.3*sin(q*1.7),sin(q))*s*0.055;
  vec4 mv=viewMatrix*modelMatrix*vec4(p,1.0); mv.xy+=position.xy*(0.24+s*0.155*(0.8+0.4*ia.z)); vD=-mv.z; vU=position.xy; vS=ia.z; vA=smoothstep(0.0,0.05,a)*pow(1.0-a,1.2)*0.85*ia.w; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uSunC,uZen,uHor; uniform float uNight,uT; varying vec2 vU; varying float vA,vS,vD;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){ float d=length(vU); if(d>1.0||vA<0.004) discard; float f=n(vU*1.9+vS*37.0+vec2(0.0,uT*0.06))*0.65+n(vU*4.3+vS*11.0)*0.35, k=smoothstep(1.0,0.25,d+(f-0.5)*0.8);
  vec3 c=vec3(0.60,0.655,0.75)*(uSunC*0.5+uZen*0.4+uHor*0.5); c=mix(c,vec3(dot(c,vec3(0.3,0.55,0.15)))*vec3(0.92,0.97,1.08)*0.4,uNight); c=mix(uHor,c,exp(-pow(vD*0.00005,2.0))); gl_FragColor=vec4(c,k*vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 5; o.visible = false; o.raycast = () => {}; o.name = 'dym domov'; return o;
}
/** škrabka: počiatok v dlani, mieri v smere predlaktia (−y) */
function skrabka() { const b = new Builder(); b.rod([0, 0.06, 0], [0, -0.24, 0], 0.014, 0xc42b24, 6).box(0, -0.27, 0, 0.11, 0.07, 0.012, 0xd8b01e); return b.build(); }
/** kde má pravú dlaň, kto stojí a hýbe rukou (typ 9 v dav-model.js); M = miesto človeka */
const RX = new THREE.Matrix4(), T1 = new THREE.Matrix4();
function vDlani(M, f, m = 1) { const a = 1.35 + 0.25 * Math.sin(f), b = 0.3 + 0.12 * Math.sin(f * 0.61); return M.multiply(T1.makeScale(m, m, m)).multiply(T1.makeTranslation(0.229, 1.41, 0)).multiply(RX.makeRotationX(b)).multiply(T1.makeTranslation(0, 1.13 - 1.41, 0)).multiply(RX.makeRotationX(a)).multiply(T1.makeTranslation(-0.012, 0.82 - 1.13, -0.02)); }

export class ZimaRano {
  /** h = { scene, net, land, ces, plan, hod(), domoch, okolie, cam } */
  constructor(h) { this.h = h; this.K = new Map(); this.L = []; this.S = []; this.tH = 0; this.tD = 0; this.dym = dymDomov(); this.skr = new THREE.InstancedMesh(skrabka(), new THREE.MeshLambertMaterial({ vertexColors: true }), 8); this.skr.count = 0; this.skr.visible = false; this.skr.frustumCulled = false; h.scene.add(this.dym, this.skr); this.M = new THREE.Matrix4(); this.V = new THREE.Vector3(); }
  reset() { this.K.clear(); this.L = []; this.S = []; this.tH = 0; this.dym.visible = this.skr.visible = false; }
  den() { return Math.floor(this.h.plan.cas() / 86400); }

  // ------------------------------------------------ dym z komínov
  kominy(c, z) {
    const { land, net, hod } = this.h, H = hod(), D = [], p = kuri(H) * (z > 0.8 ? 1 : 0.35), X = Math.floor(c.x / 200), Z = Math.floor(c.z / 200);
    if (z > 0) for (let i = X - 2; i <= X + 2; i++) for (let j = Z - 2; j <= Z + 2; j++) { const ch = land.ch.get(i + ',' + j); if (!ch) continue; for (const d of ch.hs || []) { if (!d.kom) continue; const r = Math.hypot(d.kom[0] - c.x, d.kom[2] - c.z); if (r < DYM) D.push([r, d]); } }
    D.sort((a, b) => a[0] - b[0]); const nove = new Map(); let n = 0;
    for (const [, d] of D) { const id = d.idk ?? (d.idk = miesto(net, d.ax, d.az)), je = nah(id, 301) < 0.82 && nah(id, 302, Math.floor(H / 3)) < p, k = this.K.get(id); if (!je && !(k && k.s > 0.02)) continue; if (n++ >= KOM) break; nove.set(id, { p: d.kom, s: k ? k.s : this.bol ? 0 : 1, c: je ? 0.6 + nah(id, 303) * 0.4 : 0, id }); } this.K = nove; this.bol = 1;
  }
  /** kto začne kúriť, tomu sa z komína rozdymí postupne; údaje pre kartu sa menia dvakrát za sekundu */
  oblaky(dt) {
    if ((this.tD -= dt) > 0) return; this.tD = 0.5; const o = this.dym; if (!this.K.size) { o.visible = false; return; } const [k0] = this.K.values(), A = o.geometry.attributes.ia, P = o.geometry.attributes.ip, ox = Math.round(k0.p[0] / 100) * 100, oz = Math.round(k0.p[2] / 100) * 100; let n = 0;
    for (const k of this.K.values()) { k.s += Math.max(-0.02, Math.min(0.02, k.c - k.s)); for (let i = 0; i < OBL; i++, n++) { A.setXYZW(n, (i + nah(k.id, 304, i) * 0.6) / OBL + nah(k.id, 305), nah(k.id, 306, i), nah(k.id, 307, i), k.s); P.setXYZ(n, k.p[0] - ox, k.p[1], k.p[2] - oz); } }
    o.position.set(ox, 0, oz); o.geometry.instanceCount = n; for (const a of [A, P]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } o.visible = true;
  }

  // ------------------------------------------------ autá v snehu a škrabanie
  /** kedy sa ide k autu a ako dlho to trvá [hodina, trvanie] */
  rano(c) { const h = cislo(c.id, this.den(), 311); return nah(h, 1) < 0.72 ? [5.4 + nah(h, 2) * 2.9, 0.13 + nah(h, 3) * 0.09, h] : null; }
  auta(c, zima) {
    const { okolie, domoch, hod, land } = this.h, H = hod(), doma = new Set(okolie.doma.L); let zm = false; const S = [];
    for (const a of okolie.vsetkyAuta()) {
      let sn, off = true; if (zima && a.y !== undefined && !a.nie && domoch.sneh(a.y) && a.id !== undefined) { const u = nah(a.id, a.kl | 0, 312); if (u < (H < 9.5 || H > 20 ? 0.92 : 0.45)) sn = 1; const D = Math.hypot(a.x - c.x, a.z - c.z);
        if (sn && doma.has(a) && D < AUTA && [0, 1, 5, 6, 7, 8].includes(a.k)) { const r = this.rano(a); if (r && H > r[0] && H < r[0] + r[1] + 0.35) { const k = (H - r[0]) / r[1], q = { a, r, D, k }; sn = Math.max(0, Math.round((1 - k) * 8) / 8); off = false; if (k < 1) S.push(q); else S.push(Object.assign(q, { hotovo: 1 })); } } }
      if (a.sn !== sn) { a.sn = sn; zm = true; } if (a.off !== off && doma.has(a)) { a.off = off; zm = true; } }
    S.sort((p, q) => p.D - q.D); const V = (s, u, v) => { const n = Math.sin(s.a.a), k = Math.cos(s.a.a); return [s.a.x + u * k + v * n, s.a.z - u * n + v * k]; }; this.L = S.slice(0, 8).map((s) => { const o = this.L.find((q) => q.a === s.a); if (o) return Object.assign(o, s); s.W = (u, v) => V(s, u, v); s.zle = TRASA.some(([u, v]) => land.vDome(...s.W(u, v), 0.35)); return s; }); if (zm) okolie.prekresli();
  }
  skrabe(dt, c, V) {
    const { land, plan, domoch, scene } = this.h, T = plan.cas(), E = efekty(scene); let n = 0;
    for (const s of this.L) { const A = s.a, sm = nah(s.r[2], 5) < 0.5 ? 1 : -1; if (A.nie) continue; if (s.D < 110) { const [x, z] = s.W(0.45, 2.15), [vx, vz] = [Math.sin(A.a), Math.cos(A.a)]; E.daj('para', [x, A.y + 0.28, z], [vx * 0.8, 0.12, vz * 0.8], dt * 7, 0.14, 0.05); } // výfuk
      if (s.hotovo || s.zle) { s.q = null; continue; } if (!s.q) s.q = Object.assign(domoch.clovek(s.r[2], { x: A.x, z: A.z, y: A.y, a: 0, typ: 0, dieta: false }), { nova: 1 });
      const P = 62, e = mod(T + s.r[2] % 97, 2 * P), t = e < P ? e : 2 * P - e; let b = 0, i = 0; for (; i < CAS.length - 1; i++) { if (t < b + CAS[i][0] + CAS[i][1]) break; b += CAS[i][0] + CAS[i][1]; } const u = Math.max(0, Math.min(1, (t - b - CAS[i][0]) / (CAS[i][1] || 1))), X = TRASA[i], Y = TRASA[Math.min(TRASA.length - 1, i + 1)], ide = u > 0 && u < 1, dl = [(X[0] + (Y[0] - X[0]) * u) * sm, X[1] + (Y[1] - X[1]) * u], [x, z] = s.W(...dl), q = s.q;
      const ciel = ide ? Math.atan2(-(q.x === undefined ? 0 : 1) * (s.W(Y[0] * sm, Y[1])[0] - s.W(X[0] * sm, X[1])[0]) * (e < P ? 1 : -1), -(s.W(Y[0] * sm, Y[1])[1] - s.W(X[0] * sm, X[1])[1]) * (e < P ? 1 : -1)) : Math.atan2(-(s.W(X[2] * sm, X[3])[0] - x), -(s.W(X[2] * sm, X[3])[1] - z)); let r = ciel - q.a; r = Math.atan2(Math.sin(r), Math.cos(r)); q.a += q.nova ? r : r * Math.min(1, dt * 5); q.nova = 0;
      const y = land.y(x, z, A.y); q.x = x; q.z = z; q.y = y + 0.02; const typ = ide || !CAS[i][0] ? 0 : 9; if (q.typ !== typ) { q.typ = typ; q.iv = null; } q.w = ide ? 0.7 : 0; q.f = ide ? T % 10000 * 4.6 : T % 10000 * 7.5; V.push(q); if (n < 8 && typ) { vDlani(this.M.makeRotationY(q.a).setPosition(x, q.y, z), q.f, q.m); this.skr.setMatrixAt(n++, this.M); } }
    this.skr.count = n; this.skr.visible = n > 0; if (n) this.skr.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------ odhŕňanie snehu pred stanicou
  stanice(c, zima) {
    const { ces, net, land, domoch, hod } = this.h, H = hod(), je = zima && ((H > 4.8 && H < 8.6) || (ces.prsi && H > 5 && H < 20)), S = [];
    if (je) for (const i of ces.st.keys()) { const st = net.stations[i]; if (!st || st.halt || Math.hypot(st.x - c.x, st.z - c.z) > 420) continue; const M0 = ces.predStanicou(i), M1 = M0.filter((m) => Math.hypot(m[0] - m[2], m[1] - m[3]) > 2.4), M = M1.length > 5 ? M1 : M0; if (M.length < 3) continue; const B0 = [...(ces.lavStanica && ces.lavStanica.get(i) || []).map((b) => [b.x, b.z, 1.6]), [M[0][0], M[0][1], 3.4]], volne = (m) => !B0.some((b) => Math.hypot(b[0] - m[0], b[1] - m[1]) < b[2]); /* lavičky a vianočný stromček */ const id = cislo(ces.klStanice(i), this.den(), 321), Q = M.map((m, j) => j).filter((j) => j < M.length - 1 && volne(M[j]) && volne(M[j + 1])); if (!Q.length) continue; const k = Q[nah(id, 1) * Q.length | 0], A = M[k], B = M[k + 1]; if (Math.hypot(A[0] - B[0], A[1] - B[1]) > 2.6 || !domoch.sneh(land.y(A[0], A[1], -1e4))) continue; const o = this.S.find((q) => q.id === id); S.push(o && Math.hypot(o.A[0] - A[0], o.A[1] - A[1]) < 0.5 ? o : { id, A, B, q: domoch.clovek(id, { x: A[0], z: A[1], y: 0, a: 0, typ: 8, dieta: false }) }); } this.S = S;
  }
  /** dych: malý obláčik pri ústach ľudí blízko hráča */
  dych(dt, V) {
    if ((this.td = (this.td || 0) - dt) > 0) return; this.td = 0.15; const { ces, cam, domoch, scene } = this.h, E = efekty(scene), T = performance.now() / 1000, p = cam.position; let n = 0;
    for (const L of [ces.L, ces.chodci.L, domoch.v || [], V]) for (const q of L) { if (n > 9) return; if (q.skry || q.x === undefined || q.y === undefined || Math.abs(q.x - p.x) > 13 || Math.abs(q.z - p.z) > 13 || Math.abs(q.y - p.y) > 5) continue; n++; const f = mod(T + (q.h || 0) % 37 * 0.31, 3.4); if (f > 0.75) continue; const s = Math.sin(q.a), k = Math.cos(q.a), v = q.typ === 5 ? 1.2 : 1.6 * (q.dieta ? 0.72 : q.m || 1); E.daj('dych', [q.x - s * 0.16, q.y + v, q.z - k * 0.16], [-s * 0.45, 0.06, -k * 0.45], 1, 0.05, 0.01); }
  }
  krok(dt, c) {
    const z = chlad(), zima = z > 0.8, { domoch, plan, ces, land } = this.h; if ((this.tH -= dt) <= 0) { this.tH = 1.3; this.kominy(c, z); this.auta(c, zima && ces.on !== false); this.stanice(c, zima && ces.on !== false); } this.oblaky(dt);
    if (!zima || ces.on === false) { if (this.skr.count) { this.skr.count = 0; this.skr.visible = false; } return; } const V = [], T = plan.cas(); this.skrabe(dt, c, V);
    for (const s of this.S) { const { q, A, B } = s, e = mod(T + s.id % 89, 60), k = e < 27 ? 0 : e < 30 ? (e - 27) / 3 : e < 57 ? 1 : 1 - (e - 57) / 3, ide = k > 0 && k < 1, x = A[0] + (B[0] - A[0]) * k, z = A[1] + (B[1] - A[1]) * k; q.x = x; q.z = z; q.y = ces.zem(x, z, land.y(x, z, 0)) + 0.02; q.a = Math.atan2(-(x - A[2] - (B[2] - A[2]) * k), -(z - A[3] - (B[3] - A[3]) * k)) + 0.5; q.w = 0; q.f = ide ? 0 : T % 10000 * 2.6; if (Math.hypot(x - c.x, z - c.z) < 300) V.push(q); }
    this.dych(dt, V); if (V.length) domoch.navyse = (domoch.navyse || []).concat(V);
  }
}
/** okolo auta [vpravo, dozadu, kam sa pozerá]: čelné sklo z jednej strany, zadné sklo, čelné sklo z druhej strany */
const TRASA = [[-1.2, -0.75, 0, -0.95], [-1.2, 0.45, 0, 0.45], [-1.25, 2.55, 0, 2.55], [0.1, 2.6, 0, 1.5], [1.25, 2.55, 0, 2.55], [1.2, 0.45, 0, 0.45], [1.2, -0.75, 0, -0.95]];
/** [ako dlho škrabe, ako dlho ide ďalej] v sekundách */
const CAS = [[15, 1.6], [7, 2.8], [0, 1.8], [9, 1.6], [0, 2.8], [7, 1.6], [12, 0]];
// pre prehľad modelov v administrácii (katalog.js)
export { skrabka, vDlani };
