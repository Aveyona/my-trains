// Nočné svetlá: žiara reflektorov a koncoviek vlakov, svetlo z okien vozňov na zemi, pouličné lampy v obciach.
import * as THREE from 'three';
import { DRUHY, druhSvetiel } from './svetla-typy.js';
const plat = (fn, w = 64, h = 64) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const ZIARA = plat((g) => { const q = g.createRadialGradient(32, 32, 1, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.55)'); q.addColorStop(0.5, 'rgba(255,255,255,.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
const LUC = plat((g, w, h) => { for (let y = 0; y < h; y++) { const k = 1 - y / h, s = (0.16 + 0.34 * k) * w, q = g.createLinearGradient(w / 2 - s, 0, w / 2 + s, 0), a = Math.pow(1 - k, 1.4) * 0.8; q.addColorStop(0, 'rgba(255,240,210,0)'); q.addColorStop(0.5, `rgba(255,240,210,${a})`); q.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = q; g.fillRect(0, y, w, 1); } }, 64, 128);
// lúč cudzieho vlaku na zemi: užší pri rušni, do diaľky sa rozširuje a stráca, bez ostrých okrajov
const LUCV = plat((g, w, h) => { const I = g.createImageData(w, h); for (let y = 0; y < h; y++) { const k = 1 - (y + 0.5) / h, s = 0.1 + 0.2 * k, a = Math.min(1, k / 0.12) ** 1.5 * (1 - k) ** 1.3; for (let x = 0; x < w; x++) { const q = (x + 0.5) / w - 0.5, e = Math.max(0, 1 - (2 * q) ** 4), i = (y * w + x) * 4; I.data[i] = I.data[i + 1] = I.data[i + 2] = 255; I.data[i + 3] = 235 * a * e * (0.72 * Math.exp(-((q / s) ** 2) * 2.2) + 0.28 * Math.exp(-((q / s) ** 2) * 0.5)); } } g.putImageData(I, 0, 0); }, 64, 128);
const OKNA = plat((g, w, h) => { for (let i = 0; i < 9; i++) { const x = (i + 0.5) * w / 9; for (let y = 0; y < h; y++) { const k = y / h; g.fillStyle = `rgba(255,214,150,${0.75 * (1 - k) ** 1.6})`; g.fillRect(x - w / 26 * (1 + k * 0.7), y, w / 13 * (1 + k * 0.7), 1); } } }, 256, 64);
const add = (o) => ({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, ...o });
const HR = new THREE.SpriteMaterial(add({ map: ZIARA, color: 0xff2a18 })), OM = new THREE.MeshBasicMaterial(add({ map: OKNA, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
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
/** žiara lámp rušňa; luc = aj svetelný kužeľ na trati (vlaky bez reflektora) */
export function halo(L, luc) {
  const S = [], m = M[druhSvetiel(L.body.userData.typ)]; L.lamps.forEach((l, i) => { const e = i ? 1 : -1; if (l.white.isMesh) l.white.material = m.l; for (const [o, q, v] of [[l.white, m.h, 1.5], [l.red, HR, 0.7]]) for (const [x, y, z] of miestaSvetiel(o)) { const s = new THREE.Sprite(q); s.position.set(x, y, z + e * 0.1); s.userData = { v, e, i, c: o === l.red }; o.add(s); S.push(s); } if (luc) { const b = new THREE.Mesh(LG, m.b); b.position.set(0, 0.06, e * 50); if (e > 0) b.rotation.y = Math.PI; b.renderOrder = 2; l.white.add(b); } });
  if (!luc) for (const [i, s] of (L.spots || []).entries()) { const e = i ? 1 : -1; s.color.set(m.d.f).multiplyScalar(m.d.s); s.angle = 0.62; s.decay = 0.85; s.distance = 520; s.target.position.set(0, 0.5, e * 95); }
  const h = { S, body: L.body, lamps: L.lamps, vz: 0 }; zoz.add(h); return h;
}
export const bezHala = (h) => zoz.delete(h);
const P = new THREE.Vector3(), O = new THREE.Vector3();
/** koniec, na ktorom sú pripojené vozne, červené nemá; vz = +1 alebo −1 podľa osi rušňa, 0 = ide sám */
function koniec(h, moj) {
  const u = h.body.userData, vz = u.vz || 0; if (vz !== h.vz) { h.vz = vz; h.lamps.forEach((l, i) => { if (l.red.isMesh) l.red.geometry.setDrawRange(0, vz === (i ? 1 : -1) ? 0 : Infinity); }); }
  if (moj && u.tlaci && vz) h.lamps.forEach((l, i) => { l.red.visible = vz !== (i ? 1 : -1); }); // vlak vedie riadiaci vozeň: rušeň je na konci
}
/** každý snímok: noc 0–1, moj = žiara vlastného rušňa, ktorú z kabíny nevidno */
export function svetla(cam, noc, moj, kabina) {
  for (const m of Object.values(M)) { m.h.opacity = 0.2 + noc * 0.75; m.b.opacity = noc * 0.62; m.b.visible = noc > 0.15; } HR.opacity = 0.2 + noc * 0.7; OM.opacity = noc * 0.42; OM.visible = noc > 0.15; KB.opacity = 0.25 + noc * 0.7;
  for (const h of zoz) {
    koniec(h, h === moj); P.copy(cam.position).sub(h.body.position); const d = P.length() || 1, c = P.dot(O.set(0, 0, 1).applyQuaternion(h.body.quaternion)) / d, k = 1 + d * 0.011;
    // žiaru vidno len z tej strany, kam lampa svieti, a najviac priamo v jej osi
    for (const s of h.S) { const u = s.userData, o = c * u.e, j = Math.max(0, Math.min(1, (o + 0.12) * 2.6)); s.visible = !(h === moj && kabina) && j > 0 && !(u.c && h.vz === u.e); if (s.visible) s.scale.setScalar(u.v * k * j * (u.c ? 1 : 0.62 + 0.95 * Math.max(0, o) ** 10)); }
  }
}

// ---- koniec vlaku: osobný vozeň dve červené svetlá, nákladný dve odrazové tabuľky s bielymi a červenými trojuholníkmi
const KB = new THREE.PointsMaterial({ map: ZIARA, color: 0xff2a18, size: 0.8, ...add({}) }); KB.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=max(gl_PointSize,3.0);\n#include <logdepthbuf_vertex>'); };
const KL = new THREE.MeshBasicMaterial({ vertexColors: true });
let TAB = null; const tabulka = () => (TAB = TAB || new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.1, map: plat((g, w, h) => { g.fillStyle = '#c3161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f4f0'; for (const x of [0, w]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(w / 2, h / 2); g.lineTo(x, h); g.fill(); } g.strokeStyle = '#222'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2); }) }));
/** kde sa na zadnom čele vozňa dá svetlo zavesiť: [x, y, z] */
function miestoKonca(geo, len) {
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), R = new THREE.Raycaster(); for (const y of [1.62, 1.4, 1.2, 1.05]) for (const x of [1.12, 0.95]) { R.set(P.set(x, y, len / 2 + 3), O.set(0, 0, -1)); const q = R.intersectObject(m)[0]; if (q && q.point.z > len / 2 - 2.2) return [x, y, q.point.z]; } return [1.0, 1.15, len / 2 - 0.62];
}
const KG = new Map();
/** značky konca vlaku pre posledný vozeň; kluc = typ vozňa, geo = tvar skrine, len = dĺžka cez nárazníky */
export function koniecVlaku(kluc, geo, len, nakl) {
  let q = KG.get(kluc); if (!q) { const [x, y, z] = miestoKonca(geo, len), g = new THREE.BufferGeometry(), p = [], c = [], u = []; const obd = (cx, w, h, zz, f) => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { p.push(cx + a * w, y + b * h, zz); c.push(...f); u.push((a + 1) / 2, (b + 1) / 2); } };
    for (const s of [-1, 1]) if (nakl) obd(s * x, 0.13, 0.13, z + 0.05, [1, 1, 1]); else { obd(s * x, 0.1, 0.12, z + 0.04, [0.02, 0.02, 0.02]); for (let i = 0; i < 14; i++) { const a = i / 7 * Math.PI, b = (i + 1) / 7 * Math.PI; p.push(s * x, y, z + 0.05, s * x + Math.cos(a) * 0.075, y + Math.sin(a) * 0.075, z + 0.05, s * x + Math.cos(b) * 0.075, y + Math.sin(b) * 0.075, z + 0.05); for (let j = 0; j < 3; j++) { c.push(j ? 1.1 : 1.8, j ? 0.05 : 0.3, j ? 0.03 : 0.2); u.push(0, 0); } } }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); const b = nakl ? null : new THREE.BufferGeometry(); if (b) b.setAttribute('position', new THREE.Float32BufferAttribute([-x, y, z + 0.12, x, y, z + 0.12], 3)); KG.set(kluc, q = { g, b }); }
  const G = new THREE.Group(); G.add(new THREE.Mesh(q.g, nakl ? tabulka() : KL)); if (q.b) G.add(new THREE.Points(q.b, KB)); return G;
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
/** lampy štvorca krajiny: Q = [[x, y hlavy, z, [výšky zeme v štyroch rohoch]]] v miestnych súradniciach */
export function lampy(Q) {
  const G = new THREE.Group(), a = new Float32Array(Q.length * 3), p = [], u = [], ix = [], R = 9; Q.forEach(([x, y, z, h], i) => { a.set([x, y, z], i * 3); const b = p.length / 3; if (Array.isArray(h[0])) p.push(...h[0], ...h[1], ...h[2], ...h[3]); else p.push(x - R, h[0] + 0.14, z - R, x + R, h[1] + 0.14, z - R, x + R, h[2] + 0.14, z + R, x - R, h[3] + 0.14, z + R); u.push(0, 0, 1, 0, 1, 1, 0, 1); ix.push(b, b + 2, b + 1, b, b + 3, b + 2); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const k = new THREE.BufferGeometry(); k.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); k.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); k.setIndex(ix); const m = new THREE.Mesh(k, KM); m.renderOrder = 1; G.add(new THREE.Points(g, LM), m); return G;
}
export function lampyNoc(n) { const on = n > 0.35; LM.visible = KM.visible = on; LM.opacity = Math.min(1, n * 1.1); KM.opacity = n * 0.95; }
/** podiel rozsvietených okien podľa hodiny */
export const svieti = (h) => (h < 4.5 ? 0.05 : h < 7.5 ? 0.05 + (h - 4.5) / 3 * 0.35 : h < 15 ? 0.16 : h < 18 ? 0.16 + (h - 15) / 3 * 0.44 : h < 21.5 ? 0.6 : 0.6 - (h - 21.5) / 2.5 * 0.52);
