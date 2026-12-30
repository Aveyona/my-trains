// Čata v depe: pri oprave robí na vozidle práve tie práce, ktoré si hráč zaplatil. Rovnaká čata je v hale pri stanici aj v Depe v menu.
import * as THREE from 'three';
import { monterky, papier } from './odev.js';
import { Stavbar as Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { efekty } from './efekty.js';

const ruky = (G, a, b, za = 0, zb = 0) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
POZY.umyva = (G, t) => { const s = Math.sin(t * 3.1) * 0.2; ruky(G, 1.75 + s, 2.2 + s, 0.28, Math.sin(t * 1.9) * 0.14 - 0.1); G.rotation.x = -0.05; G.children[1].rotation.x = 0.28; };
POZY.natiera = (G, t) => { ruky(G, 0.15, 1.75 + Math.sin(t * 2.4) * 0.5, 0, -0.06); G.children[1].rotation.x = 0.1 + Math.sin(t * 2.4) * 0.12; };
POZY.svieti = (G, t) => { ruky(G, 0.75, 1.0 + Math.sin(t * 0.9) * 0.2, 0.3, Math.sin(t * 1.2) * 0.25); G.rotation.x = -0.28; G.children[1].rotation.x = -0.15; };

const MODRA = 0x2a4f86, ORANZ = 0xe0701c, REF = 0xe6ee4a, KOV = 0xaeb4b8, TM = 0x1c1f22;
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), sklo = new THREE.MeshLambertMaterial({ color: 0xa8cfe0, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
const prilba = monterky;
const kluc = (b) => b.rod([0, -0.52, -0.02], [0, -0.92, -0.1], 0.017, KOV, 7).box(0, -0.95, -0.11, 0.075, 0.07, 0.03, KOV), kefa = (b) => b.rod([0, -0.45, 0], [0, -2.0, 0], 0.017, 0xb9bec2, 7).box(0, -2.02, 0, 0.42, 0.07, 0.1, 0x2a62a8).box(0, -2.08, 0, 0.4, 0.07, 0.08, 0xe9e2c8), valcek = (b) => b.rod([0, -0.48, 0], [0, -1.25, 0], 0.014, KOV, 6).rod([-0.13, -1.28, 0], [0.13, -1.28, 0], 0.045, 0xc8261c, 10);
const kladivo = (b) => b.rod([0, -0.5, 0], [0, -0.92, 0], 0.016, 0x9a6a3c, 7).box(0, -0.94, 0, 0.06, 0.06, 0.17, 0x55595c), kefaD = (b) => b.rod([0, -0.45, 0], [0, -2.75, 0], 0.017, 0xb9bec2, 7).box(0, -2.77, 0, 0.42, 0.07, 0.1, 0x2a62a8).box(0, -2.83, 0, 0.4, 0.07, 0.08, 0xe9e2c8), baterka = (b) => b.rod([0, -0.55, 0], [0, -0.78, -0.03], 0.024, TM, 8).rod([0, -0.78, -0.03], [0, -0.83, -0.035], 0.034, 0xfff2c0, 9), merak = (b) => b.box(0, -0.6, -0.05, 0.09, 0.05, 0.17, 0xe8b820).box(0, -0.572, -0.08, 0.06, 0.006, 0.06, 0x24302a).rod([0, -0.6, -0.14], [0.05, -0.72, -0.34], 0.008, 0xc42b24, 5);

/** čo robí ktorá práca: [počet ľudí, miesto (u = −1 čelo, 0 stred, 1 koniec pri polovičnej dĺžke; o = od boku), poza, nástroj, chodí popri vozidle] */
const PRACE = [
  [{ u: -0.5, o: 0.45, p: 'klaci', n: kluc, isk: 1 }, { u: 0.52, o: 0.45, p: 'klaci', n: kluc }], [{ u: -0.36, o: 0.42, p: 'klaci', n: kluc }], [{ u: 0.14, o: 0.5, p: 'praca', n: kluc }], [{ u: -0.12, o: 0.5, p: 'praca', n: merak }], [{ u: 0.3, o: 0.95, p: 'natiera', n: valcek, ide: 0.42 }],
  [{ u: 0.7, o: 1.25, p: 'umyva', n: kefa, ide: 0.6, mok: 1 }], [{ u: -0.75, o: 0.85, p: 'zapisuje', n: papier, ide: 0.9 }, { u: 0.75, o: 0.8, p: 'svieti', n: baterka, ide: 0.7 }], [{ celo: 1, x: -1.45, p: 'umyva', n: kefaD, mok: 1 }], [{ celo: 1, x: 0.98, p: 'nesie', tab: 1 }, { celo: 1, x: -0.98, p: 'nesie', tab: 1 }], null, [{ celo: 1, x: 1.05, p: 'praca', n: kladivo, isk: 1 }, { celo: 1, x: -1.05, p: 'klaci', n: kluc }],
];

export class Mechanici {
  /** scene = kde sa kreslí; h = { snd, efekt = kvapky a iskry (len v jazde), zem(x, z, y) = výška podlahy, trasa(x, z, X, Z) = body cesty okolo prekážok } */
  constructor(scene, h = {}) { this.scene = scene; this.h = h; this.C = []; this.T = 0; this.tz = 0; }
  get robia() { return this.C.length > 0 && !this.kon; }
  /** G = vozidlo, L = dĺžka, sir = polovica šírky, casti = čísla prác zo stav.js, celo = −1 alebo 1 (ktorý koniec), bok = strana, y = výška podlahy, von = z akej diaľky prídu */
  zacni(G, { L, sir = 1.5, casti, celo = -1, bok = 1, y, von = 4.5, naj = 7 }) {
    this.reset(); this.G = G; const J = []; for (const i of casti) if (PRACE[i]) for (const q of PRACE[i]) J.push({ ...q, i }); const nie = casti.length > 3; // pri veľkej oprave robí na každej práci jeden, aby sa nepreháňali
    const V = nie ? J.filter((q, k) => q.tab || J.findIndex((r) => r.i === q.i) === k) : J, ces = { zem: this.h.zem || (() => y) }; G.updateWorldMatrix(true, false);
    V.sort((p, q) => (q.celo || 0) - (p.celo || 0)).slice(0, naj).forEach((q, k) => {
      const c = new Clen({ scene: this.scene, ces }, mat, { hore: q.i === 3 ? ORANZ : MODRA, dole: q.i === 3 ? 0x26364e : MODRA, ciapka: 0, uniforma: 0, vlasy: [0x3a2618, 0x1d1713, 0x7a5a34][k % 3] }, { doplnky: q.i === 6 ? prilba(0xf1f1ec, null, 0xff6a12) : prilba(q.i === 3 ? 0xe8b820 : 0xd8641a), nastroj: q.n }), s = bok * (q.celo ? 1 : nie && k % 2 && !q.ide ? -1 : 1);
      const P = q.celo ? { x: q.x, z: celo * (L / 2 + (q.tab ? 1.05 : q.i === 10 ? 0.55 : 1.9)) } : { x: s * (sir + q.o), z: -celo * q.u * (L / 2 - 1.2) }; Object.assign(q, { c, s, P, x: P.x, z: P.z }); const D = this.svet(q.celo ? bok * (sir + von) : s * (sir + von), q.celo ? P.z : P.z); q.dom = D; c.na(...D, y); c.y = y; c.cakaj(0.15 + k * 0.45); const [X, Z] = this.svet(P.x, P.z);
      this.chod(c, D, [X, Z], 1.8); c.robi(() => { q.tu = 1; }); this.robi(q); this.C.push(q);
    });
    const T = this.C.filter((q) => q.tab); if (T.length === 2) { const p = (this.tab = new THREE.Group()), m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.95), sklo), b = new Builder(); for (const e of [-1, 1]) b.box(e * 0.8, 0, 0, 0.03, 0.97, 0.03, TM).box(0, e * 0.475, 0, 1.62, 0.03, 0.03, TM); p.add(m, new THREE.Mesh(b.build(), mat)); this.scene.add(p); }
  }
  /** z miesta a na miesto b; v depe okolo jám a strojov */
  chod(c, a, b, r) { for (const [x, z] of this.h.trasa ? this.h.trasa(...a, ...b) : [b]) c.chod(x, z, r); return c; }
  svet(x, z) { const v = this.G.localToWorld(new THREE.Vector3(x, 0, z)); return [v.x, v.z]; }
  /** natočenie k vozidlu: ľudia pri boku k boku, pri čele k čelu */
  smer(q) { const [x, z] = this.svet(q.x, q.z), [X, Z] = q.celo ? this.svet(q.x, 0) : this.svet(0, q.z); return Math.atan2(-(X - x), -(Z - z)); }
  robi(q) { const c = q.c; if (!q.ide) { c.cakaj(9999, q.p, this.smer(q)); return; } c.cakaj(2.6 + (q.i % 3) * 0.7, q.p, this.smer(q)).robi(() => { if (this.kon) return; q.sm = Math.abs(q.z + (q.sm || -1) * q.ide * 1.6) > Math.abs(q.P.z) + 3 ? -(q.sm || -1) : q.sm || -1; q.z += q.sm * q.ide * 1.6; this.chod(c, [c.x, c.z], this.svet(q.x, q.z), 0.9); this.robi(q); }); }
  krok(dt) {
    this.T += dt; if (!this.C.length) return; let tu = 0; for (const q of this.C) if (!q.c.hotovy) { tu++; q.c.krok(dt, this.T); } if (!tu) return this.reset();
    if (this.tab) { const T = this.C.filter((q) => q.tab), [a, b] = T.map((q) => q.c), k = this.kon ? 1 : 0; this.tab.visible = !k; this.tab.position.set((a.x + b.x) / 2, a.y + 1.25, (a.z + b.z) / 2); const dx = a.x - b.x, dz = a.z - b.z; if (Math.hypot(dx, dz) > 0.3 && T.every((q) => q.tu)) this.tab.rotation.y = Math.atan2(-dz, dx); else this.tab.rotation.y = a.a; }
    if (this.kon) return; if (this.h.efekt) { const E = efekty(this.scene); for (const q of this.C) { if (!q.tu) continue; const c = q.c; if (q.mok) { const R = c.ruka(new THREE.Vector3(0, q.celo ? -2.8 : -2.05, 0)); E.daj('kvapky', [R.x, R.y, R.z], [0, -0.4, 0], 9 * dt, 0.7, 0.18); } if (q.isk && Math.sin(this.T * 1.3) > 0.55) { const R = c.ruka(new THREE.Vector3(0, -0.95, -0.1)); E.daj('iskry', [R.x, R.y, R.z], [0, 0.7, 0], 16 * dt, 2.2, 0.03); } } }
    if (this.h.snd && (this.tz -= dt) <= 0) { this.tz = 0.9 + Math.random() * 1.6; if (this.C.some((q) => q.tu && q.n === kluc)) this.h.snd.click(0.1 + Math.random() * 0.06); }
  }
  /** práca je hotová, čata odíde nabok */
  odidi() { if (!this.C.length || this.kon) return; this.kon = 1; this.C.forEach((q, k) => { q.c.zrus().cakaj(0.2 + k * 0.25); this.chod(q.c, [q.c.x, q.c.z], q.dom, 1.7).zmiz(); }); }
  reset() { for (const q of this.C) q.c.zahod(); this.C = []; this.kon = 0; if (this.tab) { this.scene.remove(this.tab); this.tab.traverse((o) => o.geometry && o.geometry.dispose()); this.tab = null; } }
}
/** práce, ktoré na vozidle treba: podľa cien častí, alebo len jedna vybraná */
export const praceNa = (v, co) => (co === undefined ? (v.casti || []).map((e, i) => (e > 0 ? i : -1)).filter((i) => i >= 0 && ((v.op || [])[i] >= 800 || i >= 7)) : [co]);
// pre prehľad modelov v administrácii (katalog.js)
export { prilba, kluc, kefa, valcek };
