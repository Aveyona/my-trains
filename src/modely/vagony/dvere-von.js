// Vonkajšie dvere osobných vozňov: otvor v stene, krídla v sieti vozňa (hýbe nimi grafická karta) a tie isté krídla pre pohľad zvnútra.
// typ: 'zalam' = staršie skladacie krídlo, 'posuv' = predsuvné dvere moderného vozňa, 'dvoj' = dve predsuvné krídla od seba.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { snimac } from '../../kresby.js';

const OC = 0xb9bdbb, RUB = 0x141516, SK = 0x1e2c32, X0 = 1.395, Y0 = 1.21, Y1 = 3.15;
export const SKLOM = new THREE.MeshLambertMaterial({ color: 0x9fb8bf, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
export const HD = { zalam: 0.41, posuv: 0.41, dvoj: 0.82, nakl: 1.02 };
/** druh dverí so stredom z: D.nakl = stred širokých nakladacích dverí s plošinou, D.bat = stredy dvojkrídlových batožinových dverí, ostatné sú D.typ */
export const typZ = (D, z) => (D.nakl !== undefined && D.nakl === z ? 'nakl' : D.bat && D.bat.includes(z) ? 'dvoj' : D.typ);
/** otvory v stene pre dvere so stredmi z: zvonku od prahu, zvnútra od podlahy F */
export const otvory = (D, y0) => D.z.map((z) => [z - HD[typZ(D, z)], z + HD[typZ(D, z)], y0, 3.17]);
/** krídla jedných dverí: k = druh pohybu (0, 1 = skladacie, 2 = posuvné), h = záves alebo kraj, d = smer, w = šírka, m = posun */
const kridla = (typ, z) => { const e = Math.sign(z) || 1; if (typ === 'zalam') return [{ k: 0, h: z - e * 0.405, d: e, w: 0.4, m: e }, { k: 1, h: z - e * 0.405, d: e, w: 0.4, m: e, o: 0.405 }]; if (typ === 'posuv') return [{ k: 2, h: z - 0.4, d: 1, w: 0.8, m: -e * 0.86 }]; const n = typ === 'nakl'; return [-1, 1].map((q) => ({ k: 2, h: z, d: q, w: n ? 1.01 : 0.81, m: q * (n ? 0.97 : 0.8) })); };
/** nakreslí krídlo: x = stred hrúbky, s = strana, pasy = farby zvonku podľa výšky, sklo = 1 → v okne ostane diera (pohľad zvnútra) */
function kridlo(b, x, s, z0, d, w, pasy, linka, sklo, H, typ) {
  const zc = z0 + d * w / 2, o0 = 2.08, o1 = 2.95, ow = w > 0.9 ? 0.36 : w > 0.6 ? 0.5 : 0.24, von = x + s * 0.0125, vn = x - s * 0.0125, P = (y0, y1, z, l) => { for (const [a, c, f] of pasy) { const p = Math.max(a, y0), q = Math.min(c, y1); if (q > p) b.box(von, (p + q) / 2, z, 0.015, q - p, l, f); } b.box(vn, (y0 + y1) / 2, z, 0.012, y1 - y0, l, 0xc9ccc8); };
  P(Y0, o0, zc, w); P(o1, Y1, zc, w); const k = (w - ow) / 2; for (const q of [-1, 1]) P(o0, o1, zc + q * (ow / 2 + k / 2), k);
  for (const y of [o0, o1]) b.box(x, y, zc, 0.042, 0.022, ow + 0.03, RUB); for (const q of [-1, 1]) b.box(x, (o0 + o1) / 2, zc + q * ow / 2, 0.042, o1 - o0, 0.022, RUB); if (!sklo) b.box(x, (o0 + o1) / 2, zc, 0.012, o1 - o0, ow, SK);
  for (const q of [-1, 1]) b.box(x, (Y0 + Y1) / 2, zc + q * (w / 2 - 0.006), 0.034, Y1 - Y0, 0.012, RUB); if (linka) b.box(x + s * 0.022, 1.92, zc, 0.006, 0.025, w, 0xd8b45a);
  if (H) { const zk = z0 + d * (typ === 'posuv' ? w * 0.86 : typ === 'nakl' ? 0.2 : w - 0.07); b.box(x + s * 0.035, 1.98, zk, 0.03, 0.2, 0.035, OC).box(x - s * 0.035, 1.98, zk, 0.03, 0.2, 0.035, OC); }
}
/** dvere do siete vozňa; D = { typ, z }, zapíše b.dvr = rozsahy bodov pre pohyb a b.dvv = [{ s, z }] */
export function dvereVon(b, s, D, pasy, linka) {
  b.dvr = b.dvr || []; b.dvv = b.dvv || [];
  for (const z of D.z) { const i = b.dvv.length, typ = typZ(D, z), hw = HD[typ], nk = typ === 'nakl', bt = typ !== D.typ && !nk; b.dvv.push({ s, z, ...(nk && { hw, pl: 1 }), ...(bt && { hw }), ti: tlVozna(D, s, z), tv: tlacidlo(b, i + 1, { typ: nk ? 'dvoj' : typ, hw }, s, z) }); for (const q of [-1, 1]) b.box(s * 1.375, 2.19, z + q * (hw + 0.006), 0.085, 2.0, 0.018, 0x8f9695); b.box(s * 1.375, 3.18, z, 0.085, 0.025, 2 * hw + 0.03, 0x8f9695).box(s * 1.38, 1.195, z, 0.11, 0.03, 2 * hw, 0x6d7375);
    for (const K of kridla(typ, z)) { const n = b.p.length / 3, z0 = K.h + K.d * (K.o || 0); kridlo(b, s * X0, s, z0, K.d, K.w, nk || bt ? D.pasyN || pasy : pasy, linka, 0, K.k !== 0, typ); b.dvr.push([n, b.p.length / 3, i + 1, K.k, K.k === 2 ? K.m : K.h, K.k === 2 ? 0 : K.d]); } }
}
/** tlačidlo dverí zvonku do siete b: j = číslo dverí. Na posuvných dverách je na krídle a ide s ním, inak vedľa dverí; keď sú dvere otvorené, svieti nazeleno. Vráti { p, z = o koľko sa s krídlom posunie } */
export function tlacidlo(b, j, D, s, z) {
  const e = Math.sign(z) || 1, pos = D.typ === 'posuv' ? -e * (2 * D.hw - 0.04) : D.typ === 'dvoj' ? D.hw - 0.05 : 0, X = (D.X ?? 1.41) + (D.typ === 'zalam' ? 0.004 : 0.022), y = (D.F ?? 1.25) + (D.typ === 'zalam' ? 0.35 : 0.62), zt = z + (D.typ === 'zalam' ? e * 0.62 : D.typ === 'dvoj' ? 0.09 : -(Math.sign(pos)) * (D.hw - 0.1)); let n = b.p.length / 3; const w = D.typ === 'zalam' ? 0 : 2;
  b.rod([s * X, y, zt], [s * (X + 0.012), y, zt], 0.06, 0xb9bdbb, 20); if (w) b.dvr.push([n, b.p.length / 3, j, 2, pos, 0]); n = b.p.length / 3; b.rod([s * (X + 0.01), y, zt], [s * (X + 0.02), y, zt], 0.045, 0x26302a, 20); b.dvr.push([n, b.p.length / 3, j, w ? 2 : 3, pos, 9]); return { p: [s * (X + 0.02), y, zt], z: pos };
}
const ZHAS = new THREE.MeshLambertMaterial({ color: 0x26302a }), SVIETI = new THREE.MeshBasicMaterial({ color: 0x12e04c, toneMapped: false }), OBRUC = new THREE.MeshLambertMaterial({ color: 0xb9bdbb }), KR0 = new THREE.CylinderGeometry(0.058, 0.058, 0.02, 22).rotateZ(Math.PI / 2), KR1 = new THREE.CylinderGeometry(0.043, 0.043, 0.03, 22).rotateZ(Math.PI / 2);
/** tlačidlo dverí vo vozni na mieste p */
export function gombik(I, p, s, i, na = 0) { const o = new THREE.Mesh(KR0, OBRUC), t = new THREE.Mesh(KR1, ZHAS); o.position.set(...p); t.position.set(p[0] - s * 0.006, p[1], p[2]); if (na) { /* na kryte pri dverách, pozerá sa k ich stredu */ o.rotation.y = t.rotation.y = Math.PI / 2; t.position.set(p[0], p[1], p[2] + na * 0.006); } I.add(o, t); return { i, tl: t }; }
/** miesto tlačidla vo vozni so spoločnou skriňou */
export const tlVozna = (D, s, z) => (typZ(D, z) === 'nakl' ? [s * 1.325, 2.3, z + 1.2] : typZ(D, z) === 'dvoj' ? [s * 1.29, 2.2, z + (Math.sign(z) || 1) * 0.96] : [s * 1.325, 2.3, z + (Math.sign(z) || 1) * (HD[D.typ] + 0.1)]);
/** rám dverí z vnútornej strany, zakryje škáru okolo krídel */
export function ramDveri(b, s, D, F) { for (const z of D.z) { const h = HD[typZ(D, z)]; for (const q of [-1, 1]) b.box(s * 1.356, (F + 3.17) / 2, z + q * h, 0.034, 3.17 - F, 0.05, 0x8f9695); b.box(s * 1.356, 3.155, z, 0.034, 0.05, 2 * h + 0.05, 0x8f9695).box(s * 1.35, F + 0.012, z, 0.05, 0.024, 2 * h, 0x6d7375); } }
/** po zložení siete pridá bodom údaje o pohybe dverí */
export function pohybDveri(g, b) {
  if (!b.dvr || !b.dvr.length) return g; const ot = b.dvo || 1; const a = new Float32Array(g.attributes.position.count * 4); for (const [n0, n1, i, k, h, d] of b.dvr) for (let n = n0; n < n1; n++) { a[n * 4] = i; a[n * 4 + 1] = k; a[n * 4 + 2] = h * ot; a[n * 4 + 3] = d === 9 ? 9 : d * ot; }
  g.setAttribute('dv', new THREE.BufferAttribute(a, 4)); g.userData.dvv = b.dvv; return g;
}
const VZOR = `attribute vec4 dv; uniform float uD[8]; uniform float uX; varying float vTl;
vec3 dvOtoc(vec3 q, float S, float bod){ if(dv.x<0.5||dv.y>2.5) return q; float o=uD[int(dv.x-0.5)];
 if(dv.y>1.5){ if(bod>0.5){ q.x+=S*0.088*smoothstep(0.0,0.25,o); q.z+=dv.z*smoothstep(0.18,1.0,o); } return q; }
 float a=o*1.47,c=cos(a),k=S*dv.w*sin(a); float M=dv.w*0.405*step(0.5,dv.y); vec2 r=bod>0.5?vec2(q.x-S*uX,q.z-dv.z-M):q.xz; if(dv.y>0.5) k=-k; r=vec2(r.x*c-r.y*k,r.y*c+r.x*k);
 if(bod>0.5){ if(dv.y>0.5) r+=vec2(-S*0.405*sin(a),dv.w*0.405*c); q.x=S*uX+r.x; q.z=dv.z+r.y; } else { q.x=r.x; q.z=r.y; } return q; }`;
/** materiál skrine s dverami; m.uD = otvorenie najviac ôsmich dverí 0 až 1, X = poloha závesu skladacích dverí */
export function latka(vzor, X = X0) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: vzor.roughness, metalness: vzor.metalness }); m.uD = { value: new Float32Array(8) }; m.uX = { value: X }; m.customProgramCacheKey = () => 'dverevozna';
  m.onBeforeCompile = (s) => { s.uniforms.uD = m.uD; s.uniforms.uX = m.uX; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VZOR).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=dvOtoc(objectNormal,sign(position.x),0.0);').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=dvOtoc(transformed,sign(position.x),1.0); vTl=dv.x>0.5&&dv.w>8.5?smoothstep(0.0,0.08,uD[int(dv.x-0.5)]):0.0;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTl;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ndiffuseColor.rgb*=1.0-vTl; totalEmissiveRadiance+=vec3(0.0,0.5,0.03)*vTl;'); }; return vzor.kresba ? snimac(m, vzor.kresba) : m;
}
/** krídla pre pohľad zvnútra: [{ i, k, … , g }] vložené do skupiny I */
export function kridlaVnutri(I, D, dvv, mat) {
  const o = []; dvv.forEach(({ s, z }, i) => { const typ = typZ(D, z), K = kridla(typ, z), G = []; K.forEach((q, j) => { const g = new THREE.Group(), b = new Builder(); kridlo(b, 0, s, 0, q.d, q.w, typ !== D.typ ? D.pasyN || D.pasy : D.pasy, D.linka, 1, q.k !== 0, typ); const sk = new THREE.Mesh(new THREE.PlaneGeometry(q.w > 0.9 ? 0.36 : q.w > 0.6 ? 0.5 : 0.24, 0.87), SKLOM); sk.position.set(0, 2.515, q.d * q.w / 2); sk.rotation.y = Math.PI / 2; sk.renderOrder = 4; g.add(new THREE.Mesh(b.build(), mat), sk);
    if (q.k === 1) { g.position.z = q.d * 0.405; G[0].add(g); } else { g.position.set(s * X0, 0, q.h); I.add(g); } G.push(g); o.push({ i, s, g, q }); }); o.push(gombik(I, tlVozna(D, s, z), s, i)); }); return o;
}
const hlad = (x, a, b) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** nastaví krídla zvnútra podľa otvorenia O[i] */
export function polozKridla(L, O) { for (const { i, s, g, q, tl } of L) { const o = O[i]; if (tl) { tl.material = o > 0.02 ? SVIETI : ZHAS; continue; } if (q.k === 2) { g.position.x = s * ((q.x ?? X0) + 0.088 * hlad(o, 0, 0.25)); g.position.z = q.h + q.m * hlad(o, 0.18, 1); } else g.rotation.y = (q.k ? 2 : -1) * s * q.d * o * 1.47; } }
