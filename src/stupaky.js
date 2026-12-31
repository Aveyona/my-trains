// Stúpavé prúdy (stupáky). Rátajú a kreslia sa LEN vtedy, keď hráč pilotuje rogalo alebo iné lietadlo, inak nestoja nič.
// Kde a kedy prúd je, vychádza z polohy na mape a zo spoločného času, preto ho všetci piloti majú na tom istom mieste. Silu určuje slnko, ročné obdobie, počasie a povrch: pole a skala hreje, les menej, nad vodou nie je nič.
// Pilot ho spozná podľa variometra, krúžiacich vtákov a kopy na jeho vrchu (oblaky len na PC). Pridať iné lietadlo: h.pilot() vráti jeho polohu { x, y, z }.
import * as THREE from 'three';
import { Builder } from './build.js';
import { cislo, nah } from './plan-aut.js';
import { SKALY } from './choc-udaje.js';

const BUN = 1100, OBDOBIE = 1500, ZIVOT = 1150, VTAKOV = 4, KOP = 6, PUF = 5, ROK = { leto: 1, jar: 0.85, jesen: 0.5, zima: 0.12 };
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
/** sila slnka a počasia 0 až 1; E = výška slnka v stupňoch, a = počasie { sivo, dazd, sneh } */
export const silaDna = (E, rok, a = {}) => hl(12, 48, E) * (ROK[rok] ?? 0.5) * (1 - 0.85 * med(a.sivo || 0, 0, 1)) * ((a.dazd || 0) > 0.08 || (a.sneh || 0) > 0.05 ? 0 : 1);
/** rýchlosť vzduchu v prúde: r = vzdialenosť od osi, v = výška nad jeho pätou; na okraji vzduch mierne klesá */
export function prud(t, r, v) { const q = r / t.R, vys = v >= t.H ? 0 : (0.35 + 0.65 * hl(20, 220, v)) * (1 - hl(t.H - 220, t.H, v)); return t.W * t.k * vys * (1.2 * Math.exp(-q * q) - 0.2 * Math.exp(-q * q / 5)); }

export class Stupaky {
  /** h = { scene, net, land, cas(), E() výška slnka, rok(), poc() počasie, lahke() = mobil, pilot() } */
  constructor(h) { this.h = h; this.L = []; this.t = 0; this.S = 0; this.V = null; }
  get zap() { return !!this.V; }
  vyp() { if (!this.V) return; for (const o of [this.V, ...this.K]) this.h.scene.remove(o); this.V.geometry.dispose(); this.V.material.dispose(); for (const o of this.K) o.material.dispose(); if (this.tex) this.tex.dispose(); this.V = this.tex = null; this.K = []; this.L = []; this.t = 0; }
  zapni() {
    const b = new Builder(), T = 0x3a2c20; b.rod([0, 0, -0.3], [0, 0, 0.35], 0.09, T, 6); b.tri([-0.12, 0, 0.3], [0.12, 0, 0.3], [0, 0.02, 0.75], 0x5a4532); b.box(0, 0.02, -0.4, 0.09, 0.08, 0.16, 0x8a7a60); for (const s of [-1, 1]) { b.quad([0, 0.03, -0.22], [0, 0.03, 0.25], [s * 0.75, 0.18, 0.2], [s * 0.75, 0.18, -0.25], 0x4a3828); b.quad([s * 0.75, 0.18, -0.25], [s * 0.75, 0.18, 0.2], [s * 1.35, 0.3, 0.16], [s * 1.3, 0.3, -0.05], 0x241c16); }
    this.V = new THREE.InstancedMesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), VTAKOV * 8); this.V.count = 0; this.V.frustumCulled = false; this.h.scene.add(this.V); this.K = []; if (this.h.lahke()) return;
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = nah(i, 1) * 6.28, r = nah(i, 2) * 34, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r * 0.7, w = 14 + nah(i, 3) * 14, q = g.createRadialGradient(x, y, 0, x, y, w); q.addColorStop(0, 'rgba(255,255,255,.34)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } this.tex = new THREE.CanvasTexture(c); this.tex.colorSpace = THREE.SRGBColorSpace;
    for (let i = 0; i < KOP; i++) { const m = new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false, opacity: 0 }); const G = new THREE.Group(); for (let j = 0; j < PUF; j++) { const s = new THREE.Sprite(m); s.position.set((j - 2) * 62 + (nah(j, 5) - 0.5) * 40, nah(j, 6) * 34, (nah(j, 7) - 0.5) * 110); const w = 190 - Math.abs(j - 2) * 34; s.scale.set(w, w * 0.62, 1); G.add(s); } G.material = m; G.visible = false; this.h.scene.add(G); this.K.push(G); }
  }
  /** prúdy do 2,5 km od pilota */
  hladaj(p) {
    const { net, land, cas, E, rok, poc } = this.h, raw = net.raw, X = raw.lon * raw.kx, Y = raw.lat * raw.ky, T = cas(), S = (this.S = silaDna(E(), rok(), poc() || {})), I0 = Math.floor((p.x + X) / BUN), J0 = Math.floor((p.z - Y) / BUN), L = []; if (S < 0.12) { this.L = L; return; }
    const daj = (id, x, z, zak) => {
      const D = Math.hypot(x - p.x, z - p.z); if (D > 2600) return; const f0 = T + nah(id, 1) * OBDOBIE, e = Math.floor(f0 / OBDOBIE), h = cislo(id, e), f = f0 - e * OBDOBIE; if (f > ZIVOT || (!zak && nah(h, 9) > 0.35 + 0.5 * S)) return; if (!zak) { x += (nah(h, 2) - 0.5) * 420; z += (nah(h, 3) - 0.5) * 420; }
      const m = land.at(x, z); if (!m) return; const y = m[0], sl = (land.at(x, z - 40)?.[0] ?? y) - (land.at(x, z + 40)?.[0] ?? y), hreje = m[2] > 140 ? 0 : (m[3] > 120 ? 0.5 : 1) * (zak || 1) * (1 + med(sl / 80, -0.3, 0.35)); if (hreje * S < 0.12) return; // južný svah hreje viac
      const vrch = Math.min(2500, y + raw.h0 + 650 + 1050 * S), H = vrch - raw.h0 - y; if (H < 250) return; L.push({ id, x, z, y, H, W: (1 + 3 * S) * Math.min(1.25, hreje) * (0.8 + 0.4 * nah(h, 4)), R: 75 + 60 * nah(h, 5), k: hl(0, 140, f) * (1 - hl(ZIVOT - 180, ZIVOT, f)), D, h });
    };
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const I = I0 + i, J = J0 + j; daj(cislo(I, J, 771), (I + 0.5) * BUN - X, (J + 0.5) * BUN + Y, 0); } SKALY.forEach(([lo, la], i) => daj(cislo(i, 88), net.X(lo * 1e7), net.Z(la * 1e7), 1.6)); this.L = L.sort((a, b) => a.D - b.D);
  }
  /** o koľko m/s vzduch stúpa v bode; medzi prúdmi pomaly klesá */
  vz(x, y, z) { let v = 0; for (const t of this.L) { const r = Math.hypot(x - t.x, z - t.z); if (r < t.R * 4 && y > t.y - 20) v += prud(t, r, y - t.y); } return this.L.length && !v ? -0.15 : med(v, -1.2, 5.5); }
  krok(dt) {
    const p = this.h.pilot(); if (!p) return this.vyp(); if (!this.V) this.zapni(); if ((this.t -= dt) <= 0) { this.t = 1.5; this.hladaj(p); } const T = this.h.cas() % 100000, M = (this.M ||= new THREE.Matrix4()), Q = (this.Q ||= new THREE.Quaternion()), U = (this.U ||= new THREE.Euler(0, 0, 0, 'YXZ')), P = (this.P ||= new THREE.Vector3()), W = (this.sc ||= new THREE.Vector3(2.5, 2.5, 2.5)); let n = 0;
    for (const t of this.L) { if (t.D > 1500 || t.k * t.W < 0.9 || n + VTAKOV > VTAKOV * 8) continue; for (let i = 0; i < 2 + (t.h & 3) % 3; i++) { const R = t.R * (0.35 + 0.18 * i), a = T * (9 / R) + i * 2.3, yy = t.y + t.H * (0.32 + 0.14 * i) + Math.sin(T * 0.05 + i) * 18; U.set(0, -a, 0.42); P.set(t.x + Math.cos(a) * R, yy, t.z + Math.sin(a) * R); U.y = Math.atan2(Math.sin(a), -Math.cos(a)); this.V.setMatrixAt(n++, M.compose(P, Q.setFromEuler(U), W)); } }
    this.V.count = n; this.V.visible = n > 0; if (n) this.V.instanceMatrix.needsUpdate = true;
    this.K.forEach((G, i) => { const t = this.L[i]; G.visible = !!t && t.k > 0.05; if (!G.visible) return; G.position.set(t.x, t.y + t.H + 60, t.z); G.material.opacity = 0.85 * t.k * hl(0.12, 0.4, this.S); const s = 0.8 + 0.5 * nah(t.h, 6); G.scale.set(s, s, s); });
  }
}
