// Vodné plochy: jazero má jednu vodorovnú hladinu od brehu po breh, rieka klesá len po prúde a naprieč je rovná.
// Hladina je samostatná plocha, terén pod ňou je znížený na dno. Vzhľad má štyri stupne podľa nastavenia kvality (VK 0–3).
import * as THREE from 'three';
import { BEZ_TONOV, cielObrazu } from './tonovanie.js';
import { MEADOW } from './nature.js';
import { POC, KRUHY } from './rocne.js';
import { pathOf } from './tiles.js';
import { PRUD_GLSL, balvany, lavice, platPrudu, plytcina, prud, vlnky } from './prud.js';

const OK = 60, KROK = 10; // okraj rastra v metroch okolo štvorca, sieť hladiny
/** jazerá, rybníky a rieky s plochou; bazény a potoky (čiary) sa ďalej maľujú do povrchu */
export const jeVoda = (f) => f.t === 3 && f.b !== 'tunnel' && f.c !== 'swimming_pool';
const vnutri = (R, x, z) => { let c = false; for (const g of R) for (let i = 0, j = g.length - 2; i < g.length; j = i, i += 2) if ((g[i + 1] > z) !== (g[j + 1] > z) && x < (g[j] - g[i]) * (z - g[i + 1]) / (g[j + 1] - g[i + 1]) + g[i]) c = !c; return c; };

/** hladina jazera z výškovej mapy: najčastejšia výška vo vnútri; dem(x, z, krok, n) vráti mriežku n × n */
export function hladina(f, dem) {
  const S = Math.max(f.x1 - f.x0, f.z1 - f.z0), n = Math.max(6, Math.min(48, Math.ceil(S / 2))), st = S / (n - 1), g = dem(f.x0, f.z0, st, n), v = [], H = new Map();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (vnutri(f.r, f.x0 + i * st, f.z0 + j * st)) v.push(g[j * n + i]); if (!v.length) { const r = f.r[0]; for (let i = 0; i < r.length; i += 2) v.push(dem(r[i], r[i + 1], 1, 1)[0]); return Math.min(...v); }
  let b = 0, bn = 0; for (const h of v) { const k = Math.round(h * 10), c = (H.get(k) || 0) + 1; H.set(k, c); if (c > bn) { bn = c; b = k; } } v.sort((p, q) => p - q); if (bn < v.length * 0.2) return v[Math.floor(v.length * 0.35)]; const L = v.filter((h) => Math.abs(h - b / 10) < 0.08); return L.reduce((p, h) => p + h, 0) / L.length;
}

let plat = null;
/** vzdialenosť od brehu v metroch (vo vode kladná) v rastri 1 m */
function* vzdialenosti(F, ox, oz, N) {
  if (!plat) { plat = document.createElement('canvas'); } if (plat.width !== N) plat.width = plat.height = N; const g = plat.getContext('2d', { willReadFrequently: true }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.setTransform(1, 0, 0, 1, OK - ox, OK - oz); g.fillStyle = '#fff'; for (const f of F) g.fill(pathOf(f), 'evenodd');
  const p = g.getImageData(0, 0, N, N).data, D = new Float32Array(N * N), A = new Float32Array(N * N), B = new Float32Array(N * N); let je = false; for (let i = 0; i < D.length; i++) { const v = p[i * 4] > 127; if (v) je = true; A[i] = v ? 999 : 0; B[i] = v ? 0 : 999; } if (!je) return null;
  for (const Q of [A, B]) { yield; for (let j = 0; j < N; j++) { if (j % 48 === 47) yield; for (let i = 0; i < N; i++) { const k = j * N + i; let m = Q[k]; if (!m) continue; if (i) m = Math.min(m, Q[k - 1] + 1); if (j) { m = Math.min(m, Q[k - N] + 1); if (i) m = Math.min(m, Q[k - N - 1] + 1.414); if (i < N - 1) m = Math.min(m, Q[k - N + 1] + 1.414); } Q[k] = m; } }
    for (let j = N - 1; j >= 0; j--) { if (j % 48 === 47) yield; for (let i = N - 1; i >= 0; i--) { const k = j * N + i; let m = Q[k]; if (!m) continue; if (i < N - 1) m = Math.min(m, Q[k + 1] + 1); if (j < N - 1) { m = Math.min(m, Q[k + N] + 1); if (i < N - 1) m = Math.min(m, Q[k + N + 1] + 1.414); if (i) m = Math.min(m, Q[k + N - 1] + 1.414); } Q[k] = m; } } }
  for (let i = 0; i < D.length; i++) D[i] = A[i] ? A[i] - 0.5 : 0.5 - B[i]; return D;
}

/** vody v štvorci krajiny; lev(f) = hladina jazera, blizko = pri trati (rieka dostane balvany). null = nie je tu žiadna */
export function* vody(tiles, ox, oz, C, dem, lev, blizko) {
  const N = C + 2 * OK, J = new Map(), R = []; for (const t of tiles) for (const f of t.water || []) { if (!jeVoda(f) || f.x1 < ox - OK || f.x0 > ox + C + OK || f.z1 < oz - OK || f.z0 > oz + C + OK) continue; if (f.c === 'river' || f.c === 'canal' || f.c === 'ocean') R.push(f); else { const h = lev(f), k = Math.round(h * 20); if (!J.has(k)) J.set(k, { h, F: [] }); J.get(k).F.push(f); } }
  const S = []; for (const q of J.values()) { const D = yield* vzdialenosti(q.F, ox, oz, N); if (D) S.push({ D, max: 3.4, y: () => q.h }); }
  if (R.length) { yield; const D = yield* vzdialenosti(R, ox, oz, N); if (D) { yield; S.push({ D, max: 1.7, rieka: 1, y: yield* rieka(D, N, ox, oz, C, dem) }); yield; } }
  if (!S.length) return null; const d = (s, x, z) => { const u = Math.max(0, Math.min(N - 1.001, x - ox + OK - 0.5)), v = Math.max(0, Math.min(N - 1.001, z - oz + OK - 0.5)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * N + i, D = s.D; return (D[k] * (1 - a) + D[k + 1] * a) * (1 - b) + (D[k + N] * (1 - a) + D[k + N + 1] * a) * b; };
  const V = { S, N, d, naj(x, z) { let b = null, m = -1e9; for (const s of S) { const q = d(s, x, z); if (q > m) { m = q; b = s; } } return [b, m]; } };
  const r = S.find((s) => s.rieka); if (r) { const dr = (x, z) => d(r, x, z), pr = prud(tiles, ox, oz, C, r, dr), LV = blizko ? lavice(ox, oz, C, 40, pr, dr) : [], B = blizko ? balvany(ox, oz, C, 12, pr, dr, LV) : []; V.prud = { t: platPrudu(ox, oz, pr, dr, B), r, d: dr, LV, lv: LV.filter(([x, z]) => x >= ox && x < ox + C && z >= oz && z < oz + C), B: B.filter(([x, z]) => x >= ox && x < ox + C && z >= oz && z < oz + C) }; }
  return V;
}
/** hladina rieky: v každom uzle 10 m nízka hodnota z výšok vody v okolí 30 m, preto naprieč nestúpa k brehu */
function* rieka(D, N, ox, oz, C, dem) {
  const n = Math.round((C + 2 * 50) / 5) + 1, g = dem(ox - 50, oz - 50, 5, n), P = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = i * 5 - 50 + OK, b = j * 5 - 50 + OK; if (D[Math.min(N - 1, b) * N + Math.min(N - 1, a)] > 1.5) P.push([i * 5 - 50, j * 5 - 50, g[j * n + i]]); }
  const M = C / KROK + 5, Y = new Float32Array(M * M).fill(NaN); if (!P.length) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = i * 5 - 50 + OK, b = j * 5 - 50 + OK; if (D[Math.min(N - 1, b) * N + Math.min(N - 1, a)] > -3) P.push([i * 5 - 50, j * 5 - 50, g[j * n + i]]); } if (!P.length) P.push([C / 2, C / 2, g[(n * n) >> 1]]);
  let t0 = performance.now(); for (let j = 0; j < M; j++) { if (performance.now() - t0 > 1.2) { yield; t0 = performance.now(); } for (let i = 0; i < M; i++) { const x = (i - 2) * KROK, z = (j - 2) * KROK, L = []; let bd = 1e9, by = 0; for (const p of P) { const e = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (e < 900) L.push(p[2]); if (e < bd) { bd = e; by = p[2]; } } if (L.length > 3) { L.sort((a, b) => a - b); Y[j * M + i] = L[Math.floor(L.length * 0.3)]; } else Y[j * M + i] = by; } }
  for (let q = 0; q < 2; q++) { const B = Y.slice(); for (let j = 1; j < M - 1; j++) for (let i = 1; i < M - 1; i++) { const k = j * M + i; Y[k] = (B[k] * 2 + B[k - 1] + B[k + 1] + B[k - M] + B[k + M]) / 6; } }
  return (x, z) => { const u = Math.max(0, Math.min(M - 1.001, (x - ox) / KROK + 2)), v = Math.max(0, Math.min(M - 1.001, (z - oz) / KROK + 2)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * M + i; return (Y[k] * (1 - a) + Y[k + 1] * a) * (1 - b) + (Y[k + M] * (1 - a) + Y[k + M + 1] * a) * b; };
}
/** zníži terén g (mriežka m × m od x0, z0 s krokom st) na dno a pri brehu ho zarovná s hladinou; vráti výšky hladiny v uzloch */
export function* dno(V, g, m, x0, z0, st) {
  let t0 = performance.now();
  const H = new Float32Array(m * m).fill(-1e9), br = st * 1.45; for (let j = 0; j < m; j++) { if (performance.now() - t0 > 1.2) { yield; t0 = performance.now(); } for (let i = 0; i < m; i++) {
    const k = j * m + i, x = x0 + i * st, z = z0 + j * st, [s, d] = V.naj(x, z); if (d < -OK + 2) continue; const y = s.y(x, z); if (d > -br) H[k] = y;
    if (d >= 0) g[k] = y - 0.15 - Math.min(s.max, d * 0.17); else if (d > -br) g[k] = Math.min(g[k], Math.max(y - 0.04, g[k] - 1.6)); else if (d > -br * 2.2) g[k] = Math.min(g[k], Math.max(y + (-d - br) * 0.7, g[k] - 1.6)); // breh nadväzuje plynulo, strmý svah ostane
  } } return H;
}

// ------------------------------------------------------------ vzhľad
const VERT = `varying vec3 vW; varying vec2 vU; varying float vE; attribute float ae;
#ifdef ODRAZ
uniform mat4 uRM; varying vec4 vR;
#endif
#include <fog_pars_vertex>
#ifdef POLE
attribute float vr; varying float vL;
#endif
void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; vU=(position.xz+4.0)/208.0; vE=ae; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition;
#ifdef POLE
vU=uv; vL=vr;
#endif
#ifdef ODRAZ
vR=uRM*w;
#endif
#include <fog_vertex>
}`;
const frag = () => `#ifdef RIEKA
${PRUD_GLSL}
#endif
uniform vec3 uSun,uSunC,uZen,uHor; uniform float uT,uNight,uSvet,uMok,uPrsi; uniform vec2 uSn; varying vec3 vW;
#ifdef POLE
uniform highp sampler2DArray uD,uMask,uP; varying float vL;
#define tD(q) texture(uD,vec3(q,vL))
#define tP(q) texture(uP,vec3(q,vL))
#define tK(q) texture(uMask,vec3(q,vL)).r
#else
uniform sampler2D uD,uMask;
#define tD(q) texture2D(uD,q)
#define tP(q) texture2D(uP,q)
#define tK(q) texture2D(uMask,vec2((q).x,1.0-(q).y)).g
#endif
 varying vec2 vU; varying float vE;
#ifdef ODRAZ
uniform sampler2D uRef; uniform float uRY,uRK; varying vec4 vR;
${BEZ_TONOV}
#endif
#include <common>
#include <fog_pars_fragment>
${MEADOW}
#if VK >= 2
${KRUHY}
#endif
float vlny(vec2 p,float t,float jemne){ float h=mtN(p*0.21+vec2(t*0.22,t*0.13))*0.85+mtN(p*0.55+vec2(-t*0.31,t*0.27))*0.36;
#if VK >= 1
 h+=mtN(p*1.35+vec2(t*0.62,-t*0.48))*0.15*jemne;
#endif
#if VK >= 2
 h+=mtN(vec2(p.x*0.8+p.y*0.6,p.y*0.8-p.x*0.6)*3.1+vec2(-t*1.05,t*0.9))*0.062*jemne+mtN(p*6.7+vec2(t*1.6,t*1.25))*0.026*jemne;
#endif
 return h; }
// vlny hnané vetrom: štyri smery, hrebeň je ostrejší ako dolina; xy = sklon, z = výška hrebeňa
vec3 vietor(vec2 p,float ds){ vec3 o=vec3(0.0); vec2 q=p+vec2(mtN(p*0.045),mtN(p*0.045+19.0))*5.0; float po=0.55+0.9*mtN(p*0.021+uT*0.03);
 for(int i=0;i<4;i++){ vec4 v=i==0?vec4(0.86,0.51,0.62,0.105):i==1?vec4(0.99,0.14,1.13,0.085):i==2?vec4(0.61,0.79,1.97,0.070):vec4(0.94,-0.34,3.30,0.050);
  float k=v.z, vid=1.0-smoothstep(130.0,420.0,ds*k*0.55); if(vid<=0.0) continue; float f=dot(q,v.xy)*k-uT*sqrt(9.8*k)*0.62, s=sin(f)*0.5+0.5, h=s*s; o.xy-=v.xy*(2.0*s*cos(f)*0.5)*v.w*2.6*vid*po; o.z+=h*v.w*vid*po; }
 return o; }
void main(){
 float mk=tK(vU*1.04-0.02), okr=smoothstep(0.22,0.42,mk); if(okr<0.02||vE<0.0) discard;
 float breh=tD(vU).r*24.0; okr*=smoothstep(-0.2,1.4,breh); /* mäkký okraj bez zúbkov */ float hl=breh*0.17+0.1, ds=length(vW-cameraPosition); vec3 vd=(vW-cameraPosition)/ds; float t=uT, jem=1.0-smoothstep(30.0,260.0,ds), sila=mix(1.0,0.28,smoothstep(60.0,900.0,ds))*(1.0+uMok*0.5)*smoothstep(-0.5,5.0,breh+1.5);
#if VK >= 2
 float e=0.14+ds*0.0022;
#else
 float e=0.4+ds*0.004;
#endif
 vec2 p=vW.xz; float h0=vlny(p,t,jem); vec3 N=normalize(vec3((h0-vlny(p+vec2(e,0.0),t,jem))/e*0.16*sila,1.0,(h0-vlny(p+vec2(0.0,e),t,jem))/e*0.16*sila));
#if VK >= 1
 vec3 vi=vietor(p,ds); float vs=smoothstep(0.0,9.0,breh)*(1.0+uMok*0.6); N=normalize(N+vec3(vi.x,0.0,vi.y)*vs); h0+=vi.z*1.1*vs;
#endif
#ifdef RIEKA
 vec4 pd=tP(vU); float rv=pd.b*3.0, jr=smoothstep(0.05,0.3,rv), pn=0.0; vec2 sr=(pd.rg*2.0-1.0)*rv; if(jr>0.0){ // vlnky unáša prúd, v perejach sú vyššie a spenené
  float fo=mtN(p*0.06)*2.0, dal=1.0-smoothstep(120.0,700.0,ds)*0.6; vec3 a=prud(p,sr*0.8,t,15.0,5.0,fo); vec2 gr=(a.rg-0.498)*0.75; float hv=a.b*0.6;
#if VK >= 1
  vec3 b=prud(p,sr,t,5.3,2.6,fo*1.7); gr+=(b.rg-0.498)*0.62*jem; hv+=b.b*0.4;
#endif
#if VK >= 2
  gr+=(prud(p,sr*1.1,t,1.9,1.3,fo*2.3).rg-0.498)*0.4*(1.0-smoothstep(15.0,90.0,ds));
#endif
  gr*=(0.32+0.24*rv+0.85*pd.a)*dal*smoothstep(-0.6,2.0,breh+0.6)*(1.0+uMok*0.3); N=normalize(mix(N,vec3(-gr.x,1.0,-gr.y),jr)); h0=mix(h0,0.45+hv*0.7,jr); hl*=mix(1.0,(0.35+1.1*mtN(p*0.075))*(1.0-0.5*pd.a),jr); // plytčiny a jamy
  pn=smoothstep(0.50,0.86,hv+pd.a*0.42)*smoothstep(0.10,0.55,pd.a)*jr; }
#endif
#if VK >= 2
 if(uPrsi>0.01&&ds<60.0){ vec2 kv=kruhy(p,t,uPrsi)+kruhy(p*1.7+31.0,t*1.15,uPrsi)*0.7; N=normalize(N+vec3(kv.x,0.0,kv.y)*0.95*smoothstep(60.0,18.0,ds)); } // kruhy od kvapiek dažďa
#endif
 vec3 R=reflect(vd,N); R.y=abs(R.y); float f=0.022+0.978*pow(1.0-max(dot(-vd,N),0.0),5.0), den=uSvet; // vlastná farba vody, dna a peny svieti len toľko, koľko svetla dopadá na zem
 vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.55));
#if VK >= 1
 sk=mix(sk,vec3(0.035,0.055,0.032)*den,(1.0-smoothstep(0.02,0.16,R.y+0.05*(mtN(vW.xz*0.02+R.xz*4.0)-0.5)))*0.62); // breh a stromy na obzore
#endif
#ifdef ODRAZ
 { vec2 q=vR.xy/vR.w+N.xz*vec2(0.55,0.9)*mix(0.35,0.10,smoothstep(20.0,400.0,ds)); float rk=uRK*(1.0-smoothstep(0.35,1.3,abs(vW.y-uRY)))*step(0.0,vR.w); if(rk>0.0) sk=mix(sk,min(bezTonov(texture2D(uRef,clamp(q,0.002,0.998)).rgb),vec3(4.0)),rk); }
#endif
 vec3 plyt=vec3(0.115,0.125,0.066), hlb=vec3(0.010,0.042,0.046);
#ifdef RIEKA
 plyt=mix(plyt,vec3(0.135,0.128,0.075),jr); hlb=mix(hlb,vec3(0.014,0.052,0.040),jr); f*=1.0-0.22*jr;
#endif
 vec3 telo=mix(plyt,hlb,1.0-exp(-hl*0.95))*den*(0.55+0.9*dot(uHor,vec3(0.33)));
 vec3 c=mix(telo,sk,clamp(f,0.0,0.92)); float al=okr;
 float zr=max(dot(R,uSun),0.0);
#if VK >= 2
 telo+=vec3(0.012,0.040,0.032)*pow(max(h0-0.72,0.0),1.5)*den; c=mix(telo,sk,clamp(f,0.0,0.92));
 c+=uSunC*(pow(zr,420.0)*9.0+pow(zr,60.0)*0.16*(0.6+0.8*mtN(p*2.3+t)))*(1.0-0.94*uNight);
 float pr=1.0-exp(-hl*2.1); al=okr*clamp(mix(0.30,1.0,pr)+f*0.7,0.0,1.0); // pri brehu vidno dno
 float pe=smoothstep(1.5,0.2,breh+0.45*sin(t*0.7+mtN(p*0.12)*9.0)+mtN(p*0.9)*0.7)*smoothstep(0.42,0.72,mtN(p*3.3+t*0.25))*jem; c=mix(c,vec3(0.62,0.66,0.66)*(den+0.03),pe*0.5); al=max(al,pe*0.55*okr);
#else
 c+=uSunC*pow(zr,220.0)*5.0*(1.0-0.94*uNight);
#endif
#ifdef RIEKA
 c=mix(c,vec3(0.66,0.71,0.71)*(den+0.03),pn*0.72); al=max(al,pn*0.8*okr);
#endif
 gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`;
/** spoločné hodnoty odrazu; VODA.vk je stupeň 0–3 */
export const VODA = { vk: 3, u: { uRef: { value: null }, uRM: { value: new THREE.Matrix4() }, uRY: { value: 0 }, uRK: { value: 0 } } };
const definy = (r, pole) => ({ ...(r ? { RIEKA: 1 } : {}), ...(pole ? { POLE: 1 } : {}), VK: VODA.vk, ...(VODA.vk >= 3 ? { ODRAZ: 1 } : {}) });

/** hladina v štvorci: sieť 10 m, presný breh určí maska povrchu */
export function siet(V, ox, oz, C, svet, mask) {
  const p = [], ae = [], ix = [], n = C / KROK + 1, Q = new Uint8Array(208 * 208); let y0 = 0, pocet = 0;
  for (const s of V.S) { const b = p.length / 3, o = new Int32Array(n * n).fill(-1), iny = V.S.length > 1, uz = (i, j) => { const k = j * n + i; if (o[k] >= 0) return o[k]; const x = ox + i * KROK, z = oz + j * KROK, d = V.d(s, x, z), y = s.y(x, z); let m = 99; if (iny) for (const q of V.S) if (q !== s) m = Math.min(m, d - V.d(q, x, z)); p.push(i * KROK, y, j * KROK); ae.push(m); y0 += y; pocet++; return (o[k] = p.length / 3 - 1); };
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { let m = -99; for (let v = 0; v <= 2; v++) for (let u = 0; u <= 2; u++) m = Math.max(m, V.d(s, ox + (i + u / 2) * KROK, oz + (j + v / 2) * KROK)); if (m < -5) continue; const a = uz(i, j), c = uz(i + 1, j), d = uz(i, j + 1), e = uz(i + 1, j + 1); ix.push(a, d, c, c, d, e); } void b; }
  if (!ix.length) return null; for (let j = 0; j < 208; j++) for (let i = 0; i < 208; i++) { let m = -99; for (const s of V.S) m = Math.max(m, s.D[(j + OK - 4) * V.N + i + OK - 4]); if (V.prud && V.prud.LV.length && m > 0) m = plytcina(V.prud.LV, ox + i - 3.5, oz + j - 3.5, m); Q[j * 208 + i] = Math.max(0, Math.min(255, m / 24 * 255)); }
  const t = new THREE.DataTexture(Q, 208, 208, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('ae', new THREE.Float32BufferAttribute(ae, 1)); g.setIndex(ix);
  const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag(), defines: definy(V.prud), transparent: true, depthWrite: true, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uD: { value: t }, uMask: { value: mask } } }); Object.assign(m.uniforms, VODA.u); for (const k of ['uSun', 'uSunC', 'uZen', 'uHor', 'uT', 'uNight', 'uSvet', 'uMok', 'uSn', 'uRok', 'uKraj']) m.uniforms[k] = svet[k]; m.uniforms.uPrsi = POC.uPrsi;
  if (V.prud) { m.uniforms.uP = { value: V.prud.t }; m.uniforms.uV = { value: vlnky() }; }
  const o = new THREE.Mesh(g, m); o.renderOrder = -1; o.userData.rieka = !!V.prud; o.userData.hy = y0 / pocet; o.userData.pd = Q; o.userData.pp = V.prud ? V.prud.t.image.data : null; o.userData.uprac = () => { g.dispose(); t.dispose(); m.dispose(); if (V.prud) V.prud.t.dispose(); }; return o;
}
/** materiál pre viac hladín naraz: hĺbka D, brehy M a prúd P sú vo vrstvách textúr */
export function vodaPole(rieka, svet, D, M, P) {
  const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag(), defines: definy(rieka, true), transparent: true, depthWrite: true, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uD: { value: D }, uMask: { value: M } } }); Object.assign(m.uniforms, VODA.u); for (const k of ['uSun', 'uSunC', 'uZen', 'uHor', 'uT', 'uNight', 'uSvet', 'uMok', 'uSn', 'uRok', 'uKraj']) m.uniforms[k] = svet[k]; m.uniforms.uPrsi = POC.uPrsi;
  if (rieka) { m.uniforms.uP = { value: P }; m.uniforms.uV = { value: vlnky() }; } return m;
}
/** voda bez odrazu krajiny (pomalší počítač) */
export const odrazVyp = () => { VODA.u.uRK.value = 0; };
/** zmena kvality na už postavených hladinách */
export function kvalitaVody(vk, siete) { if (VODA.vk === vk) return; VODA.vk = vk; if (vk < 3) VODA.u.uRK.value = 0; for (const o of siete) { o.material.defines = definy(o.userData.rieka, o.userData.pole); o.material.needsUpdate = true; } }

/** skutočný odraz krajiny na najbližšej hladine; kreslí sa len pri plných detailoch a keď je voda na dohľad */
export class Odraz {
  constructor() { this.cam = new THREE.PerspectiveCamera(); this.fr = new THREE.Frustum(); this.M = new THREE.Matrix4(); this.b = new THREE.Vector3(); this.s = new THREE.Vector2(); this.rovina = new THREE.Plane(); this.q = new THREE.Vector4(); this.k = new THREE.Vector4(); }
  /** siete = hladiny, skry = objekty, ktoré sa v odraze nekreslia, pred a po = príprava krajiny */
  kresli(renderer, scene, cam, siete, skry, pred, po) {
    const U = VODA.u; if (VODA.vk < 3) return; cam.updateMatrixWorld(); this.fr.setFromProjectionMatrix(this.M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let naj = null, bd = 1100;
    for (const o of siete) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if (!o.parent || !o.parent.visible || !this.fr.intersectsObject(o)) continue; const c = this.b.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld), d = Math.max(0, Math.hypot(c.x - cam.position.x, c.z - cam.position.z) - o.geometry.boundingSphere.radius); if (d < bd) { bd = d; naj = o; } }
    const y = naj ? naj.userData.hy : 0; if (!naj || cam.position.y < y + 0.3) { U.uRK.value = 0; return; }
    renderer.getDrawingBufferSize(this.s); const w = Math.max(256, Math.min(800, this.s.x >> 1)), h = Math.max(144, Math.round(w * this.s.y / this.s.x)); if (!this.rt) { this.rt = cielObrazu(w, h); U.uRef.value = this.rt.texture; } else if (this.rt.width !== w || this.rt.height !== h) this.rt.setSize(w, h);
    // stačí asi 15-krát za sekundu: medzitým sa použije posledný, na vodu sa premieta z miesta, kde vznikol
    { const p = this.pos || (this.pos = { t: -1e9, q: new THREE.Quaternion(), p: new THREE.Vector3() }); const t = performance.now(), uz = renderer.snimka === renderer.vedlajsi, kazdych = Math.min(220, 62 + Math.max(0, bd - 60) * 0.35) /* pri vode 16-krát za sekundu, od pol kilometra asi 5-krát */; if ((uz || t - p.t < kazdych) && t - p.t < 250 && p.o === naj && this.rt.width === p.w && p.q.angleTo(cam.quaternion) < 0.045 && p.p.distanceToSquared(cam.position) < (bd > 300 ? 100 : 36) && p.fov === cam.fov) { U.uRK.value = 1 - THREE.MathUtils.smoothstep(bd, 750, 1100); return; } p.t = t; renderer.vedlajsi = renderer.snimka; p.o = naj; p.w = this.rt.width; p.fov = cam.fov; p.q.copy(cam.quaternion); p.p.copy(cam.position); }
    // kamera zrkadlovo pod hladinou
    this.cam.layers.mask = cam.layers.mask; const v = this.cam, P = cam.position, sm = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), hore = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); v.position.set(P.x, 2 * y - P.y, P.z); v.up.set(-hore.x, hore.y, -hore.z); v.lookAt(P.x + sm.x, 2 * y - P.y - sm.y, P.z + sm.z); v.updateMatrixWorld(); v.projectionMatrix.copy(cam.projectionMatrix); v.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    U.uRM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    // orezanie všetkého pod hladinou (šikmá predná rovina)
    this.rovina.set(new THREE.Vector3(0, 1, 0), -y + 0.05).applyMatrix4(v.matrixWorldInverse); const k = this.k.set(this.rovina.normal.x, this.rovina.normal.y, this.rovina.normal.z, this.rovina.constant), e = v.projectionMatrix.elements, q = this.q; q.x = (Math.sign(k.x) + e[8]) / e[0]; q.y = (Math.sign(k.y) + e[9]) / e[5]; q.z = -1; q.w = (1 + e[10]) / e[14]; k.multiplyScalar(2 / k.dot(q)); e[2] = k.x; e[6] = k.y; e[10] = k.z + 1; e[14] = k.w;
    const vid = []; for (const o of [...skry(), ...siete]) if (o && o.visible) { vid.push(o); o.visible = false; } pred(); const ti = renderer.shadowMap.autoUpdate, ac = renderer.autoClear; renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
    renderer.setRenderTarget(this.rt); renderer.clear(); { const mw = scene.matrixWorldAutoUpdate; scene.matrixWorldAutoUpdate = false; /* polohy sa prerátajú raz, pri hlavnom obraze */ renderer.dosah = 1300; renderer.dosahV = Math.max(20, bd); renderer.render(scene, v); renderer.dosah = 0; scene.matrixWorldAutoUpdate = mw; } renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = ti; renderer.autoClear = ac; for (const o of vid) o.visible = true; po(); U.uRY.value = y; U.uRK.value = 1 - THREE.MathUtils.smoothstep(bd, 750, 1100);
  }
}
