// Odstavené súpravy na koľajiskách, ktoré nie sú hneď pri hráčovi. Tie najbližšie sú skutočné vozne (src/spriahlo.js), ostatné sa kreslia hromadne:
// do BLIZKO metrov skutočná skriňa vozňa bez podrobností, ďalej len jednoduché tvary. Celé koľajisko je tak pár kreslení, nech v ňom stojí akokoľvek veľa vozňov.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { vozenDialky } from './vlak.js';

const kocka = (w, h, l, y, z = 0) => new THREE.BoxGeometry(w, h, l).translate(0, y, z), valec = (r, l, y) => new THREE.CylinderGeometry(r, r, l, 8, 1).rotateX(Math.PI / 2).translate(0, y, 0);
/** jednoduché tvary dlhé 1 m, naťahujú sa podľa dĺžky vozidla; výšky sú v metroch nad koľajnicou */
const TVARY = { skrina: () => kocka(2.8, 2.7, 0.94, 2.55), otvoreny: () => kocka(2.8, 1.9, 0.94, 2.15), cisterna: () => valec(1.4, 0.92, 2.6), plosina: () => kocka(2.7, 0.35, 0.96, 1.25), naklad: () => mergeGeometries([kocka(2.7, 0.35, 0.96, 1.25), kocka(2.45, 2.3, 0.9, 2.6)]), rusen: () => mergeGeometries([kocka(2.9, 2.7, 0.94, 2.6), kocka(2.4, 0.3, 0.8, 4.05)]), kapota: () => mergeGeometries([kocka(2.9, 0.5, 0.94, 1.35), kocka(1.9, 1.7, 0.86, 2.4), kocka(2.9, 2.5, 0.17, 2.75, 0.18)]) };
const DRUH = { EAS: 'otvoreny', EAM: 'otvoreny', EAN: 'otvoreny', EAD: 'otvoreny', ES: 'otvoreny', FAL: 'otvoreny', FAN: 'otvoreny', FAC: 'otvoreny', ZAS: 'cisterna', ZAE: 'cisterna', ZAC: 'cisterna', UAC: 'cisterna', SGS: 'naklad', SNP: 'naklad', SPS: 'naklad', LAD: 'naklad', LAA: 'naklad', LAS: 'naklad', RES: 'plosina' }, KAPOTA = new Set(['742', '720', '721', '770', '771', '740', '710', '731', '736']);
const LOKO = { 742: 0xa8322a, 720: 0x8c2f28, 721: 0xa03a2c, 770: 0xa8322a, 771: 0x9c3a2a, 751: 0x9d2f2a, 752: 0x9d2f2a, 754: 0xa33a30, 757: 0xb5302c, 781: 0x9a2b24, 183: 0x35603f, 163: 0x3a5f8a, 363: 0x3a5f8a, 240: 0x37663f, 230: 0x9c3b30, 383: 0xb0b4b8, 131: 0x3f6b46 };
export const BLIZKO = 260;

export class OdstaveneDialka {
  /** h = { scene, net, touch, dlzka(typ) } */
  constructor(h) { this.h = h; this.M = new Map(); this.poz = new Map(); this.kluc = ''; this.G = new THREE.Group(); this.G.name = 'odstavene'; h.scene.add(this.G); this.mat = new THREE.MeshLambertMaterial(); this.tma = new THREE.MeshLambertMaterial({ color: 0x24211f }); this.I = new THREE.Matrix4(); }
  /** miesta vozidiel jednej súpravy: matica, typ, dĺžka; počítajú sa raz, kým sa nenačítajú iné koľaje */
  miesta(q) {
    const { net } = this.h, z = this.poz.get(q[0]); if (z && z.gen === net.gen) return z; const E = net.edges[q[0]]; if (!E) return null;
    const L = q[4].map((v) => this.h.dlzka(v)), l = L.reduce((a, b) => a + b, 0), s0 = Math.max(l / 2 + 1, Math.min(E.len - l / 2 - 1, q[3] / 1e4 * E.len)) + q[2] * l / 2, a = {}, b = {}, e = new THREE.Euler(0, 0, 0, 'YXZ'), V = []; let D = 0;
    for (const [i, v] of q[4].entries()) {
      const n = L[i], bg = n * 0.33, S = (x) => Math.max(0, Math.min(E.len, s0 - q[2] * x)), A = S(D + n / 2 - bg), B = S(D + n / 2 + bg); D += n; net.at(q[0], A, a); net.at(q[0], B, b); a.y = net.y(q[0], A); b.y = net.y(q[0], B);
      e.set(Math.atan2(a.y - b.y, 2 * bg), Math.atan2(-(a.x - b.x), -(a.z - b.z)), 0); V.push({ v, n, m: new THREE.Matrix4().makeRotationFromEuler(e).setPosition((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2) });
    }
    const k = V[0].m.elements, w = V[V.length - 1].m.elements, o = { gen: net.gen, V, a: [k[12], k[14]], b: [w[12], w[14]] }; this.poz.set(q[0], o); return o;
  }
  /** vzdialenosť bodu c od najbližšieho miesta súpravy */
  vzdial(q, c) { const m = this.miesta(q); if (!m) return 1e9; const [x, z] = m.a, u = m.b[0] - x, w = m.b[1] - z, t = Math.max(0, Math.min(1, ((c.x - x) * u + (c.z - z) * w) / (u * u + w * w || 1))); return Math.hypot(x + u * t - c.x, z + w * t - c.z); }
  hromada(k, g, m, n, tien) {
    let o = this.M.get(k); if (!o || o.max < n) { if (o) { this.G.remove(o); o.dispose(); } const max = Math.max(16, Math.ceil(n * 1.4)); o = new THREE.InstancedMesh(g, m, max); o.max = max; o.castShadow = tien; o.receiveShadow = tien; o.raycast = () => {}; this.M.set(k, o); this.G.add(o); } o.count = 0; return o;
  }
  /** nakreslí súpravy Q = [[záznam, vzdialenosť]]; naloz(záznam) = vozne sú plné. Prestavia sa len vtedy, keď sa zoznam zmenil */
  ukaz(Q, naloz) {
    const kl = this.h.net.gen + '|' + Q.map(([q, d]) => q[0] + (d < BLIZKO ? 'b' : '')).join(); if (kl === this.kluc) return; this.kluc = kl; if (this.poz.size > 400) this.poz.clear(); const H = new Map(), daj = (k, g, m, t, M, f) => { let h = H.get(k); if (!h) H.set(k, h = { g, m, t, P: [] }); h.P.push(M, f); }; let novy = 0;
    for (const [q, d] of Q) { const mi = this.miesta(q); if (!mi) continue; const plne = naloz(q); for (const w of mi.V) {
      const loko = /^R\d/.test(w.v), t = loko ? null : vozenDialky(w.v, !novy); if (t ? t.nove : !loko) { novy = 1; this.kluc = ''; } // najviac jeden nový druh naraz, aby hra nesekala
      const dl = this.I.clone().makeScale(1, 1, w.n).premultiply(w.m); if (t && d < BLIZKO) { daj('t' + w.v, t.telo, t.mat, true, w.m, null); if (t.naklad && plne) daj('n' + w.v, t.naklad, t.mat, true, w.m, null); } else {
        const c = w.v.slice(1), k = loko ? (KAPOTA.has(c) ? 'kapota' : 'rusen') : DRUH[w.v] === 'naklad' && !plne ? 'plosina' : DRUH[w.v] || 'skrina'; daj(k, null, this.mat, false, dl, loko ? LOKO[c] || 0x8a3a30 : t ? t.farba : 0x6b5a4c); }
      daj('spodok', null, this.tma, false, dl, null); } }
    for (const [k, h] of H) { const g = h.g || (this['g' + k] || (this['g' + k] = k === 'spodok' ? mergeGeometries([kocka(2.1, 0.75, 0.16, 0.5, -0.33), kocka(2.1, 0.75, 0.16, 0.5, 0.33), kocka(1.9, 0.3, 0.98, 0.98)]) : TVARY[k]())), o = this.hromada(k, g, h.m, h.P.length / 2, h.t), c = new THREE.Color(); for (let i = 0; i < h.P.length; i += 2) { o.setMatrixAt(i / 2, h.P[i]); if (h.P[i + 1] !== null) o.setColorAt(i / 2, c.setHex(h.P[i + 1])); } o.count = h.P.length / 2; o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; o.computeBoundingSphere(); o.visible = true; }
    for (const [k, o] of this.M) if (!H.has(k)) { o.count = 0; o.visible = false; }
  }
}
