// Havária a tvrdé pristátie rogala: namiesto okamžitého návratu krídlo naozaj dopadne, šmykne sa, zapichne nos, ostane visieť v strome alebo klesne na záložnom padáku.
// Škodu počíta spoločný model nárazu (src/naraz-model.js, rovnaký majú vlaky), tu je len priebeh a vzhľad: ohnuté a zlomené rúrky, roztrhnutá plachta, trosky, prach a stopa v tráve.
// Bez krvi: pilot je otrasený, zranený a pri veľkej rýchlosti náraz neprežije, ukáže sa len pád, trosky a príčina. Kým sa nič nestane, modul nestojí žiadny výkon (nič nekreslí ani nepočíta).
import * as THREE from 'three';
import { narazLietadla, opisSkod, PILOT, nahoda, TYPY } from './naraz-model.js';
import { naraz as zvukNarazu } from './naraz-zvuk.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (t) => { t = med(t, 0, 1); return t * t * (3 - 2 * t); };
const MOBIL = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
const sum = (x, y, s) => { const q = Math.sin(x * 12.9898 + y * 78.233 + s * 37.719) * 43758.5453; return q - Math.floor(q); };
/** hladký šum 0 až 1 */
const sumH = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), f = hl(x - i), g = hl(y - j); return (sum(i, j, s) * (1 - f) + sum(i + 1, j, s) * f) * (1 - g) + (sum(i, j + 1, s) * (1 - f) + sum(i + 1, j + 1, s) * f) * g; };
const PRECO = { voda: 'Dopadol si do vody', dom: 'Narazil si do budovy', kolaj: 'Dopadol si na koľaje', les: 'Zachytil si o koruny stromov a ostal v nich visieť', strom: 'Zachytil si krídlom o strom a ostal v ňom visieť', rogalo: 'Zrazil si sa s iným strojom', svah: 'Narazil si do strmého svahu', zem: 'Tvrdo si dopadol na zem' };
const KTO = { voda: 'vodní záchranári ťa vytiahli', les: 'hasiči ťa zložili', strom: 'hasiči ťa zložili' };

// ---------------------------------------------------------------- tvar poškodeného krídla
/**
 * Ohne a zlomí krídlo modelu podľa škody z narazLietadla. Mení len kópie sietí, pôvodné sa dajú vrátiť (oprav).
 * Súradnice krídla: počiatok v závese, nos k −z, hrazda dole. Funguje pre každý model, ktorý má krídlo v mo.kr.
 */
const POVODNE = new WeakMap(); // pôvodné siete; nie v userData, to sa pri kopírovaní modelu prevádza na text
export function zlom(mo, res, s = 1) {
  const kr = mo.kr; if (!kr || !kr.isObject3D) return; const c = res.casti, J = new THREE.Matrix4(), M = new THREE.Matrix4(), v = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(); mo.G.updateMatrixWorld(true); J.copy(kr.matrixWorld).invert();
  const boky = [[-1, c.lave], [1, c.prave]].filter((q) => q[1] >= 0.18).map(([b, d]) => ({ b, d, x0: 4.3 - 2.7 * d, fi: (0.2 + 1.05 * d) * (nahoda(s, b + 3) > 0.3 ? 1 : -0.6), zad: 0.55 * d }));
  const hb = nahoda(s, 7) > 0.5 ? 1 : -1, trh = c.plachta >= 0.25 ? c.plachta : 0;
  const bod = (p) => {
    let { x, y, z } = p; const n = sumH(x * 1.7 + 3, z * 1.9, s) - 0.5;
    if (c.nos >= 0.18 && y > -0.6) { const w = hl(1 - (z + 1.7) / 1.5) * c.nos; z += w * (0.55 + 0.3 * n); y -= w * (Math.abs(x) < 1.2 ? 0.42 : 0.12) + w * n * 0.15; x += w * n * 0.25; }
    if (c.kyl >= 0.18 && y > -0.6) { const w = hl((z - 0.2) / 1.1) * c.kyl * hl(1 - Math.abs(x) / 1.5); y += w * 0.4; x += w * 0.3 * hb; }
    if (y > -0.6) for (const q of boky) { const u = q.b * x - q.x0; if (u <= 0) continue; const k = Math.cos(q.fi), e = Math.sin(q.fi); x = q.b * (q.x0 + u * k); y += u * e + u * n * 0.12 * q.d; z += u * q.zad; }
    if (c.hrazda >= 0.18 && y < -0.3) { const t = med((-0.3 - y) / 1.25, 0, 1), d = c.hrazda; x += hb * d * (0.42 * Math.sin(t * Math.PI) + (d > 0.55 ? 0.35 * t : 0)) * (x * hb > -0.2 ? 1 : 0.25); z += d * 0.2 * t; if (d > 0.55) y += 0.25 * d * t; }
    p.set(x, y, z);
  };
  kr.traverse((m) => {
    if (!m.isMesh || !m.geometry || !m.geometry.attributes.position || POVODNE.has(m)) return; const g = m.geometry.clone(), P = g.attributes.position; if (P.isInterleavedBufferAttribute) return; M.multiplyMatrices(J, m.matrixWorld); const MI = M.clone().invert(), X = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); X[i * 3] = v.x; X[i * 3 + 1] = v.y; X[i * 3 + 2] = v.z; bod(v); v.applyMatrix4(MI); P.setXYZ(i, v.x, v.y, v.z); }
    if (trh) { // diery v plachte: trojuholníky plachty (veľké a takmer vodorovné) v škvrnách šumu sa stratia, rúrky ostanú
      const I = g.index, n = I ? I.count : P.count, ix = (k) => (I ? I.getX(k) : k), o = (i, t) => t.set(X[i * 3], X[i * 3 + 1], X[i * 3 + 2]);
      for (let k = 0; k + 2 < n; k += 3) { const a = ix(k), b = ix(k + 1), d = ix(k + 2); o(a, A); o(b, B); o(d, C); if (A.y < -0.35) continue; const e1 = A.distanceTo(B), e2 = B.distanceTo(C), e3 = C.distanceTo(A); if (Math.min(e1, e2, e3) < 0.07) continue; v.subVectors(B, A).cross(C.clone().sub(A)).normalize(); if (Math.abs(v.y) < 0.55) continue;
        const cx = (A.x + B.x + C.x) / 3, cz = (A.z + B.z + C.z) / 3, str = boky.find((q) => q.b * cx > 0), prah = 1 - trh * (str ? 0.62 : 0.3); if (sumH(cx * 0.8 + 11, cz * 1.5 + 5, s) * (0.75 + 0.25 * sumH(cx * 4, cz * 4, s + 1)) < prah * 0.72) continue;
        if (I) { I.setX(k + 1, a); I.setX(k + 2, a); } else { P.setXYZ(b, P.getX(a), P.getY(a), P.getZ(a)); P.setXYZ(d, P.getX(a), P.getY(a), P.getZ(a)); } }
      if (I) I.needsUpdate = true;
    }
    P.needsUpdate = true; g.computeVertexNormals(); POVODNE.set(m, m.geometry); m.geometry = g;
  });
}
/** rozmery stroja v jeho súradniciach (nos k −z), bez tieňa a priesvitných kotúčov vrtule */
function obrys(mo) {
  const B = new THREE.Box3(), J = new THREE.Matrix4(), v = new THREE.Vector3(), M = new THREE.Matrix4(); mo.G.updateMatrixWorld(true); J.copy(mo.G.matrixWorld).invert(); const siete = [];
  mo.G.traverse((m) => { if (!m.isMesh || !m.visible || !m.geometry || !m.geometry.attributes.position || m.geometry.attributes.position.isInterleavedBufferAttribute || (m.material && m.material.transparent && m.material.depthWrite === false)) return; let p = m.parent, vid = true; while (p && p !== mo.G) { if (!p.visible) vid = false; p = p.parent; } if (!vid) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); M.multiplyMatrices(J, m.matrixWorld); const b = m.geometry.boundingBox.clone().applyMatrix4(M); if (b.getSize(v).length() > 60) return; B.union(b); siete.push(m); });
  return { B, siete, J };
}
/**
 * Poškodí stroj s trupom (lietadlo, vetroň, vrtuľník): rozbitý nos, zlomené krídlo, zložený podvozok, pokrčený chvost. Miesta berie z obrysu modelu, preto funguje pre každý model s nosom k −z.
 * Mení kópie sietí v celom mo.G, oprav(mo) ich vráti.
 */
export function zlomTrup(mo, res, s = 1) {
  const { B, siete, J } = obrys(mo); if (B.isEmpty()) return null; const c = res.casti, dl = B.max.z - B.min.z, vy = B.max.y - B.min.y, M = new THREE.Matrix4(), v = new THREE.Vector3(), ch = nahoda(s, 5) > 0.5 ? 1 : -1;
  const boky = [[-1, Math.max(c.lave || 0, c.rotor || 0), -B.min.x], [1, Math.max(c.prave || 0, (c.rotor || 0) * 0.8), B.max.x]] /* vrtuľník: listy rotora sa ohnú ako krídla */.filter((q) => q[1] >= 0.18 && q[2] > 1.5).map(([b, d, pol]) => ({ b, d, x0: pol * (0.85 - 0.55 * d), fi: (0.22 + 0.9 * d) * (nahoda(s, b + 3) > 0.4 ? 1 : -0.5), zad: 0.45 * d })), nos = Math.max(c.nos || 0, (c.vrtula || 0) * 0.6), pod = c.podvozok || 0, chv = c.chvost || 0, yp = B.min.y + 0.34 * vy;
  const bod = (p) => {
    let { x, y, z } = p; const n = sumH(x * 1.5 + 3, z * 1.7, s) - 0.5, n2 = sumH(y * 2.1, z * 1.9 + 7, s + 4) - 0.5;
    if (nos >= 0.18) { const w = hl(1 - (z - B.min.z) / (0.3 * dl)) * nos; z += w * dl * 0.16 * (0.7 + n); y -= w * vy * 0.18 * (0.5 + n2); x += w * n2 * 0.5; }
    if (chv >= 0.18) { const w = hl((z - (B.max.z - 0.32 * dl)) / (0.32 * dl)) * chv; x += w * dl * 0.09 * ch * (1 + n); y -= w * vy * 0.22; z -= w * 0.3; }
    for (const q of boky) { const u = q.b * x - q.x0; if (u <= 0) continue; const k = Math.cos(q.fi), e = Math.sin(q.fi); x = q.b * (q.x0 + u * k); y += u * e + u * n * 0.1 * q.d; z += u * q.zad; }
    if (pod >= 0.18 && y < yp) y += (yp - y) * Math.min(0.9, pod * 1.1) * (0.8 + 0.4 * n2);
    p.set(x, y, z);
  };
  for (const m of siete) { if (POVODNE.has(m)) continue; const g = m.geometry.clone(), P = g.attributes.position; M.multiplyMatrices(J, m.matrixWorld); const MI = M.clone().invert(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); bod(v); v.applyMatrix4(MI); P.setXYZ(i, v.x, v.y, v.z); } P.needsUpdate = true; g.computeVertexNormals(); POVODNE.set(m, m.geometry); m.geometry = g; }
  const o = []; for (const x of [B.min.x, B.max.x]) for (const y of [B.min.y, B.max.y]) for (const z of [B.min.z, B.max.z]) o.push([x * 0.8, y, z]); return o;
}
/** vráti pôvodný tvar krídla alebo trupu */
export function oprav(mo) { for (const k of [mo.kr, mo.G]) if (k && k.traverse) k.traverse((m) => { const g = POVODNE.get(m); if (g) { m.geometry.dispose(); m.geometry = g; POVODNE.delete(m); } }); }
const TRUP = { lietadlo: 1, vetron: 1, vrtulnik: 1 }, MENO = { zaves: 'Rogalo', motor: 'Rogalo', vetron: 'Vetroň', lietadlo: 'Lietadlo', vrtulnik: 'Vrtuľník', padak: 'Padák' };
/** druh stroja pre výpočet škody */
export const typStroja = (J) => (J.stroj === 'padak' ? 'padak' : TRUP[J.mo && J.mo.trieda] ? J.mo.trieda : J.mo && J.mo.trieda === 'motor' ? 'motor' : J.nazov ? 'zaves' : 'motor');

// ---------------------------------------------------------------- trosky, prach, stopa
let TEX = null; const GEO = {}, VRAKY = [];
const tex = () => { if (TEX) return TEX; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,.8)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return (TEX = new THREE.CanvasTexture(c)); };
/** kúsky rúrok, útržky plachty, lístie alebo voda, ktoré odletia z miesta nárazu a ostanú ležať */
class Trosky {
  constructor(scene) { this.G = new THREE.Group(); this.K = []; this.D = []; scene.add(this.G); this.scene = scene; }
  kus(druh, P, V, farba) {
    const g = (GEO[druh] ||= druh === 'rura' ? new THREE.CylinderGeometry(0.02, 0.02, 0.7, 5) : new THREE.PlaneGeometry(druh === 'list' ? 0.09 : 0.24, druh === 'list' ? 0.06 : 0.17)), m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: farba, side: THREE.DoubleSide }));
    m.position.copy(P); m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); this.G.add(m); this.K.push({ m, v: V, w: [(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9], odpor: druh === 'rura' ? 0.2 : druh === 'list' ? 3.5 : 2.2, lezi: 0 });
  }
  oblak(P, farba, n, sila) { for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(), color: farba, transparent: true, depthWrite: false, opacity: 0 })); s.position.set(P.x + (Math.random() - 0.5) * 2, P.y + 0.3, P.z + (Math.random() - 0.5) * 2); this.G.add(s); this.D.push({ s, t: -i * 0.04, zit: 1.4 + Math.random() * 1.2, v: [(Math.random() - 0.5) * 2.5, 0.8 + Math.random() * 1.6 * sila, (Math.random() - 0.5) * 2.5], r: 0.8 + sila * 1.6 }); } }
  krok(dt, zem) {
    for (const k of this.K) { if (k.lezi) continue; const p = k.m.position, v = k.v, o = Math.exp(-k.odpor * dt); v.x *= o; v.z *= o; v.y = v.y * o - 9.81 * dt * (k.odpor > 2 ? 0.35 : 1); p.addScaledVector(v, dt); k.m.rotation.x += k.w[0] * dt; k.m.rotation.y += k.w[1] * dt; k.m.rotation.z += k.w[2] * dt; const g = zem(p.x, p.z); if (g !== null && p.y <= g + 0.04) { p.y = g + 0.04; k.lezi = 1; k.m.rotation.set(Math.PI / 2, 0, k.m.rotation.z); } }
    for (const d of this.D) { d.t += dt; const f = d.t / d.zit; if (f < 0) continue; d.s.visible = f < 1; if (f >= 1) continue; d.s.position.x += d.v[0] * dt; d.s.position.y += d.v[1] * dt * (1 - f); d.s.position.z += d.v[2] * dt; d.s.scale.setScalar(d.r * (0.6 + f * 2.2)); d.s.material.opacity = Math.min(1, f * 6) * (1 - f) * 0.4; }
  }
  /** ryha v tráve pozdĺž dráhy šmyku; body = [[x, y, z]] */
  stopa(body) {
    if (body.length < 2) return; const p = [], I = []; body.forEach((b, i) => { const a = body[Math.max(0, i - 1)], e = body[Math.min(body.length - 1, i + 1)], dx = e[0] - a[0], dz = e[2] - a[2], l = Math.hypot(dx, dz) || 1, w = 0.28 + 0.22 * Math.sin(i * 1.3) ** 2; p.push(b[0] - dz / l * w, b[1] + 0.07, b[2] + dx / l * w, b[0] + dz / l * w, b[1] + 0.07, b[2] - dx / l * w); if (i) { const k = i * 2; I.push(k - 2, k - 1, k, k, k - 1, k + 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0x4a3a26, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); m.renderOrder = 1; this.G.add(m); this.ryha = m;
  }
  uprac() { this.scene.remove(this.G); this.G.traverse((o) => { if (o.material) o.material.dispose(); if (o === this.ryha) o.geometry.dispose(); }); }
}
/** vraky po haváriách ostanú chvíľu ležať; naraz najviac dva, najstarší zmizne */
function nechaj(tr, vrak, scene, kod) { const z = { tr, vrak, kod, t: setTimeout(() => zmaz(z, scene), 300000) }; VRAKY.push(z); while (VRAKY.length > 2) zmaz(VRAKY[0], scene); }
function zmaz(z, scene) { const i = VRAKY.indexOf(z); if (i < 0) return; VRAKY.splice(i, 1); clearTimeout(z.t); z.tr.uprac(); if (z.vrak) { scene.remove(z.vrak); z.vrak.traverse((o) => { if (o.userData.hvG && o.geometry) o.geometry.dispose(); }); } }
export const pocetVrakov = () => VRAKY.length;

/** záložný padák: okrúhly vrchlík so šnúrami nad pilotom */
function zalozny() {
  const g = new THREE.SphereGeometry(3.1, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.42), G = new THREE.Group(), v = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xf2f0e6, side: THREE.DoubleSide })); v.position.y = 5.4; G.add(v); const p = [];
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = 3.1 * Math.sin(Math.PI * 0.42); p.push(0, 1.6, 0, Math.cos(a) * r, 5.4 + 3.1 * Math.cos(Math.PI * 0.42), Math.sin(a) * r); } const l = new THREE.BufferGeometry(); l.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.add(new THREE.LineSegments(l, new THREE.LineBasicMaterial({ color: 0x8a8d90 }))); G.traverse((o) => { o.userData.hvG = 1; }); return G;
}

// ---------------------------------------------------------------- priebeh havárie
const ROHY = [[0, 1.95, -1.55], [5, 2.07, 1.15], [-5, 2.07, 1.15], [0, 2.07, 1.05], [0.7, 0.4, -0.12], [-0.7, 0.4, -0.12], [0, 0, 0]];
export class Havaria {
  /** J = let (Let alebo LetZ), co = prekážka, res = výsledok narazLietadla, o = { kam: text kam ho odvezú, hangar: má vlastný stroj, ostane: po tvrdom pristátí let pokračuje na zemi } */
  constructor(J, co, res, o = {}) {
    const T = J.T, { scene } = J.h, s = o.s ?? (Math.round(T.x * 10) * 31 + Math.round(T.z * 10)) % 9973; Object.assign(this, { J, co, res, o, t: 0, tk: 0, ep: 0, er: 0, ea: 0, ey: 0, body: [], s });
    this.v = new THREE.Vector3(-Math.sin(T.a) * T.v, J.vz || 0, -Math.cos(T.a) * T.v); this.rych = this.v.length(); this.strana = res.miesto === 'lave' ? -1 : res.miesto === 'prave' ? 1 : nahoda(s, 2) > 0.5 ? 1 : -1; this.tr = new Trosky(scene);
    const g = J.zem(T.x, T.z), H = g === null ? 0 : T.y - g; this.rezim = co === 'strom' || co === 'les' ? 'strom' : co === 'voda' ? 'voda' : co === 'dom' ? 'pad' : co === 'rogalo' ? (H > 35 ? 'padak' : 'pad') : 'zem';
    if (this.rezim === 'strom') { let n = null; for (const q of J.stromy(T.x, T.z, 16)) { const d = Math.hypot(q.x - T.x, q.z - T.z); if (!n || d < n.d) n = { d, q }; } this.ciel = n ? [n.q.x, Math.max((g ?? T.y) + 2.5, n.q.vrch - Math.max(1.6, (n.q.vrch - (g ?? T.y)) * 0.28)), n.q.z] : [T.x, Math.max(T.y, (g ?? T.y) + 4), T.z]; if (n) this.strana = ((n.q.x - T.x) * Math.cos(T.a) - (n.q.z - T.z) * Math.sin(T.a)) > 0 ? 1 : -1; }
    if (this.rezim === 'pad' && co === 'dom') { this.v.x *= -0.12; this.v.z *= -0.12; this.v.y = Math.min(0, this.v.y); }
    if (this.rezim === 'padak') { this.zal = zalozny(); this.zal.scale.setScalar(0.05); scene.add(this.zal); }
    J.hv = this; J.naraz = co; J.skoda = res.sk; J.let = 0; J.pristal = 0; if (J.T) J.T.ot = 0; /* rotor vrtuľníka dobehne a zastane */ if (!o.ostane && !o.cudzi) { J.tret = 1; J.caka = 1; /* počas havárie sa nedá vystúpiť ani riadiť, panel je skrytý */ J.h.volby.ukaz('auto', null); } T.v = 0; T.brucho = 0; J.vz = 0; if (!o.ticho) this.zvuk(res.sila); this.typ = res.typ || 'zaves'; this.rohy = ROHY; if (this.typ === 'padak') { this.pk = T.pk || (T.pk = { n: 1, f: 1, k: 0, tah: 0, sklon: 0 }); Object.assign(this.pk, { n: 1, f: 1, tah: 0 }); } /* padák nemá čo zlomiť, plachta spadne */ else if (TRUP[this.typ]) this.rohy = zlomTrup(J.mo, res, s) || ROHY; else zlom(J.mo, res, s); this.vyhod(res.sila);
  }
  zvuk(sila) { const { snd } = this.J.h; try { if (this.co === 'voda' || this.rezim === 'strom') snd.hit(0.3 + sila * 0.3, this.co === 'voda' ? 140 : 90); else zvukNarazu(snd, 0.25 + sila * 0.45, {}); } catch { try { snd.hit(0.4, 70); } catch { /* bez zvuku */ } } }
  vyhod(sila) {
    const T = this.J.T, mo = this.J.mo, P = new THREE.Vector3(T.x, T.y + 1.6, T.z), n = Math.round((MOBIL ? 5 : 12) * (0.4 + sila)), far = mo.farba || 0xd8362a, V = () => new THREE.Vector3(this.v.x * 0.45 + (Math.random() - 0.5) * 6, 1.5 + Math.random() * 4 * sila, this.v.z * 0.45 + (Math.random() - 0.5) * 6);
    if (this.co === 'voda') return this.tr.oblak(P.setY(T.y), 0xffffff, MOBIL ? 6 : 14, 1.4); if (this.rezim === 'strom') for (let i = 0; i < (MOBIL ? 10 : 26); i++) this.tr.kus('list', P.clone().add(new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 2, (Math.random() - 0.5) * 4)), V().multiplyScalar(0.4), nahoda(i, 4) > 0.5 ? 0x3f6b2a : 0x5c7d2e);
    if (this.res.casti.plachta >= 0.25 || (TRUP[this.res.typ] && this.res.stupen >= 2)) for (let i = 0; i < n; i++) this.tr.kus('latka', P, V(), i % 3 ? 0xf3f2ea : far); if (this.res.stupen >= 2 && this.res.typ !== 'padak') for (let i = 0; i < Math.ceil(n / 3); i++) this.tr.kus('rura', P, V(), 0xb9bec3); if (this.rezim === 'zem' || this.rezim === 'pad') this.tr.oblak(P.setY(T.y), 0xb7a27c, MOBIL ? 4 : 9, sila);
  }
  /** pohyb rogala počas havárie, volá ho let namiesto letu; g = zem pod ním */
  krok(dt, g) {
    const J = this.J, T = J.T, v = this.v, sila = this.res.sila, k = (c, r) => c * (1 - Math.exp(-dt * r)), zem = (x, z) => J.zem(x, z); this.t += dt; g = g ?? T.y; let stoji = false;
    if (this.rezim === 'zem') {
      const s = Math.hypot(v.x, v.z), n = Math.max(0, s - (10 + 9 * sila) * dt), q = s > 0.01 ? n / s : 0; v.x *= q; v.z *= q; T.x += v.x * dt; T.z += v.z * dt; T.y = zem(T.x, T.z) ?? g; if (n > 0.5 && (!this.body.length || Math.hypot(T.x - this.bx, T.z - this.bz) > 0.45)) { this.bx = T.x; this.bz = T.z; this.body.push([T.x, T.y, T.z]); }
      const nos = this.res.miesto === 'nos' || this.res.miesto === 'hrazda', trup = TRUP[this.typ], cp = nos ? (sila > (trup ? 0.93 : 0.78) && n < 0.3 ? -2.95 : trup ? -0.3 - 0.5 * sila : -0.45 - sila) : -0.2, /* lietadlo ostane stáť na nose s chvostom hore, na chrbát sa prevráti len pri najťažšom náraze */ cr = nos ? 0.12 * this.strana : this.strana * (0.35 + 0.4 * sila); this.ep += k(cp - this.ep, nos ? 7 : 4); this.er += k(cr - this.er, 5); if (!nos) this.ea += -this.strana * n * 0.3 * dt; stoji = n < 0.15;
    } else if (this.rezim === 'strom') {
      const c = this.ciel; T.x += k(c[0] - T.x, 5); T.y += k(c[1] - T.y, 5); T.z += k(c[2] - T.z, 5); const kyv = Math.exp(-this.t / 2.2) * Math.sin(this.t * 2.1); this.ep += k(-0.5 - this.ep, 4); this.er = this.strana * (0.62 + 0.16 * kyv) * Math.min(1, this.t * 3); this.ea += k(this.strana * -0.5 - this.ea, 2); stoji = this.t > 1.2;
      if (this.t < 2 && (this.tl = (this.tl || 0) + dt) > 0.12) { this.tl = 0; this.tr.kus('list', new THREE.Vector3(T.x + (Math.random() - 0.5) * 5, T.y + 1 + Math.random() * 2, T.z + (Math.random() - 0.5) * 5), new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5), 0x4b6f2b); }
    } else if (this.rezim === 'voda') {
      const o = Math.exp(-dt * 3.5); v.x *= o; v.z *= o; T.x += v.x * dt; T.z += v.z * dt; T.y += k(g - 0.35 - T.y, 2.5); this.ep += k(-0.22 - this.ep, 3); this.er += k(this.strana * 0.1 - this.er, 3); stoji = this.t > 1.5;
    } else if (this.rezim === 'padak') {
      const o = hl(this.t / 1.3); this.zal.scale.setScalar(0.05 + 0.95 * o); v.y += k(-5.2 - v.y, 0.8 + 2 * o); v.x *= Math.exp(-dt * 1.2); v.z *= Math.exp(-dt * 1.2); T.x += v.x * dt; T.y += v.y * dt; T.z += v.z * dt; this.er += k(this.strana * 0.55 - this.er, 2); this.ep += k(-0.5 - this.ep, 2); this.ea += dt * 0.9 * (1 - o * 0.5); this.zal.position.set(T.x, T.y + 0.6, T.z); this.zal.rotation.set(0.1 * Math.sin(this.t * 1.3), 0, 0.1 * Math.cos(this.t * 1.1));
      if (T.y <= g + 0.1) { T.y = g; this.rezim = 'zem'; v.y = 0; this.zal.visible = false; this.tr.oblak(new THREE.Vector3(T.x, g, T.z), 0xb7a27c, 4, 0.4); J.h.snd.hit(0.25, 80); } else if (this.t > 7.5) stoji = true; // z veľkej výšky sa nečaká až na zem
    } else { // pád k zemi po náraze do steny alebo po zrážke nízko nad zemou
      v.y -= 9.81 * dt; T.x += v.x * dt; T.y += v.y * dt; T.z += v.z * dt; this.ep += k(-1.1 - this.ep, 3); this.er += k(this.strana * 0.4 - this.er, 3); const z = zem(T.x, T.z) ?? g; if (T.y <= z) { T.y = z; this.rezim = 'zem'; v.y = 0; this.tr.oblak(new THREE.Vector3(T.x, z, T.z), 0xb7a27c, MOBIL ? 3 : 7, 0.8); this.zvuk(0.4); }
    }
    if (this.typ === 'padak') { const S = this.pk, na = this.rezim === 'strom' ? [0.55, 0.35, this.strana] : this.rezim === 'padak' ? [0.8, 0.15, this.strana * 0.6] : [0.04, 0.05, this.strana * 0.9], q = Math.min(1, dt * (this.rezim === 'zem' ? 2.2 : 3)); S.n += (na[0] - S.n) * q; S.f += (na[1] - S.f) * q; S.k = (S.k || 0) + (na[2] - (S.k || 0)) * q; this.ep *= 0.2; this.er *= 0.25; this.ea = 0; } // plachta bez tlaku spadne za pilota alebo ostane visieť na konároch
    this.tr.krok(dt, zem); if (stoji) this.tk += dt; else this.tk = 0; if (this.tk > (this.o.ostane ? 0.2 : 2.4) && !this.hot) { if (this.o.cudzi) { this.hot = 1; this.tr.stopa(this.body); } else this.koniec(); }
  }
  /** po vykreslení modelu pridá prevrátenie a položí najnižší bod krídla na zem */
  poloz() {
    const G = this.J.mo.G, zemou = this.rezim === 'zem' || this.rezim === 'voda'; G.rotation.x += this.ep; G.rotation.z -= this.er; G.rotation.y += this.ea; if (this.J.mo.tien) this.J.mo.tien.visible = false; if (!zemou) return; G.updateMatrix(); let m = 0; const q = new THREE.Vector3(), e = new THREE.Euler(G.rotation.x, G.rotation.y, G.rotation.z, G.rotation.order); for (const r of this.typ === 'padak' ? [] : this.rohy) m = Math.min(m, q.set(...r).applyEuler(e).y); G.position.y -= m * 0.92;
  }
  /** let sa skončil skôr, než havária dobehla (hráč sa vrátil tlačidlom) */
  zrus() { if (this.hot) return; this.hot = 1; this.J.caka = 0; const { scene } = this.J.h; this.tr.uprac(); if (this.zal) scene.remove(this.zal); oprav(this.J.mo); }
  text() { const r = this.res, sk = opisSkod(r), o = this.o, kto = KTO[this.co] || 'záchranári ťa ošetrili'; return `${this.rezim0 === 'padak' ? 'Zrazil si sa s iným rogalom a hodil si záložný padák' : PRECO[this.co]}. ${sk.length ? sk[0][0].toUpperCase() + sk.join(', ').slice(1) + '. ' : ''}${PILOT[r.pilot]}${r.pilot === 'mrtvy' ? ` Rýchlosť pri náraze bola ${Math.round(this.rych * 3.6)} km/h. ${o.kam ? `Vraciaš sa späť ${o.kam} a začínaš znova.` : 'Začínaš znova.'}` : o.kam ? ` ${kto[0].toUpperCase() + kto.slice(1)} a odviezli späť ${o.kam}.` : ''}${o.hangar && r.stupen ? ` ${MENO[this.typ] || 'Stroj'} treba opraviť v hangári.` : ''}`; }
  koniec() {
    const J = this.J, { scene } = J.h; this.hot = 1; this.tr.stopa(this.body); if (this.o.ostane) { J.hv = null; J.pristal = 1; nechaj(this.tr, null, scene); return; }
    this.odloz(); J.caka = 0; J.spat(this.text(), 'bad');
  }
  /** vrak bez pilota ostane ležať na mieste, pilota odvezú */
  odloz() {
    const J = this.J, { scene } = J.h; let vrak = null; const zdroj = this.typ === 'padak' ? null : TRUP[this.typ] ? J.mo.G : J.mo.kr; try { if (!zdroj) throw 0; J.mo.G.updateMatrixWorld(true); vrak = new THREE.Group(); zdroj.traverse((m) => { if (!m.isMesh || !m.visible || !m.geometry || m.isSkinnedMesh || m.isInstancedMesh || (m.material && m.material.transparent && m.material.depthWrite === false)) return; let p = m.parent; while (p && p !== zdroj) { if (!p.visible) return; p = p.parent; } const k = new THREE.Mesh(m.geometry.clone(), m.material); k.userData = { hvG: 1 }; k.matrixAutoUpdate = false; k.matrix.copy(m.matrixWorld); vrak.add(k); }); /* len siete v polohe, v akej ležia: kopírovanie celého modelu by ťahalo aj jeho údaje */ scene.add(vrak); } catch { vrak = null; }
    if (this.zal) { scene.remove(this.zal); this.zal.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); } oprav(J.mo); nechaj(this.tr, vrak, scene, this.kodC);
  }
}

/** kam pilota odvezú a či má vlastný stroj */
const okolo = (J, kam) => ({ kam: J.V || J.druh === 'vetron' ? 'na letisko' : kam, /* vlek štartuje z letiska, nie z kopca */ hangar: !!(J.h.rogalo && J.h.rogalo()) });
/** údaje o náraze pre ostatných hráčov: z rovnakých čísel si každý vypočíta rovnakú škodu aj tvar vraku */
const kod = (J, co, q, s, ost) => { J.hvKod = [co, Math.round(q.v * 10), Math.round(q.vz * 10), Math.round(q.r * 100), (q.kolesa ? 1 : 0) | (ost ? 2 : 0) | (q.pristatie ? 4 : 0) | (q.brzda ? 8 : 0), Math.max(0, TYPY.indexOf(q.typ)), s].join(','); J.hvDo = J.cas + 6; };
/** kód havárie do polohy posielanej ostatným, alebo nič */
export const preOstatnych = (J) => (J && J.hvKod && (J.hv || J.cas < J.hvDo) ? J.hvKod : null);
/**
 * Havária rogala iného hráča: g = { T, M (model), hv }, k = kód z jeho polohy alebo nič, z = zem pod ním. Volá sa po vykreslení jeho modelu.
 * h = { scene, snd, land, center }. Kým kód chodí, krídlo leží zlomené na mieste nárazu, potom po ňom ostane vrak.
 */
export function cudzia(h, g, k, dt, z) {
  try {
    if (!k) { if (g.hv) { if (!g.hv.hot) g.hv.zrus(); else g.hv.odloz(); g.hv = null; g.hvK = ''; } return; }
    if (g.hvK !== k) { if (g.hv) g.hv.zrus(); for (const w of VRAKY.filter((w) => w.kod === k)) zmaz(w, h.scene); /* pilot zmizol a vrátil sa s tou istou haváriou: starý vrak preč, inak by ležali dva */ const a = String(k).split(','), n = a.slice(1).map(Number); if (!PRECO[a[0]] || n.length !== 6 || n.some((x) => !Number.isFinite(x))) return; g.hvK = k; const T = g.T, zem = (x, y) => { const m = h.land.at(x, y); return m ? m[0] : null; }, J = { T, mo: g.M, h, vz: n[1] / 10, zem, stromy: () => [], cas: 0 }; T.v = n[0] / 10;
      const res = narazLietadla({ co: a[0], v: n[0] / 10, vz: n[1] / 10, r: n[2] / 100, kolesa: !!(n[3] & 1), pristatie: !!(n[3] & 4), brzda: !!(n[3] & 8), typ: TYPY[n[4]] || 'zaves', s: n[5] }); J.stroj = TYPY[n[4]] === 'padak' ? 'padak' : ''; g.hv = new Havaria(J, a[0], res, { cudzi: 1, ostane: n[3] & 2 ? 1 : 0, s: n[5], ticho: Math.hypot(T.x - h.center.x, T.z - h.center.z) > 400 }); g.hv.kodC = k; }
    if (!g.hv.hot) g.hv.krok(dt, z); else g.hv.tr.krok(dt, () => null); g.hv.poloz();
  } catch (e) { console.warn('cudzia havária', e); g.hv = null; }
}
/** začne haváriu namiesto okamžitého návratu; vráti false, keď sa nedá (vtedy platí pôvodné núdzové pristátie) */
export function havaria(J, co, kam) {
  try { if (J.hv) return true; const T = J.T, pv = J.protiVetru ? Math.max(0, J.protiVetru(0)) : 0, q = { co, v: Math.max(0, T.v - pv), vz: J.vz || 0, r: T.r || 0, kolesa: !J.nazov, typ: typStroja(J), s: Math.abs(Math.round(T.x + T.z)) % 9973 }, res = narazLietadla(q); kod(J, co, q, q.s, 0); const h = new Havaria(J, co, res, { ...okolo(J, kam), s: q.s }); h.rezim0 = h.rezim; return true; } catch (e) { console.warn('havária', e); J.hv = null; return false; }
}
/** dotyk so zemou pri pristátí: mäkké pristátie nič, tvrdé ohne rúrky a let sa skončí na zemi, veľmi tvrdé je havária. f = hrazda (−1 = odtlačená). Vráti true, keď sa začala havária. */
export function tvrde(J, f, kam) {
  try {
    const T = J.T, pv = J.protiVetru ? Math.max(0, J.protiVetru(0)) : 0, q = { co: 'zem', pristatie: true, v: Math.max(0, T.v - pv), vz: J.vz || 0, r: T.r || 0, brzda: f < -0.2, kolesa: !!J.kol || !J.nazov, typ: typStroja(J), s: Math.abs(Math.round(T.x + T.z)) % 9973 }, res = narazLietadla(q); if (!res.stupen) return false; const o = { ...okolo(J, kam), s: q.s }; kod(J, 'zem', q, q.s, res.stupen < 2);
    if (res.stupen >= 2) { new Havaria(J, 'zem', res, o).rezim0 = 'zem'; return true; }
    const h = new Havaria(J, 'zem', res, { ...o, ostane: 1 }), sk = opisSkod(res); h.rezim0 = 'zem'; J.naraz = ''; J.h.toast(`Tvrdé pristátie! ${sk.length ? sk[0][0].toUpperCase() + sk.join(', ').slice(1) + '.' : `${MENO[q.typ] || 'Rogalo'} to ${q.typ === 'padak' ? 'vydržal' : q.typ === 'vetron' || q.typ === 'vrtulnik' ? 'vydržal' : 'vydržalo'}, ale ${q.typ === 'padak' || q.typ === 'vetron' || q.typ === 'vrtulnik' ? 'dostal' : 'dostalo'} zabrať.`}${o.hangar ? ' Pred ďalším letom ho daj opraviť v hangári.' : ''}`, 'bad'); return true;
  } catch (e) { console.warn('tvrdé pristátie', e); J.hv = null; return false; }
}
