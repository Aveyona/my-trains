// Aerovlek: motorové rogalo vytiahne závesné rogalo z trávnatej dráhy do 400 m nad zem. Pilot sa odpojí sám, najneskôr hore sa odpojí vlek. Len v My Planes, letiská s poľom vlek v src/letiska-start.js.
// Kým je lano napnuté, vlečené rogalo ide presne za ťahačom (traktrisa), po odpojení lieta ako z Predného Choča (LetZ v src/choc.js).
import * as THREE from 'three';
import { LetZ } from './choc.js';
import { RogaloModel } from './rogalo-model.js';
import { stred, uhol, km } from './rogalo-let.js';

const VLEK = { lano: 45, v: 12.5, stupa: 4, hore: 400, odlep: 9 }, KRUH = 350, OD = 30; // m lana, m/s ťahača, m/s stúpania, m nad zemou, polomer kruhu v m, od koľkých m sa dá odpojiť

export class LetV extends LetZ {
  constructor(l, T) {
    super(l, T); this.juh = false; this.miesto = l.id; this.vl = { ...VLEK, ...this.vlek() }; const LANO = this.vl.lano, s = Math.sin(T.a), c = Math.cos(T.a); this.V = { faza: 0, H: 0, T: { x: T.x - s * LANO, z: T.z - c * LANO, y: T.y, a: T.a, v: 0, p: 0, r: 0, ot: 0.4 } }; this.tah = this.tahac();
    this.lano = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)), new THREE.LineBasicMaterial({ color: 0xd8d8d0 })); this.lano.frustumCulled = false; l.h.scene.add(this.lano);
  }
  /** čím sa vlek líši od predvoleného (ťažší stroj potrebuje rýchlejší ťahač a dlhšie lano): { lano, v, stupa, hore, odlep } */
  vlek() { return null; }
  /** model ťahača */
  tahac() { return new RogaloModel(this.h.scene); }
  get vlecie() { return !!this.V && this.V.faza < 2; }
  bezLana() { if (!this.lano) return; this.h.scene.remove(this.lano); this.lano.geometry.dispose(); this.lano.material.dispose(); this.lano = null; }
  uprac() { super.uprac(); this.bezLana(); if (this.tah) { this.tah.uprac(); this.tah = null; } this.V = null; }
  cenaLetu() { return this.l.vlekCena(); }
  get platba() { return { l: this.miesto, ...this.kdeSom() }; }
  vyska(x, z, y) { return this.zem(x, z) ?? y; }
  /** ťahač: rozbeh, stúpanie rovno a potom v kruhu, po odpojení odbočí a klesá */
  tahaj(dt) {
    const { V: Q } = this, t = Q.T, V = this.vl.v, STUPA = this.vl.stupa, vo = V * 0.84; t.v += stred(V - t.v, -2 * dt, 2.4 * dt); const g = this.vyska(t.x, t.z, t.y); let vz = 0, r = 0;
    if (Q.faza === 1) { if (t.v > vo) { vz = STUPA; if (Q.H > 80) r = 1; } } else if (Q.faza === 2) { Q.t += dt; r = -1.4; vz = t.y - g > 60 ? -3 : 0; }
    t.a += r * t.v / KRUH * dt; t.r += (-r * 0.1 * (Q.faza === 2 ? 2.5 : 1) - t.r) * Math.min(1, dt); Q.vz = (Q.vz || 0) + (vz - (Q.vz || 0)) * Math.min(1, dt * 1.2); t.x -= Math.sin(t.a) * t.v * dt; t.z -= Math.cos(t.a) * t.v * dt; t.y = Math.max(this.vyska(t.x, t.z, t.y), t.y + Q.vz * dt); if (t.v < vo) t.y = this.vyska(t.x, t.z, t.y); Q.H = t.y - this.vyska(t.x, t.z, t.y); t.p = stred(Q.vz * 0.04, -0.15, 0.2); t.ot = 1.3;
  }
  /** vlečené rogalo ostáva na dĺžku lana za ťahačom, pilot ho smie mierne vychýliť */
  zaTahacom(dt, r) {
    const T = this.T, t = this.V.T, LANO = this.vl.lano, dx = t.x - T.x, dz = t.z - T.z, D = Math.hypot(dx, dz) || 1, k = Math.max(0, D - LANO) / D, a0 = T.a; T.x += dx * k; T.z += dz * k; T.v = dt > 0 ? (D - LANO > 0 ? (D - LANO) / dt : 0) : T.v; this.km += Math.max(0, D - LANO); T.a += uhol(Math.atan2(-dx, -dz) - T.a) * Math.min(1, dt * 3); T.r += (stred(-uhol(T.a - a0) / Math.max(dt, 1e-3) * 1.2, -0.25, 0.25) + r * 0.12 - T.r) * Math.min(1, dt * 2);
  }
  kresli(dt) {
    const Q = this.V; if (!Q || !this.tah) return; const t = Q.T, T = this.T; if (Q.faza === 2 && Q.t > 40) { this.tah.uprac(); this.tah = null; this.V = null; return; } this.tah.daj(t, dt, this.zem(t.x, t.z));
    if (this.lano) { const P = this.lano.geometry.attributes.position; P.setXYZ(0, t.x + Math.sin(t.a) * 1.2, t.y + 0.9, t.z + Math.cos(t.a) * 1.2); P.setXYZ(1, T.x - Math.sin(T.a) * 0.6, T.y + 0.75, T.z - Math.cos(T.a) * 0.6); P.needsUpdate = true; }
  }
  krok(dt, f, r) { super.krok(dt, f, r); if (this.uz || !this.V) return; if (this.V.faza === 2) this.tahaj(Math.min(dt, 0.1)); this.kresli(dt); }
  poZemi(dt, f, r, g) {
    if (!this.vlecie) return super.poZemi(dt, f, r, g); const Q = this.V, T = this.T; if (!Q.faza) { if (f > 0) { Q.faza = 1; this.h.toast('Ťahač sa rozbieha, drž sa za ním.'); } T.v = 0; T.y = g; return; }
    this.tahaj(dt); this.zaTahacom(dt, r); T.y = this.vyska(T.x, T.z, g); this.vz = this.vs = 0; if (T.v > this.vl.odlep) { this.let = 1; this.pristal = 0; this.tV = this.cas; this.vz = 1; if (!this.vzlet) this.plat(); this.vzlet = 1; }
  }
  vzduch(dt, f, r, g) {
    if (!this.vlecie) return super.vzduch(dt, f, r, g); const Q = this.V, T = this.T; this.tahaj(dt); this.zaTahacom(dt, r); const c = Math.max(Q.T.y + 1.5, this.vyska(T.x, T.z, g) + 1.2), y0 = T.y; T.y += (c - T.y) * Math.min(1, dt * 1.5); this.vz = (T.y - y0) / Math.max(dt, 1e-3); this.vs = this.vz; T.p += (stred(this.vz * 0.04, -0.15, 0.2) - T.p) * Math.min(1, dt * 2); const q = this.vetry(T.y - g, g, false); this.vt = q && q.w; this.up = this.sv = 0; this.max = Math.max(this.max, T.y + this.h.net.raw.h0);
    if (T.y - g > this.vl.hore) this.odpoj(1);
  }
  /** odpojenie lana; sam = vlek je hore a odpojil sa sám */
  odpoj(sam = 0) { const Q = this.V; if (!this.vlecie || !this.let) return; if (this.T.y - (this.zem(this.T.x, this.T.z) ?? -1e9) < OD) return this.h.toast(`Odpojiť sa dá až od ${OD} m nad zemou.`); Q.faza = 2; Q.t = 0; this.bezLana(); this.T.vz = this.vz = 0; this.T.v = this.kridlo.vt; this.tV = this.cas - 3; this.h.snd.hit(0.2, 140); this.h.toast(sam ? 'Vlek ťa vytiahol hore a odpojil sa. Teraz lietaš sám.' : 'Odpojil si sa od vleku. Teraz lietaš sám.', 'ok'); this.panel(); }
  nudzove(w) { super.nudzove(w, 'na letisko'); }
  async spat(t, c = 'ok') { return super.spat(t, c, () => this.l.naLetisko(this.miesto)); }
  von() { if (this.caka) return; if (this.let) return this.h.toast('Vystúpiť môžeš, až keď pristaneš.'); if (this.T.v > 0.6) return this.h.toast('Rogalo odložíš, až keď zastaneš.'); this.spat(this.vzlet ? 'Rogalo si zbalil do vaku a odviezli ťa na letisko.' : 'Rogalo si odložil.'); }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W'; if (this.nac) return 'Pripravuje sa krajina…'; if (!this.vlecie) return !this.let && !this.vzlet ? 'Odlož rogalo a skús to znova.' : super.teraz(); if (!this.V.faza) return `Lano je zapnuté. Stlač ${h} a ťahač sa rozbehne.`; if (!this.let) return 'Bež za ťahačom, krídlo ťa samo zdvihne.';
    return this.ag < OD ? 'Stúpaš za ťahačom.' : `Ťahač ťa nesie hore, máš ${Math.round(this.ag)} z ${this.vl.hore} m. Odpojiť sa môžeš hocikedy.`;
  }
  tlacidla() { return [...(this.vlecie && this.let ? [{ t: 'Odpojiť sa', main: 1, f: () => this.odpoj() }] : []), ...(this.let || this.T.v > 0.6 ? [] : [{ t: this.pristal ? 'Zbaliť rogalo' : 'Odložiť rogalo', f: () => this.von() }]), ...this.l.dymTlacidlo(), ...this.vgTlacidlo(), { t: 'Na letisko', f: () => this.spat('Si späť na letisku.') }, { t: 'Rádio', f: () => this.h.radio() }]; }
}
