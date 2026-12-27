// Plný vlak: v špičke sú vo vlaku hráča sedadlá takmer plné a ďalší cestujúci stoja v uličke, držia sa a hojdajú sa s vlakom. Keď niekto prechádza, uhnú sa.
// Vo vozni, v ktorom hráč je, sú to pohyblivé postavy, ostatné vozne majú jednu nehybnú sieť (vidno ju aj zvonku cez okná).
import * as THREE from 'three';
import { Ludia } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { F } from './modely/vagony/spolocne.js';
import { novaPostava } from './vovlaku.js';

const Z = [-8.2, 6.7, -3.4, 1.5, -5.9, 4.1]; // poradie, v akom sa ulička plní
/** špička: ráno a poobede v pracovné dni, v nedeľu poobede sa vracajú študenti */
export function spicka(hod, d = new Date()) { const k = d.getDay(); return k === 0 ? hod >= 14 && hod < 20 : k === 6 ? false : (hod >= 5.5 && hod < 8.5) || (hod >= 14 && hod < 17.5); }

export class Stojaci {
  /** h = { vlak, vagon } */
  constructor(h) { this.h = h; this.tH = 0; this.t = 0; this.P = []; this.v = null; this.n = 0; }
  os(m, z) { const O = m.os; let i = 1; while (i < O.length - 1 && O[i][0] < z) i++; const k = Math.max(0, Math.min(1, (z - O[i - 1][0]) / (O[i][0] - O[i - 1][0]))); return O[i - 1][1] + (O[i][1] - O[i - 1][1]) * k; }
  /** miesta a nehybná sieť vozňa */
  priprav(v, i) {
    const m = v.t.m, L = new Ludia(900 + i * 37), M = Z.map((z0, k) => { const z = z0 + ((i * 7 + k * 5) % 9 - 4) * 0.08, c = this.os(m, z), bok = c > 0.6, s = bok ? 1 : k % 2 ? 1 : -1; return { z, c, s, x: c + s * (bok ? 0.08 : 0.12), x1: c + s * (bok ? 0.17 : 0.3), ry: s < 0 ? Math.PI / 2 : -Math.PI / 2, drzi: k % 3 !== 2 }; });
    for (const q of M) L.stoji(q.x, F, q.z, q.ry, { drzi: q.drzi }); const g = L.build(), G = new THREE.Mesh(g, HM), I = new THREE.Mesh(g, HM); G.receiveShadow = true; v.G.add(G); v.I.add(I); v.stoja = { M, od: L.od, vz: L.sz, g, G, I };
  }
  /** koľko ľudí vo vozni stojí: len keď sú sedadlá takmer plné */
  kolko(v) { const n = v.od.length; return n ? Math.round(Z.length * Math.max(0, Math.min(1, (v.n / n - 0.82) / 0.16))) : 0; }
  von() { for (const q of this.P) q.p.G.visible = false; this.v = null; this.n = 0; }
  krok(dt) {
    this.t += dt; const { vlak, vagon } = this.h; if ((this.tH -= dt) <= 0) {
      this.tH = 0.5; vlak.voz.forEach((v, i) => { if (!v.od || !v.t || !v.t.m) return; const m = v.t.m, ok = v.plny && m.os && m.chodba && !m.podlaha && !m.dvere && !m.jedia && m.obsad >= 0.55 && v.I; if (!ok) return; if (!v.stoja) this.priprav(v, i); const s = v.stoja, n = this.kolko(v); if (s.n !== n) { s.n = n; s.g.setDrawRange(0, n ? s.od[n - 1] : 0); } s.G.visible = s.I.visible = n > 0; if (v === this.v) s.I.visible = false; });
      const w = vagon.W && vagon.od === vagon.W && vagon.W.stoja ? vagon.W : null; if (w !== this.v) { if (this.v && this.v.stoja) this.v.stoja.I.visible = this.v.stoja.n > 0; this.von(); this.v = w; if (w) w.stoja.I.visible = false; }
    }
    const v = this.v; if (!v) return; if (!vagon.W) return this.von(); const s = v.stoja; if (this.n < s.n && this.t > (this.tN || 0)) { // postavy pribúdajú po jednej, aby to nezdržalo obraz
      this.tN = this.t + 0.03; const k = this.n++, o = s.vz[k]; let q = this.P[k]; if (!q || q.p.zena !== !!o.zena) { if (q && q.p.G.parent) q.p.G.parent.remove(q.p.G); q = this.P[k] = { p: novaPostava(!!o.zena) }; } q.p.farby(o); q.p.G.userData.batozina(k % 3 === 1 ? 1 : 0); q.x = s.M[k].x; q.f = k * 1.7; v.I.add(q.p.G); }
    const K = vagon.K, L = vagon.L, c = vagon.casnik; for (let k = 0; k < this.P.length; k++) {
      const q = this.P[k], G = q.p.G; G.visible = k < s.n && k < this.n; if (!G.visible) continue; const m = s.M[k], blizko = (z, x) => Math.abs(z - m.z) < 0.95 && Math.abs(x - m.c) < 0.7, uhni = (K && K.v === v && blizko(K.z, K.x)) || L.some((e) => e.p.G.visible && blizko(e.z, e.x)) || (c && blizko(c.z, c.x)) || (vlakSpr(this.h.vlak, v) && blizko(this.h.vlak.con.z, this.h.vlak.con.x)); q.x += ((uhni ? m.x1 : m.x) - q.x) * Math.min(1, dt * 4);
      const a = this.t * 0.9 + q.f, r = G.userData.ruky; G.position.set(q.x, F, m.z); G.rotation.set(0, m.ry + Math.sin(a * 0.23) * 0.12, Math.sin(a) * 0.012 + Math.max(-0.1, Math.min(0.1, vagon.a * 0.07)) * -m.s, 'YXZ'); G.userData.hyb(0, 0, this.t + q.f * 7); if (m.drzi) r[1].rotation.x = 2.35 + Math.sin(a) * 0.03; else { r[0].rotation.x = 1.15; r[1].rotation.x = 1.2; G.userData.hlava.rotation.x = -0.4; G.userData.hlava.rotation.y = 0; }
    }
  }
}
const vlakSpr = (V, v) => !V.sprVonku && V.voz[V.con.car - 1] === v;
