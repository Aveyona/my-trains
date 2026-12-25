// Ľudia vo vlaku: sediaci a stojaci cestujúci (jedna sieť na vozeň) a pohyblivá postava sprievodcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';

const PLET = [0xe8b896, 0xdca683, 0xf0c6a6, 0xc98f6a, 0xe3b08c, 0xa8714d], VLASY = [0x2a1c14, 0x4a3020, 0x6b4a2c, 0xb08a50, 0x16120f, 0x9a9690, 0x7a3a1c], HORE = [0x2f4a6b, 0x8c2f2f, 0x3f5f45, 0xc9c3b4, 0x44403c, 0xb77a34, 0x6a4a72, 0x2a7a86, 0xd9d6cf, 0x7a2f4a, 0x54606a], DOLE = [0x24304a, 0x2b2b2e, 0x4c4238, 0x3a4a63, 0x6b6456];
const BOD = [0x7a2a24, 0x2c4f70, 0x37553a, 0x33302e, 0x8a6a3a];
export const nahoda = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const SP = new THREE.SphereGeometry(1, 12, 9), LO = new THREE.SphereGeometry(1, 7, 5);
const gula = (b, M, x, y, z, rx, ry, rz, c, lo) => b.geo(lo ? LO : SP, c, new THREE.Matrix4().makeScale(rx, ry, rz).setPosition(x, y, z).premultiply(M));
const tyc = (b, M, p, q, r1, r2, c, seg = 8) => { const A = new THREE.Vector3(...p), B = new THREE.Vector3(...q), d = B.clone().sub(A), l = d.length(); b.geo(new THREE.CylinderGeometry(r2, r1, l, seg, 1), c, new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)).premultiply(M)); };
const kv = (b, M, x, y, z, w, h, d, c, rx = 0) => b.geo(new THREE.BoxGeometry(w, h, d), c, new THREE.Matrix4().makeRotationX(rx).setPosition(x, y, z).premultiply(M));

/** hlava s krkom v bode (0, y, z), pohľad smerom −z */
function hlava(b, M, y, z, o) {
  tyc(b, M, [0, y - 0.13, z + 0.01], [0, y - 0.02, z], 0.052, 0.048, o.plet); gula(b, M, 0, y + 0.075, z - 0.005, 0.078, 0.108, 0.094, o.plet); gula(b, M, 0, y + 0.065, z - 0.1, 0.013, 0.021, 0.017, o.plet, 1);
  for (const s of [-1, 1]) { gula(b, M, s * 0.03, y + 0.09, z - 0.09, 0.012, 0.0085, 0.008, 0xf4f1ea, 1); gula(b, M, s * 0.03, y + 0.09, z - 0.0965, 0.0055, 0.0062, 0.004, 0x2a1d14, 1); kv(b, M, s * 0.031, y + 0.108, z - 0.092, 0.027, 0.005, 0.008, o.vlasy); gula(b, M, s * 0.078, y + 0.075, z + 0.005, 0.011, 0.026, 0.016, o.plet, 1); }
  kv(b, M, 0, y + 0.024, z - 0.089, 0.036, 0.007, 0.008, o.zena ? 0xb0453f : 0x9c5a4a);
  if (o.ciapka) { b.geo(new THREE.CylinderGeometry(0.118, 0.092, 0.06, 18), o.ciapka, new THREE.Matrix4().makeRotationX(0.06).setPosition(0, y + 0.165, z).premultiply(M)); tyc(b, M, [0, y + 0.128, z], [0, y + 0.145, z], 0.094, 0.094, 0xa81c1c, 18); kv(b, M, 0, y + 0.125, z - 0.115, 0.13, 0.008, 0.07, 0x121212, 0.25); gula(b, M, 0, y + 0.165, z - 0.1, 0.016, 0.018, 0.008, 0xd9b24a, 1); }
  if (!o.plesaty) { gula(b, M, 0, y + 0.115, z + 0.016, 0.086, o.ciapka ? 0.06 : 0.088, 0.094, o.vlasy); if (o.zena) { gula(b, M, 0, y + 0.02, z + 0.052, 0.082, 0.13, 0.055, o.vlasy); for (const s of [-1, 1]) gula(b, M, s * 0.074, y + 0.03, z + 0.02, 0.022, 0.1, 0.045, o.vlasy, 1); } }
  if (o.okuliare) for (const s of [-1, 1]) { b.geo(new THREE.TorusGeometry(0.019, 0.0028, 5, 14), 0x161616, new THREE.Matrix4().makeTranslation(s * 0.031, y + 0.09, z - 0.103).premultiply(M)); }
  if (o.sluch) for (const s of [-1, 1]) gula(b, M, s * 0.088, y + 0.075, z + 0.005, 0.02, 0.036, 0.032, 0x1b1b1d, 1);
}
const vzhlad = (r) => { const zena = r() < 0.5; return { zena, plet: PLET[r() * PLET.length | 0], vlasy: VLASY[r() * VLASY.length | 0], hore: HORE[r() * HORE.length | 0], dole: DOLE[r() * DOLE.length | 0], topanky: r() < 0.6 ? 0x1c1a19 : 0xd2cfc8, plesaty: !zena && r() < 0.14, okuliare: r() < 0.25, sluch: r() < 0.15, m: 0.93 + r() * 0.13 }; };

/** zbiera cestujúcich jedného vozňa */
export class Ludia {
  constructor(seed) { this.b = new Builder(); this.pa = []; this.r = nahoda(seed); this.n = 0; }
  fix(P, ph) { while (this.pa.length * 3 < this.b.p.length * 4) this.pa.push(P.x, P.y, P.z, ph); }
  /** sediaci: x, z = stred sedadla, F = podlaha, ry = natočenie (0 = pozerá smerom −z), co = činnosť */
  sedi(x, F, z, ry, co) {
    const { b, r } = this, o = vzhlad(r), k = o.m, M = new THREE.Matrix4().makeRotationY(ry + (r() - 0.5) * 0.12).scale(new THREE.Vector3(k, k, k)).setPosition(x, F + 0.47 * (1 - k), z), n = 0.05 + r() * 0.06; co = co || ['nic', 'mobil', 'kniha', 'nic', 'mobil', 'notes', 'kava'][r() * 7 | 0]; this.n++;
    gula(b, M, 0, 0.56, 0.08, 0.175, 0.115, 0.16, o.dole); gula(b, M, 0, 0.77, 0.1 + n * 0.4, 0.165, 0.27, 0.115, o.hore); gula(b, M, 0, 0.95, 0.1 + n, 0.195, 0.1, 0.1, o.hore);
    if (!o.zena && r() < 0.4) { kv(b, M, 0, 0.9, 0.0 + n, 0.07, 0.2, 0.02, 0xe9e6de, 0.12); }
    for (const s of [-1, 1]) { const w = 0.075 + r() * 0.06; tyc(b, M, [s * 0.085, 0.55, 0.03], [s * w * 1.1, 0.55, -0.4], 0.085, 0.062, o.dole, 9); gula(b, M, s * w * 1.1, 0.55, -0.4, 0.063, 0.063, 0.063, o.dole, 1); tyc(b, M, [s * w * 1.1, 0.54, -0.41], [s * w, 0.09, -0.36], 0.058, 0.043, o.dole); gula(b, M, s * w, 0.045, -0.41, 0.045, 0.045, 0.125, o.topanky, 1); }
    const ruky = { nic: [[-0.07, 0.65, -0.17], [0.07, 0.66, -0.19]], mobil: [[-0.09, 0.66, -0.16], [0.06, 0.8, -0.26]], kniha: [[-0.09, 0.76, -0.27], [0.09, 0.76, -0.27]], notes: [[-0.09, 0.68, -0.3], [0.09, 0.68, -0.3]], kava: [[-0.09, 0.65, -0.16], [0.12, 0.83, -0.26]], je: [[-0.13, 0.79, -0.34], [0.13, 0.82, -0.32]] }[co];
    ruky.forEach((h, i) => { const s = i ? 1 : -1, L = [s * 0.235, 0.74, 0.03]; gula(b, M, s * 0.185, 0.955, 0.1 + n, 0.062, 0.062, 0.062, o.hore, 1); tyc(b, M, [s * 0.19, 0.95, 0.1 + n], L, 0.054, 0.045, o.hore); gula(b, M, ...L, 0.046, 0.046, 0.046, o.hore, 1); tyc(b, M, L, h, 0.043, 0.032, o.hore); gula(b, M, ...h, 0.035, 0.028, 0.045, o.plet, 1); });
    if (co === 'mobil') kv(b, M, 0.045, 0.85, -0.28, 0.07, 0.14, 0.009, 0x101114, -0.35); if (co === 'kniha') for (const s of [-1, 1]) kv(b, M, s * 0.065, 0.8, -0.3, 0.125, 0.19, 0.012, s > 0 ? 0xf0ece0 : 0xe6e1d3, -0.6); if (co === 'notes') { kv(b, M, 0, 0.64, -0.32, 0.31, 0.015, 0.21, 0x9a9da1); kv(b, M, 0, 0.745, -0.44, 0.31, 0.2, 0.01, 0x2a2c30, -0.25); } if (co === 'kava') tyc(b, M, [0.11, 0.8, -0.3], [0.11, 0.9, -0.3], 0.028, 0.036, 0xf2efe8, 10); if (co === 'je') { kv(b, M, 0.13, 0.82, -0.4, 0.008, 0.008, 0.16, 0xc9ccd0); kv(b, M, -0.13, 0.79, -0.42, 0.01, 0.008, 0.16, 0xc9ccd0); }
    const P = new THREE.Vector3(0, 1.0, 0.09 + n).applyMatrix4(M); this.fix(P, 0); hlava(b, new THREE.Matrix4().makeRotationX(co === 'nic' ? 0 : -0.22).setPosition(0, 1.11, 0.08 + n).premultiply(M), 0, 0, o); this.fix(P, 1 + r() * 60);
  }
  /** ležiaci pod prikrývkou, hlava pri okne (−x) */
  lezi(x, y, z) { const { b, r } = this, o = vzhlad(r), M = new THREE.Matrix4().setPosition(x, y, z), c = [0x8c2f34, 0x2f4a78, 0x6a6f52, 0x7a6a8a][r() * 4 | 0]; gula(b, M, 0.0, 0.05, 0, 0.62, 0.12, 0.22, c); gula(b, M, 0.45, 0.04, 0, 0.42, 0.09, 0.17, c); gula(b, M, 0.78, 0.07, 0.02, 0.09, 0.12, 0.13, c, 1); tyc(b, M, [-0.62, 0.06, 0], [-0.42, 0.06, 0], 0.07, 0.15, o.hore, 10); const s = r() < 0.5 ? 1 : -1; this.fix(new THREE.Vector3(), 0); hlava(b, new THREE.Matrix4().makeRotationZ(Math.PI / 2).multiply(new THREE.Matrix4().makeRotationY(s > 0 ? Math.PI / 2 : 0.9 * Math.PI)).setPosition(-0.66, 0.1, 0).premultiply(M), 0, 0, { ...o, okuliare: false, sluch: false }); this.fix(new THREE.Vector3(), 0); this.n++; }
  stoji(x, F, z, ry, o2 = {}) { const o = { ...vzhlad(this.r), ...o2 }, M = new THREE.Matrix4().makeRotationY(ry).setPosition(x, F, z), b = this.b; telo(b, M, o); for (const s of [-1, 1]) { noha(b, new THREE.Matrix4().makeTranslation(s * 0.09, 0.88, 0).premultiply(M), o); ruka(b, new THREE.Matrix4().makeRotationX(0.75).setPosition(s * 0.21, 1.41, 0).premultiply(M), o, s); } const P = new THREE.Vector3(0, 1.5, 0).applyMatrix4(M); this.fix(P, 0); hlava(b, M, 1.57, 0, o); this.fix(P, 1 + this.r() * 60); this.n++; }
  build() { const g = this.b.build(); g.setAttribute('pa', new THREE.Float32BufferAttribute(this.pa, 4)); return g; }
}
function telo(b, M, o) { gula(b, M, 0, 0.93, 0, 0.165, 0.13, 0.115, o.dole); tyc(b, M, [0, 0.9, 0], [0, 1.4, 0], 0.15, 0.165, o.hore, 14); gula(b, M, 0, 1.4, 0, 0.2, 0.1, 0.105, o.hore); if (o.uniforma) { kv(b, M, 0, 1.3, -0.145, 0.09, 0.22, 0.03, 0xf0eee8, 0.05); kv(b, M, 0, 1.28, -0.163, 0.035, 0.2, 0.012, 0xa81c1c, 0.05); for (const y of [1.0, 1.08, 1.16]) gula(b, M, 0.02, y, -0.155, 0.011, 0.011, 0.008, 0xd9b24a, 1); kv(b, M, 0.1, 1.31, -0.13, 0.06, 0.018, 0.02, 0xe9e6de); kv(b, M, -0.24, 0.86, 0.02, 0.09, 0.2, 0.26, 0x3a2418); tyc(b, M, [-0.22, 0.95, 0.02], [0.15, 1.46, 0.0], 0.012, 0.012, 0x3a2418, 5); } if (o.zastera) { kv(b, M, 0, 0.9, -0.15, 0.3, 0.55, 0.02, 0xf2f0ea); } }
function noha(b, M, o) { tyc(b, M, [0, 0.02, 0], [0, -0.42, 0], 0.088, 0.062, o.dole, 9); tyc(b, M, [0, -0.42, 0], [0, -0.82, 0.01], 0.062, 0.048, o.dole, 9); gula(b, M, 0, -0.835, -0.045, 0.047, 0.045, 0.13, o.topanky, 1); }
function ruka(b, M, o, s, drzi) { gula(b, M, 0, 0, 0, 0.066, 0.066, 0.066, o.hore, 1); tyc(b, M, [0, 0, 0], [s * 0.03, -0.27, 0.01], 0.056, 0.046, o.hore); tyc(b, M, [s * 0.03, -0.27, 0.01], [s * 0.02, -0.5, drzi ? -0.12 : -0.05], 0.046, 0.034, o.hore); gula(b, M, s * 0.02, -0.55, drzi ? -0.14 : -0.06, 0.034, 0.05, 0.036, o.plet, 1); if (drzi) kv(b, M, s * 0.01, -0.58, -0.2, 0.08, 0.02, 0.16, 0x1d2023); }

/** sprievodca alebo výpravca: samostatná postava s pohyblivými končatinami; vypravka = zelený terč v pravej ruke */
export function sprievodca(mat, o2) {
  const o = { plet: 0xe0ae8a, vlasy: 0x5a4636, hore: 0x1d2b4a, dole: 0x1a2238, topanky: 0x111111, ciapka: 0x1d2b4a, uniforma: 1, ...o2 }, G = new THREE.Group(), T = () => new THREE.Matrix4(), diel = (f, x, y) => { const b = new Builder(); f(b); const g = b.build(); g.setAttribute('pa', new THREE.Float32BufferAttribute(new Float32Array(b.p.length / 3 * 4), 4)); const m = new THREE.Mesh(g, mat); m.position.set(x, y, 0); G.add(m); return m; };
  diel((b) => telo(b, T(), o), 0, 0); const H = diel((b) => hlava(b, T(), 0, 0, o), 0, 1.57), N = [-1, 1].map((s) => diel((b) => noha(b, T(), o), s * 0.09, 0.88)), R = [-1, 1].map((s) => diel((b) => ruka(b, T(), o, s, s > 0 && !o.vypravka), s * 0.215, 1.41));
  if (o.vypravka) { const V = new THREE.Group(), kruh = (r, h, c, e) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), new THREE.MeshLambertMaterial({ color: c, emissive: e, emissiveIntensity: 0.45 })); m.rotation.x = Math.PI / 2; m.position.y = -0.3; return m; }, d = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 8), new THREE.MeshLambertMaterial({ color: 0x6b4a2c })); d.position.y = -0.09; V.add(d, kruh(0.15, 0.012, 0xf4f4ee, 0x55554f), kruh(0.105, 0.02, 0x149a3c, 0x0c8a30)); V.position.set(0.02, -0.56, -0.06); R[1].add(V); }
  /** krok = fáza chôdze, w = 0–1 či ide, t = čas */
  G.userData.hyb = (krok, w, t, zdvih = 0) => { const a = Math.sin(krok) * 0.5 * w; N[0].rotation.x = a; N[1].rotation.x = -a; R[0].rotation.x = -a * 0.8; R[1].rotation.x = 0.75 + a * 0.25 + (1 - w) * 0.35; if (o.vypravka) R[1].rotation.x = -a * 0.8 * (1 - zdvih) + 0.1 + zdvih * 2.75; H.rotation.y = w > 0.5 ? 0 : Math.sin(t * 0.7) * 0.35; H.rotation.x = w > 0.5 ? 0 : -0.15; };
  return G;
}
