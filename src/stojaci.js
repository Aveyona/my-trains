// Plný vlak: v špičke sú vo vlaku hráča sedadlá takmer plné a ďalší cestujúci stoja v uličke, držia sa a hojdajú sa s vlakom. Keď niekto prechádza, uhnú sa.
// Vo vozni, v ktorom hráč je, sú to pohyblivé postavy, ostatné vozne majú jednu nehybnú sieť (vidno ju aj zvonku cez okná). V motorovej jednotke sú len v diele, v ktorom hráč je.
import * as THREE from 'three';
import { Ludia } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { F } from './modely/vagony/spolocne.js';
import { novaPostava } from './vovlaku.js';
import { Vlak } from './vlak.js';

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
  /** motorová jednotka: miesta v uličke podľa podlahy, na voľné sedadlá pribudnú ďalší cestujúci; platí pre jeden diel jednotky */
  jednotka(D, C, P) {
    const Q = new Map(), zv = 'vys' in C ? C.vys : null; for (let i = 0; i < P.X.length; i += 3) { if (zv !== null) C.vys = P.H[i]; const q = C.volne && C.volne(P.X[i], P.Z[i]); if (q) Q.set(q.x.toFixed(2) + ',' + q.z.toFixed(2) + ',' + (q.y ?? 0).toFixed(1), q); } if (zv !== null) C.vys = zv;
    const L = new Ludia(1700), sed = [...Q.values()], plne = sed.filter((_, i) => (i * 7 + 3) % 10 < 9); for (const q of plne) L.sedi(q.x, q.y ?? C.F, q.z, q.ry); const S = new THREE.Mesh(L.build(), HM), v0 = C.volne; C.scene.add(S); const je = (q) => S.visible && plne.some((e) => Math.hypot(e.x - q.x, e.z - q.z) < 0.05 && Math.abs((e.y ?? 0) - (q.y ?? 0)) < 0.3); if (v0) C.volne = (x, z) => { const q = v0.call(C, x, z); return q && je(q) ? null : q; };
    const R = new Map(); for (let i = 0; i < P.X.length; i++) { const k = Math.round(P.Z[i] / 0.15); let r = R.get(k); if (!r) R.set(k, (r = { z: P.Z[i], a: 9, b: -9, y: P.H[i] })); if (Math.abs(P.H[i] - r.y) < 0.1) { r.a = Math.min(r.a, P.X[i]); r.b = Math.max(r.b, P.X[i]); } } const V = [...R.values()].sort((a, b) => a.z - b.z), M = []; if (V.length > 12) { const z0 = V[0].z, dl = V[V.length - 1].z - z0; for (const [k, u] of [0.22, 0.7, 0.42, 0.86, 0.1, 0.56].entries()) { const r = V.reduce((a, b) => (Math.abs(b.z - z0 - u * dl) < Math.abs(a.z - z0 - u * dl) ? b : a)), s = k % 2 ? 1 : -1, w = r.b - r.a, c = (r.a + r.b) / 2; if (M.some((m) => Math.abs(m.z - r.z) < 1)) continue; M.push({ z: r.z, y: r.y, c, s, x: c + s * Math.max(0.12, w / 2 - 0.12), x1: c + s * Math.max(0.3, w / 2 + 0.05), ry: s < 0 ? Math.PI / 2 : -Math.PI / 2, drzi: k % 3 !== 2 }); } }
    const O = new Ludia(1900); for (const q of M) O.stoji(0, 0, 0, 0); D.stoja = { M, n: M.length, vz: O.sz || [], root: C.scene, S, C };
  }
  von() { for (const q of this.P) q.p.G.visible = false; if (this.v && this.v.stoja && this.v.stoja.S) this.v.stoja.S.visible = false; this.v = null; this.n = 0; }
  krok(dt) {
    this.t += dt; const { vlak, vagon } = this.h; if ((this.tH -= dt) <= 0) {
      this.tH = 0.5; vlak.voz.forEach((v, i) => { if (!v.od || !v.t || !v.t.m) return; const m = v.t.m, ok = v.plny && m.os && m.chodba && !m.podlaha && !m.dvere && !m.jedia && m.obsad >= 0.55 && v.I; if (!ok) return; if (!v.stoja) this.priprav(v, i); const s = v.stoja, n = this.kolko(v); if (s.n !== n) { s.n = n; s.g.setDrawRange(0, n ? s.od[n - 1] : 0); } s.G.visible = s.I.visible = n > 0; if (v === this.v) s.I.visible = false; });
      const K0 = vagon.K, J = vagon.W && !vagon.od && vagon.M && vagon.P && vagon.P.hotova && K0 && K0.C && K0.kto === vagon.W; if (J && !vagon.W.stoja && Vlak.spicka()) this.jednotka(vagon.W, K0.C, vagon.P);
      const w = vagon.W && (vagon.od === vagon.W || (J && Vlak.spicka())) && vagon.W.stoja ? vagon.W : null; if (w !== this.v) { if (this.v && this.v.stoja && this.v.stoja.I) this.v.stoja.I.visible = this.v.stoja.n > 0; this.von(); this.v = w; if (w) { if (w.stoja.I) w.stoja.I.visible = false; else w.stoja.S.visible = true; } }
    }
    const v = this.v; if (!v) return; if (!vagon.W) return this.von(); const s = v.stoja; if (this.n < s.n && this.t > (this.tN || 0)) { // postavy pribúdajú po jednej, aby to nezdržalo obraz
      this.tN = this.t + 0.03; const k = this.n++, o = s.vz[k]; let q = this.P[k]; if (!q || q.p.zena !== !!o.zena) { if (q && q.p.G.parent) q.p.G.parent.remove(q.p.G); q = this.P[k] = { p: novaPostava(!!o.zena) }; } q.p.farby(o); q.p.G.userData.batozina(k % 3 === 1 ? 1 : 0); q.x = s.M[k].x; q.f = k * 1.7; (s.root || v.I).add(q.p.G); }
    const K = vagon.K, L = vagon.L, c = vagon.casnik; for (let k = 0; k < this.P.length; k++) {
      const q = this.P[k], G = q.p.G; G.visible = k < s.n && k < this.n; if (!G.visible) continue; const m = s.M[k], blizko = (z, x) => Math.abs(z - m.z) < 0.95 && Math.abs(x - m.c) < 0.7, uhni = (K && K.kto === v && blizko(K.z, K.x)) || L.some((e) => e.p.G.visible && blizko(e.z, e.x)) || (c && blizko(c.z, c.x)) || (vlakSpr(this.h.vlak, v) && blizko(this.h.vlak.con.z, this.h.vlak.con.x)); q.x += ((uhni ? m.x1 : m.x) - q.x) * Math.min(1, dt * 4);
      const a = this.t * 0.9 + q.f, r = G.userData.ruky; G.position.set(q.x, m.y ?? F, m.z); G.rotation.set(0, m.ry + Math.sin(a * 0.23) * 0.12, Math.sin(a) * 0.012 + Math.max(-0.1, Math.min(0.1, vagon.a * 0.07)) * -m.s, 'YXZ'); G.userData.hyb(0, 0, this.t + q.f * 7); if (m.drzi) { r[0].rotation.z = 0; r[1].rotation.set(2.35 + Math.sin(a) * 0.03, 0, 0); } else { r[0].rotation.set(1.15, 0, 0.28); r[1].rotation.set(1.2, 0, -0.28); G.userData.hlava.rotation.x = -0.4; G.userData.hlava.rotation.y = 0; }
    }
  }
}
const vlakSpr = (V, v) => !V.sprVonku && V.voz[V.con.car - 1] === v;
