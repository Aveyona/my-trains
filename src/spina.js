// Špina a hrdza na vozidlách podľa opotrebenia: hnedý brzdový prach zospodu, zatečené pruhy pod strechou, sadze na streche, odlúpený lak a hrdza so stekancami.
// Kreslí ich grafická karta na kópii materiálu, takže farby hráča, kresby ani nápisy sa nemenia. Po umytí a novom nátere sa vráti pôvodný materiál.
// Na dotykových zariadeniach ostáva jednoduché zosivenie bez textúry.
import * as THREE from 'three';
import { zlozRohy } from './narazniky.js';
import { HM } from './modely/vagony/materialy.js';

const HNEDA = [0.66, 0.6, 0.52], NAJ = 6, NAJH = 4;
const JEDNO = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
/** stupne z opotrebenia (stotiny percenta, poradie v src/stav.js): špina 0–6 z čistoty a náteru, hrdza 0–4 z náteru od desatiny opotrebenia */
export const stupne = (o) => [Math.round(Math.min(1, (o[5] || 0) / 1e4 * 0.8 + (o[4] || 0) / 1e4 * 0.35) * NAJ), Math.round(Math.max(0, Math.min(1, ((o[4] || 0) / 1e4 - 0.1) / 0.8)) * NAJH)];

let SUM = null;
/** opakujúci sa šum: r = zvislé stekance, g = veľké škvrny, b = hrdzavé miesta, a = zrno */
function sum() {
  if (SUM) return SUM; const N = 256, D = new Uint8Array(N * N * 4), mriez = (sem, w, h) => { const T = new Float32Array(w * h); let s = sem; for (let i = 0; i < T.length; i++) { s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; T[i] = ((s ^ s >>> 13) >>> 0) / 4294967296; } return (u, v) => { u *= w; v *= h; const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b), i0 = i % w, i1 = (i + 1) % w, j0 = j % h * w, j1 = (j + 1) % h * w; return (T[i0 + j0] * (1 - p) + T[i1 + j0] * p) * (1 - q) + (T[i0 + j1] * (1 - p) + T[i1 + j1] * p) * q; }; };
  const vrs = (sem, L) => { const G = L.map(([w, h, k], i) => [mriez(sem + i * 97, w, h), k]), S = L.reduce((a, q) => a + q[2], 0); return (u, v) => G.reduce((a, [f, k]) => a + f(u, v) * k, 0) / S; };
  const F = [vrs(11, [[64, 3, 1], [128, 5, 0.7], [28, 2, 0.8]]), vrs(23, [[5, 5, 1], [11, 11, 0.6], [26, 26, 0.35], [60, 60, 0.2]]), vrs(37, [[9, 9, 0.8], [22, 22, 0.8], [52, 52, 0.55], [110, 110, 0.3]]), vrs(53, [[128, 128, 1], [64, 64, 0.5]])];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let k = 0; k < 4; k++) D[(y * N + x) * 4 + k] = Math.max(0, Math.min(255, ((F[k](x / N, y / N) - 0.5) * 1.7 + 0.5) * 255)); // roztiahnutý kontrast
  SUM = new THREE.DataTexture(D, N, N, THREE.RGBAFormat); SUM.wrapS = SUM.wrapT = THREE.RepeatWrapping; SUM.magFilter = THREE.LinearFilter; SUM.minFilter = THREE.LinearMipmapLinearFilter; SUM.generateMipmaps = true; SUM.anisotropy = 4; SUM.needsUpdate = true; return SUM;
}
const KOD = `
#include <roughnessmap_fragment>
float spDr=0.0; {
  vec2 q=vec2(vSp.z+vSp.x*0.83,vSp.y); float bok=1.0-smoothstep(0.35,0.75,abs(vSn.y)), vrch=smoothstep(0.35,0.8,vSn.y)*smoothstep(1.7,2.6,vSp.y);
  vec4 A=texture2D(uSpT,q*vec2(0.23,0.11)), C=texture2D(uSpT,q*vec2(0.137,0.171)+vec2(0.37,0.11)), E=texture2D(uSpT,q*0.61);
  float dole=1.0-smoothstep(0.95,2.35,vSp.y+(C.g-0.5)*0.7), pruh=smoothstep(0.52,0.78,A.r)*smoothstep(1.3,3.5,vSp.y)*bok;
  float d=uSpK.x*(0.2+0.16*C.g+0.62*dole*(0.65+0.5*E.a)+0.5*pruh+vrch*(0.35+0.4*C.g)); d=clamp(d,0.0,0.86);
  vec3 prach=mix(vec3(0.125,0.082,0.05),vec3(0.05,0.046,0.043),clamp(vrch+pruh*0.75,0.0,1.0))*(0.8+0.4*E.a); diffuseColor.rgb=mix(diffuseColor.rgb,prach,d);
  float hr=0.0; if(uSpK.y>0.0){
    float kraj=0.1*(1.0-smoothstep(1.1,1.75,vSp.y))+0.05*smoothstep(3.2,3.7,vSp.y), pr=0.88-uSpK.y*0.19, h0=E.b*0.62+C.b*0.38+kraj;
    float hu=texture2D(uSpT,(q+vec2(0.0,0.16))*0.61).b*0.62+texture2D(uSpT,(q+vec2(0.0,0.16))*vec2(0.137,0.171)+vec2(0.37,0.11)).b*0.38+kraj;
    hr=smoothstep(pr,pr+0.035,h0); float okraj=smoothstep(pr-0.035,pr-0.02,h0)*(1.0-hr), stek=smoothstep(pr,pr+0.1,hu)*(1.0-hr)*bok*(0.35+0.65*A.r);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.3,0.26,0.21),okraj*0.35); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.17,0.066,0.022),stek*0.6); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.075,0.026,0.012),vec3(0.27,0.098,0.03),E.a*0.6+C.g*0.4),hr*0.94); }
  spDr=max(d,hr); roughnessFactor=mix(roughnessFactor,0.96,spDr);
}`;
const HOT = new WeakMap(); // čistý materiál → kópie podľa stupňa
function spinavy(c, sp, hr) {
  let M = HOT.get(c); if (!M) HOT.set(c, (M = new Map())); const pln = c.isMeshStandardMaterial && !JEDNO, kl = pln ? sp + '-' + hr : sp; let n = M.get(kl);
  if (!n) { n = c.clone(); const f = c.onBeforeCompile, k = c.customProgramCacheKey, K = { value: new THREE.Vector2(sp / NAJ, hr / NAJH) }; n.onBeforeCompile = f; n.customProgramCacheKey = k; M.set(kl, n);
    if (pln) { n.customProgramCacheKey = () => 'spina-' + (f === THREE.Material.prototype.onBeforeCompile ? '' : k.call(c)); n.onBeforeCompile = (s, r) => { f.call(c, s, r); s.uniforms.uSpT = { value: sum() }; s.uniforms.uSpK = K; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSp; varying vec3 vSn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSp=position; vSn=normal;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSp; varying vec3 vSn; uniform sampler2D uSpT; uniform vec2 uSpK;').replace('#include <roughnessmap_fragment>', KOD).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.0-spDr;'); }; } }
  n.roughness = c.roughness; n.metalness = c.metalness; n.color.copy(c.color); if (!pln) { const q = sp / NAJ * 0.75; n.color.r *= 1 - q * (1 - HNEDA[0]); n.color.g *= 1 - q * (1 - HNEDA[1]); n.color.b *= 1 - q * (1 - HNEDA[2]); if (n.roughness !== undefined) n.roughness = Math.min(1, c.roughness + q * 0.5); } return n;
}
/** vráti čisté materiály; volá sa aj pred prefarbením, aby sa kresby a laky písali do pôvodných */
export function ocisti(B) { const u = B.userData; if (!u.spina) return; u.spina = ''; u.prach = 0; zlozRohy(B); B.traverse((m) => { if (m.userData.cisty) { m.material = m.userData.cisty; m.userData.cisty = null; } }); }
/** B = skupina vozidla, telo = len táto sieť (vozne), sp a hr = stupne */
export function zaspin(B, sp, hr = 0, telo) {
  const u = B.userData, kl = sp || hr ? sp + '-' + hr : ''; if ((u.spina || '') === kl) return; ocisti(B); if (!kl) return; u.spina = kl; u.prach = sp; zlozRohy(B);
  B.traverse((m) => { if (!m.isMesh || m.userData.roh || (telo && m.geometry !== telo) || m.userData.nalepka) return; const c = m.material; /* HM sú ľudia vo vozidle */ if (c === HM || Array.isArray(c) || c.isMeshBasicMaterial || c.isShaderMaterial || c.transparent || !c.vertexColors || !c.color) return; m.userData.cisty = c; m.material = spinavy(c, sp, hr); });
}
/** rušeň alebo jednotka: skrine aj podvozky */
export function zaspinRusen(L, sp, hr = 0) { for (const B of [L.body, ...(L.bogies || []), L.par && L.par.body, ...((L.par && L.par.bogies) || []), ...[(L.par && L.par.stred) || []].flat().map((m) => m.body)]) if (B) zaspin(B, sp, hr); }
/** vozne vlaku V; stav(kód) = opotrebenie vozidla */
export function zaspinVozne(V, stav) { for (const w of V.voz) if (w.G && w.t && w.t.telo) { const s = stupne(stav(w.t.m.id)); zaspin(w.G, ...s, w.t.telo); for (const B of w.B || []) zaspin(B, ...s); } }
