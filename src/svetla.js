// Nočné svetlá: žiara reflektorov a koncoviek vlakov, svetlo z okien vozňov na zemi, pouličné lampy v obciach.
import * as THREE from 'three';
import { DRUHY, druhSvetiel } from './svetla-typy.js';
import { priZmene } from './moje.js';
const plat = (fn, w = 64, h = 64) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const ZIARA = plat((g) => { const q = g.createRadialGradient(32, 32, 1, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.55)'); q.addColorStop(0.5, 'rgba(255,255,255,.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
const LUC = plat((g, w, h) => { for (let y = 0; y < h; y++) { const k = 1 - y / h, s = (0.16 + 0.34 * k) * w, q = g.createLinearGradient(w / 2 - s, 0, w / 2 + s, 0), a = Math.pow(1 - k, 1.4) * 0.8; q.addColorStop(0, 'rgba(255,240,210,0)'); q.addColorStop(0.5, `rgba(255,240,210,${a})`); q.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = q; g.fillRect(0, y, w, 1); } }, 64, 128);
// lúč cudzieho vlaku na zemi: užší pri rušni, do diaľky sa rozširuje a stráca, bez ostrých okrajov
const LUCV = plat((g, w, h) => { const I = g.createImageData(w, h); for (let y = 0; y < h; y++) { const k = 1 - (y + 0.5) / h, s = 0.1 + 0.2 * k, a = Math.min(1, k / 0.12) ** 1.5 * (1 - k) ** 1.3; for (let x = 0; x < w; x++) { const q = (x + 0.5) / w - 0.5, e = Math.max(0, 1 - (2 * q) ** 4), i = (y * w + x) * 4; I.data[i] = I.data[i + 1] = I.data[i + 2] = 255; I.data[i + 3] = 235 * a * e * (0.72 * Math.exp(-((q / s) ** 2) * 2.2) + 0.28 * Math.exp(-((q / s) ** 2) * 0.5)); } } g.putImageData(I, 0, 0); }, 64, 128);
const OKNA = plat((g, w, h) => { for (let i = 0; i < 9; i++) { const x = (i + 0.5) * w / 9; for (let y = 0; y < h; y++) { const k = y / h; g.fillStyle = `rgba(255,214,150,${0.75 * (1 - k) ** 1.6})`; g.fillRect(x - w / 26 * (1 + k * 0.7), y, w / 13 * (1 + k * 0.7), 1); } } }, 256, 64);
const add = (o) => ({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, ...o });
const HR = new THREE.SpriteMaterial(add({ map: ZIARA, color: 0xff1408 })), OM = new THREE.MeshBasicMaterial(add({ map: OKNA, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
const okG = (() => { const p = [], u = [], ix = []; for (const s of [-1, 1]) { const b = p.length / 3; p.push(s * 1.5, -0.12, -11, s * 1.5, -0.12, 11, s * 5.6, -0.5, 11, s * 5.6, -0.5, -11); u.push(0, 1, 1, 1, 1, 0, 0, 0); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; })();
/** svetlo z okien vozňa na zemi po oboch stranách */
export const oknaVozna = (len = 24.5) => { const m = new THREE.Mesh(okG, OM); m.scale.z = len / 24.5; m.renderOrder = 2; m.userData.okna = 1; return m; };

const zoz = new Set();
/** stredy svetiel podľa tvaru modelu, aby žiara nikdy nebola tam, kde svetlo nie je (dvojica vedľa seba má jednu) */
function miestaSvetiel(o) {
  const C = []; o.traverse((q) => { const p = q.geometry && q.geometry.attributes.position; if (!p) return; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), c = C.find((k) => Math.hypot(k.x - x, k.y - y, k.z - z) < 0.48); if (c) { for (const [n, w] of [['X', x], ['Y', y], ['Z', z]]) { c['a' + n] = Math.min(c['a' + n], w); c['b' + n] = Math.max(c['b' + n], w); } } else C.push({ x, y, z, aX: x, bX: x, aY: y, bY: y, aZ: z, bZ: z }); } }); return C.map((c) => [(c.aX + c.bX) / 2, (c.aY + c.bY) / 2, (c.aZ + c.bZ) / 2]);
}
// ---- reflektor rušňa: úzky silný stred, okolo slabé rozptýlené svetlo a mäkký okraj; blízka trať a vozidlá sa nepresvetlia do biela
{
  const C = THREE.ShaderChunk, od = C.lights_pars_begin.indexOf('void getSpotLightInfo'), po = C.lights_pars_begin.indexOf('#endif', od), Z = 'getSpotLightInfo( spotLight, geometryPosition, directLight );';
  if (od > 0 && C.lights_fragment_begin.includes(Z)) {
    C.lights_pars_begin = C.lights_pars_begin.slice(0, od) + `void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition; float d = length( lVector ); light.direction = lVector / max( d, 0.001 );
		float t = ( 1.0 - dot( light.direction, spotLight.direction ) ) / ( 1.0 - spotLight.coneCos );
		if ( t < 1.0 ) {
			float k = 1.0 - t, r = spotLight.distance > 0.0 ? saturate( 1.0 - pow4( d / spotLight.distance ) ) : 1.0;
			light.color = spotLight.color * ( ( 0.74 * exp( -45.0 * t ) + 0.2 * exp( -8.0 * t ) + 0.06 ) * k * k * r * r / ( pow( d, spotLight.decay ) + 10.0 ) );
			light.visible = true;
		} else { light.color = vec3( 0.0 ); light.visible = false; }
	}
` + C.lights_pars_begin.slice(po);
    C.lights_fragment_begin = C.lights_fragment_begin.replace(Z, Z + '\n\t\tdirectLight.color /= 1.0 + 0.25 * saturate( dot( geometryNormal, directLight.direction ) ) * max( directLight.color.r, directLight.color.b );');
  }
}
// spoločné materiály pre každý druh svetiel: žiara, sklo svietidla, lúč na zemi
const M = {}; for (const [k, d] of Object.entries(DRUHY)) M[k] = { d, h: new THREE.SpriteMaterial(add({ map: ZIARA, color: d.f })), l: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(...d.l) }), b: new THREE.MeshBasicMaterial(add({ map: LUCV, color: d.f, side: THREE.DoubleSide })) };
const LG = new THREE.PlaneGeometry(17, 84).rotateX(-Math.PI / 2);
const lampa = (s, m) => { s.color.set(m.d.f).multiplyScalar(m.d.s); s.distance = m.d.d || 520; };
/** žiara lámp rušňa; luc = aj svetelný kužeľ na trati (vlaky bez reflektora) */
export function halo(L, luc) {
  const S = [], D = [], luce = [], m = M[druhSvetiel(L.body.userData.kod || L.body.userData.typ)]; L.lamps.forEach((l, i) => { const e = i ? 1 : -1; if (l.white.isMesh) l.white.material = m.l; for (const [o, q, v] of [[l.white, m.h, 1.5], [l.red, HR, 1.25]]) for (const [x, y, z] of miestaSvetiel(o)) { const s = new THREE.Sprite(q); s.position.set(x, y, z + e * 0.1); s.userData = { v, e, i, c: o === l.red }; o.add(s); S.push(s); } D.push(odlesk(l.red, e)); if (luc) { const b = new THREE.Mesh(LG, m.b); b.position.set(0, 0.06, e * 50); if (e > 0) b.rotation.y = Math.PI; b.renderOrder = 2; l.white.add(b); luce.push(b); } });
  if (!luc) for (const [i, s] of (L.spots || []).entries()) { const e = i ? 1 : -1; lampa(s, m); s.angle = 0.62; s.decay = 0.85; s.target.position.set(0, 0.5, e * 95); }
  const h = { L, luce, S, D, body: L.body, lamps: L.lamps, vz: 0 }; zoz.add(h); return h;
}
// hráč si kúpil iné reflektory alebo sa vzhľad vlastného rušňa práve načítal
priZmene((kod) => { for (const h of zoz) if (h.body.userData.kod === kod) { const m = M[druhSvetiel(kod)]; for (const l of h.lamps) if (l.white.isMesh) l.white.material = m.l; for (const q of h.S) if (!q.userData.c) q.material = m.h; for (const b of h.luce) b.material = m.b; if (!h.luce.length) for (const q of h.L.spots || []) lampa(q, m); } });
export const bezHala = (h) => zoz.delete(h);
const P = new THREE.Vector3(), O = new THREE.Vector3();
/** koniec, na ktorom sú pripojené vozne, červené nemá; vz = +1 alebo −1 podľa osi rušňa, 0 = ide sám */
function koniec(h, moj) {
  const u = h.body.userData, vz = u.vz || 0; if (vz !== h.vz) { h.vz = vz; h.lamps.forEach((l, i) => { if (l.red.isMesh) l.red.geometry.setDrawRange(0, vz === (i ? 1 : -1) ? 0 : Infinity); }); }
  for (const o of h.D) o.visible = vz !== o.userData.e; if (moj && u.tlaci && vz) h.lamps.forEach((l, i) => { l.red.visible = vz !== (i ? 1 : -1); }); // vlak vedie riadiaci vozeň: rušeň je na konci
}
/** každý snímok: noc 0–1, moj = žiara vlastného rušňa, ktorú z kabíny nevidno */
export function svetla(cam, noc, moj, kabina) {
  for (const m of Object.values(M)) { m.h.opacity = 0.2 + noc * 0.75; m.b.opacity = noc * 0.62; m.b.visible = noc > 0.15; } HR.opacity = 0.2 + noc * 0.7; OM.opacity = noc * 0.42; OM.visible = noc > 0.15; KB.opacity = 0.3 + noc * 0.65; KZ.opacity = 0.03 + noc * 0.5; KO.opacity = noc * 0.42; KO.visible = noc > 0.15; KL.color.setScalar(0.65 + noc * 0.35);
  for (const h of zoz) {
    koniec(h, h === moj); P.copy(cam.position).sub(h.body.position); const d = P.length() || 1, c = P.dot(O.set(0, 0, 1).applyQuaternion(h.body.quaternion)) / d, k = 1 + d * 0.011;
    // žiaru vidno len z tej strany, kam lampa svieti, a najviac priamo v jej osi
    for (const s of h.S) { const u = s.userData, o = c * u.e, j = Math.max(0, Math.min(1, (o + 0.12) * 2.6)); s.visible = !(h === moj && kabina) && j > 0 && !(u.c && h.vz === u.e); if (s.visible) s.scale.setScalar(u.v * k * j * (u.c ? 1 : 0.62 + 0.95 * Math.max(0, o) ** 10)); }
  }
}

// ---- koniec vlaku: dve červené svetlá na každom vozni. Osobný ich má zabudované v čele, na nákladnom visia dva lampáše.
const vacsie = (px) => (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', `gl_PointSize=max(gl_PointSize,${px.toFixed(1)});\n#include <logdepthbuf_vertex>`); };
const bodky = (size, px, o) => { const m = new THREE.PointsMaterial({ map: ZIARA, color: 0xff1408, size, ...add(o) }); m.onBeforeCompile = vacsie(px); m.customProgramCacheKey = () => 'koniec' + px; return m; };
/** jadro svetla (vidno ho aj z kilometra), široká mäkká žiara, svietidlo a odlesk na koľaji */
const KB = bodky(0.8, 7, { blending: THREE.NormalBlending }), KZ = bodky(3.4, 22), KL = new THREE.MeshBasicMaterial({ vertexColors: true }), KO = new THREE.MeshBasicMaterial(add({ map: ZIARA, color: 0xff1a0a, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
const OG = new THREE.PlaneGeometry(3.4, 8).rotateX(-Math.PI / 2);
/** kde sa na zadnom čele vozňa dá svetlo zavesiť: [x, y, z]; obe strany musia byť rovné a plné. Štvrté číslo 1 = miesto sa nenašlo. */
function miestoKonca(geo, len, nakl) {
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), R = new THREE.Raycaster(), luc = (x, y) => { R.set(P.set(x, y, len / 2 + 3), O.set(0, 0, -1)); const q = R.intersectObject(m)[0]; return q && q.point.z > len / 2 - 2.2 && q.point.z < len / 2 - 0.12 ? q.point.z : null; /* tanier nárazníka je príliš vzadu */ };
  const r = 0.1, B = [[0, 0]]; for (const k of [0.5, 1]) for (let i = 0; i < 8; i++) B.push([Math.cos(i * Math.PI / 4) * r * k, Math.sin(i * Math.PI / 4) * r * k]);
  for (const [tol, X] of [[0.03, [1.15, 1.05, 0.95, 0.85, 0.75]], [0.13, [1.15, 1.05, 0.95, 0.85, 0.75]], [0.2, [1.05, 0.95, 0.85]]]) for (const y of nakl ? [1.62, 1.5, 1.4, 1.3, 1.2, 1.12, 1.05, 1.0, 0.95] : [1.62, 1.5, 1.4, 1.75, 1.9, 1.3, 1.2, 1.1, 1.0]) for (const x of X) { const Z = []; for (const s of [-1, 1]) for (const [a, b] of B) { const q = luc(s * x + a, y + b); if (q === null) { Z.length = 0; break; } Z.push(q); } if (Z.length === 2 * B.length && Math.max(...Z) - Math.min(...Z) < tol) return [x, y, Math.max(...Z), 0]; }
  // plochý vozeň: lampáš stojí na podlahe v rohu pri čelníku
  for (const x of [1.1, 1.15, 1.2, 1.02, 0.95, 0.9, 0.8]) for (const d of [0.72, 0.66, 0.8, 0.88, 0.95, 1.2]) { const Y = [-1, 1].map((s) => { R.set(P.set(s * x, 1.55, len / 2 - d), O.set(0, -1, 0)); const q = R.intersectObject(m)[0]; return q ? q.point.y : 0; }); if (Math.min(...Y) > 0.95 && Math.max(...Y) < 1.35 && Math.abs(Y[0] - Y[1]) < 0.05) return [x, Math.max(...Y) + 0.12, len / 2 - d, 0]; }
  return [1.0, 1.05, len / 2 - 0.62, 1];
}
/** červený odlesk na koľaji za koncovými svetlami; e = na ktorú stranu svietia */
function odlesk(o, e) { let z = 0; for (const q of miestaSvetiel(o)) z = Math.max(z, Math.abs(q[2])); const m = new THREE.Mesh(OG, KO); m.position.set(0, 0.05, e * (z + 3.8)); m.renderOrder = 2; m.userData.e = e; o.add(m); return m; }
/** žiara koncových svetiel, ktoré má vozidlo zabudované (riadiaci vozeň, vlečený rušeň); svieti a zhasína spolu s nimi */
export function ziaraKonca(o) {
  const L = miestaSvetiel(o).filter((q) => Math.abs(q[2]) > 1); if (!L.length) return; const e = L[0][2] > 0 ? 1 : -1, b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(L.flatMap(([x, y, z]) => [x, y, z + e * 0.1]), 3)); b.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, L[0][1], L[0][2]), 9); odlesk(o, e); o.add(new THREE.Points(b, KB), new THREE.Points(b, KZ));
}
const KG = new Map();
/** tvar dvoch svietidiel: skrinka alebo krúžok, strieborný rám a červené sklo so svetlejším stredom */
function svietidla([x, y, z], nakl) {
  const p = [], c = [], kruh = (cx, cy, r0, r1, zz, f0, f1) => { for (let i = 0; i < 20; i++) { const a = i / 10 * Math.PI, b = (i + 1) / 10 * Math.PI, q = (r, t, f) => { p.push(cx + Math.cos(t) * r, cy + Math.sin(t) * r, zz); c.push(...f); }; q(r0, a, f0); q(r1, a, f1); q(r1, b, f1); q(r0, a, f0); q(r1, b, f1); q(r0, b, f0); } };
  const kvader = (cx, cy, w, h, z0, z1, f) => { const g = new THREE.BoxGeometry(w, h, z1 - z0).toNonIndexed(), a = g.attributes.position; for (let i = 0; i < a.count; i++) { p.push(cx + a.getX(i), cy + a.getY(i), (z0 + z1) / 2 + a.getZ(i)); const k = a.getY(i) > 0 ? 1 : 0.6; c.push(f[0] * k, f[1] * k, f[2] * k); } };
  const S = [0.03, 0.03, 0.035], K = [0.2, 0.2, 0.21], C0 = [2.2, 0.1, 0.05], C1 = [1.3, 0.012, 0.008], C2 = [0.6, 0.004, 0.003], d = nakl ? 0.13 : 0.035;
  for (const s of [-1, 1]) { const X = s * x; if (nakl) { kvader(X, y, 0.2, 0.22, z - 0.02, z + d, S); kvader(X, y + 0.13, 0.12, 0.05, z, z + d - 0.03, S); kvader(X, y + 0.175, 0.09, 0.012, z + 0.03, z + 0.05, K); } else kruh(X, y, 0, 0.115, z + 0.02, S, S); kruh(X, y, 0.08, 0.097, z + d + 0.006, K, K); kruh(X, y, 0, 0.04, z + d + 0.008, C0, C1); kruh(X, y, 0.04, 0.082, z + d + 0.008, C1, C2); }
  const g = new THREE.BufferGeometry(), b = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); b.setAttribute('position', new THREE.Float32BufferAttribute([-x, y, z + d + 0.07, x, y, z + d + 0.07], 3)); b.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, y, z), 9); /* malé veci sa v diaľke nekreslia, svetlo áno */ return { g, b };
}
/** koncové svetlá pre posledný vozeň; kluc = typ vozňa, geo = tvar skrine, len = dĺžka cez nárazníky */
export function koniecVlaku(kluc, geo, len, nakl) {
  let q = KG.get(kluc); if (!q) { const m = miestoKonca(geo, len, nakl); KG.set(kluc, q = { ...svietidla(m, nakl), m }); }
  const G = new THREE.Group(), o = new THREE.Mesh(OG, KO); o.position.set(0, 0.05, len / 2 + 3.4); o.renderOrder = 2; G.add(new THREE.Mesh(q.g, KL), new THREE.Points(q.b, KB), new THREE.Points(q.b, KZ), o); G.userData.miesto = q.m; return G;
}

/** svetlá áut: kužeľ na ceste pred autom a žiara lámp, ktorú vidno len z tej strany */
export function autoSvetla(scene, max) {
  const g = new THREE.PlaneGeometry(4.6, 17).rotateX(-Math.PI / 2).translate(0, 0.09, -8.8), L = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial(add({ map: LUC, opacity: 0.5, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })), max); L.count = 0; L.frustumCulled = false; L.renderOrder = 2;
  const b = new THREE.BufferGeometry(), p = new Float32Array(max * 12), c = new Float32Array(max * 12); b.setAttribute('position', new THREE.BufferAttribute(p, 3)); b.setAttribute('color', new THREE.BufferAttribute(c, 3)); b.setDrawRange(0, 0); const m = new THREE.PointsMaterial({ map: ZIARA, size: 1.7, vertexColors: true, ...add({}) }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=max(gl_PointSize,4.0);\n#include <logdepthbuf_vertex>'); };
  const P2 = new THREE.Points(b, m); P2.frustumCulled = false; scene.add(L, P2); let n = 0, k = 0;
  return { zac(ox, oz) { n = k = 0; for (const o of [L, P2]) o.position.set(ox, 0, oz); }, /** brz = brzdí, cast: 1 = len predok (ťahač), 2 = len zadok (náves), roz = polovica rozchodu svetiel */ auto(M4, x, y, z, fx, fz, h, dx, dz, brz, cast = 0, roz = 0.66) { if (n >= max || (k + 2) * 3 > p.length) return; if (cast !== 2) L.setMatrixAt(n++, M4); const cd = (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1), pred = cd > 0; if ((cast === 1 && !pred) || (cast === 2 && pred)) return; const s = pred ? 1 : -1, w = Math.min(1, Math.abs(cd) * 1.6); for (const q of [-roz, roz]) { p.set([x + fx * h * s - fz * q, y + (pred ? 0.66 : 0.8), z + fz * h * s + fx * q], k * 3); c.set(pred ? [w, w * 0.92, w * 0.74] : brz ? [w * 1.6, w * 0.16, w * 0.08] : [w * 0.6, w * 0.06, w * 0.03], k * 3); k++; } }, hotovo() { L.count = n; L.instanceMatrix.needsUpdate = true; b.setDrawRange(0, k); b.attributes.position.needsUpdate = b.attributes.color.needsUpdate = true; } };
}

/** žiara všetkých návestidiel v okolí: farba podľa stavu, svieti len dopredu proti vlaku */
export class Semafory {
  constructor(scene) { this.max = 220; const b = this.b = new THREE.BufferGeometry(); this.p = new Float32Array(this.max * 3); this.c = new Float32Array(this.max * 3); b.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); b.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); const m = this.m = new THREE.PointsMaterial({ map: ZIARA, size: 1.5, vertexColors: true, ...add({}) }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=clamp(gl_PointSize,7.0,120.0);\n#include <logdepthbuf_vertex>'); }; this.P = new THREE.Points(b, m); this.P.frustumCulled = false; this.P.renderOrder = 3; scene.add(this.P); }
  /** L = [[x, y, z, fx, fz, farba 0xRRGGBB]] */
  kresli(L, cam, noc) { let n = 0; const k = new THREE.Color(); this.m.size = 1.0 + noc * 1.1; for (const [x, y, z, fx, fz, f] of L) { if (n >= this.max) break; const dx = cam.x - x, dz = cam.z - z, d = Math.hypot(dx, dz) || 1, c = -(dx * fx + dz * fz) / d; if (c <= 0.05 || d > 2400) continue; k.setHex(f).multiplyScalar(Math.min(1, c * 1.8) * (0.55 + noc * 0.45)); this.p.set([x, y, z], n * 3); this.c.set([k.r, k.g, k.b], n * 3); n++; } this.b.setDrawRange(0, n); this.b.attributes.position.needsUpdate = this.b.attributes.color.needsUpdate = true; }
}

// ---- pouličné lampy
const LM = new THREE.PointsMaterial({ map: ZIARA, color: 0xffc983, size: 6, ...add({}) }); LM.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=max(gl_PointSize,7.0);\n#include <logdepthbuf_vertex>'); };
const KM = new THREE.MeshBasicMaterial(add({ map: ZIARA, color: 0xffb765, opacity: 0.42, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
LM.userData.spaj = KM.userData.spaj = 1; // lampy zo všetkých štvorcov kreslí src/baliky.js naraz: svetlo sa len pripočítava, na poradí nezáleží
/** lampy štvorca krajiny: Q = [[x, y hlavy, z, [výšky zeme v štyroch rohoch]]] v miestnych súradniciach */
export function lampy(Q) {
  const G = new THREE.Group(), a = new Float32Array(Q.length * 3), p = [], u = [], ix = [], R = 9; Q.forEach(([x, y, z, h], i) => { a.set([x, y, z], i * 3); const b = p.length / 3; if (Array.isArray(h[0])) p.push(...h[0], ...h[1], ...h[2], ...h[3]); else p.push(x - R, h[0] + 0.14, z - R, x + R, h[1] + 0.14, z - R, x + R, h[2] + 0.14, z + R, x - R, h[3] + 0.14, z + R); u.push(0, 0, 1, 0, 1, 1, 0, 1); ix.push(b, b + 2, b + 1, b, b + 3, b + 2); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const k = new THREE.BufferGeometry(); k.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); k.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); k.setIndex(ix); const m = new THREE.Mesh(k, KM); m.renderOrder = 1; G.add(new THREE.Points(g, LM), m); G.userData.lampy = 1; return G;
}
export function lampyNoc(n) { const on = n > 0.35; LM.visible = KM.visible = on; LM.opacity = Math.min(1, n * 1.1); KM.opacity = n * 0.95; }
/** podiel rozsvietených okien podľa hodiny */
export const svieti = (h) => (h < 4.5 ? 0.05 : h < 7.5 ? 0.05 + (h - 4.5) / 3 * 0.35 : h < 15 ? 0.16 : h < 18 ? 0.16 + (h - 15) / 3 * 0.44 : h < 21.5 ? 0.6 : 0.6 - (h - 21.5) / 2.5 * 0.52);
