// Vonkajšia kamera v tuneli: ide po koľaji vedľa vlaku vnútri klenby, nie v skale ani nad kopcom. Pri portáli plynule prechádza na voľnú kameru a späť.
import { Net } from './net.js';

const BOK = 2.55, VONKU = 70, SVAH = 150, OD = 13, DO = 32; // odstup od osi koľaje, dĺžka prechodu pred portálom, pokiaľ od portálu kamera uhýba svahu, najbližšie a najďalej pozdĺž vlaku (m)
const jemne = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x)), dnuV = (E, s) => E.tu.some((q) => s > q[0] && s < q[1]);

export class KameraTunel {
  /** h = { net, land } */
  constructor(h) { this.h = h; this.k = 0; this.a = null; this.sa = -1; this.sb = 1; }
  /** najbližšie miesto na koľaji */
  miesto(x, z) {
    const { net } = this.h; let b = 6, o = null; for (const s of net.around(x, z, 6)) { const d = Net.segDist(s, x, z); if (d >= b) continue; b = d; const E = net.edges[s[0]], dx = s[4] - s[2], dz = s[5] - s[3], l = dx * dx + dz * dz || 1e-9; o = { e: s[0], s: E.s[s[1] - 1] + Math.sqrt(l) * Math.max(0, Math.min(1, ((x - s[2]) * dx + (z - s[3]) * dz) / l)), d: 1 }; }
    return o;
  }
  /** bod na koľaji vo vzdialenosti a od miesta (záporné a = dozadu); tx, tz = smer dopredu */
  bod(P, a) { const sg = a < 0 ? -1 : 1, L = a < 0 ? P.z : P.p, d = Math.abs(a), q = L.find((x) => d <= x.d0 + x.len) || L[L.length - 1], s = q.from + q.sign * Math.min(q.len, Math.max(0, d - q.d0)), o = this.h.net.at(q.e, s); o.y = this.h.net.y(q.e, s); o.tx *= q.sign * sg; o.tz *= q.sign * sg; o.dnu = dnuV(this.h.net.edges[q.e], s); return o; }
  cesty(m, d) { return { p: this.h.net.ahead(m, 1, d), z: this.h.net.ahead(m, -1, d) }; }
  /** vzdialenosť najbližšieho tunela od úseku a…b okolo miesta */
  medzera(P, a, b) {
    let g = 1e9; for (const [L, sg] of [[P.p, 1], [P.z, -1]]) for (const q of L) for (const t of this.h.net.edges[q.e].tu) { const u = q.sign > 0 ? [t[0] - q.from, t[1] - q.from] : [q.from - t[1], q.from - t[0]]; if (u[1] < 0 || u[0] > q.len) continue; const x = sg * (q.d0 + Math.max(0, u[0])), y = sg * (q.d0 + Math.min(q.len, u[1])); g = Math.min(g, Math.max(0, Math.min(x, y) - b, a - Math.max(x, y))); }
    return g;
  }
  /** c = stred vlaku, r = kam by išla voľná kamera bez prekážok, dlz = polovica dĺžky rušňa; cam už má voľnú polohu a pohľad na (c.x, c.y + 2, c.z) */
  uprav(cam, c, r, dlz, dt) {
    const m = this.miesto(c.x, c.z); if (!m) { this.k = 0; this.a = null; return; } const P = this.cesty(m, SVAH + DO + 10); if (this.medzera(P, -DO, DO) > SVAH) { this.k = 0; this.a = null; return; }
    const ba = !!this.h.net.podz, HL = ba ? 1.1 : 2; /* v banskej chodbe je miesta menej: kamera ide bližšie a nižšie */ const o = this.bod(P, 0), dx = r[0] - c.x, dz = r[2] - c.z, D = Math.hypot(dx, dz) || 1, al = dx * o.tx + dz * o.tz, bo = -dx * o.tz + dz * o.tx, me = 0.12 * D; // smer sa prepne až po malom presahu, aby kamera nepreskakovala
    if (Math.abs(al) > me) this.sa = Math.sign(al); if (Math.abs(bo) > me) this.sb = Math.sign(bo);
    const ciel = [this.sa * Math.max(dlz + 3.5, OD, Math.min(DO, Math.abs(al))), this.sb * BOK, 1.3 + 3.1 * Math.max(0, Math.min(1, (r[1] - c.y - 2) / D * 1.4))]; if (ba) { const l = Math.max(dlz + 2.2, Math.min(9, Math.abs(al) * 0.4)), D = (q) => q[q.length - 1].d0 + q[q.length - 1].len; let sa = this.sa; if (D(sa > 0 ? P.p : P.z) < l + 0.5) sa = -sa; /* na konci chodby z druhej strany */ ciel[0] = sa * l; ciel[1] = this.sb * 0.5; ciel[2] = 1.75; } const f = 1 - Math.exp(-dt * 6); if (!this.a) this.a = ciel; else this.a = this.a.map((x, i) => x + (ciel[i] - x) * f);
    const [a, b, v] = this.a, q = this.bod(P, a), g = this.medzera(P, Math.min(0, a), Math.max(0, a)), k0 = jemne(1 - g / VONKU), F = cam.position.clone(), T = [q.x - q.tz * b, q.y + v, q.z + q.tx * b], { land } = this.h;
    const kde = (k) => { const x = F.x + (T[0] - F.x) * k, z = F.z + (T[2] - F.z) * k; let y = F.y + (T[1] - F.y) * k; if (g > 0) { const n = land.y(x, z, -99) + 1.2; if (n > y) y += (n - y) * Math.min(1, (1 - k) * 4); } return [x, y, z]; };
    const vidno = (p) => { for (let i = 1; i < 12; i++) { const f = i / 12; if (land.y(p[0] + (c.x - p[0]) * f, p[2] + (c.z - p[2]) * f, -99) > p[1] + (c.y + 3 - p[1]) * f) return false; } return true; };
    let kc = k0; if (g > 0) { while (kc < 1 && !vidno(kde(kc))) kc = Math.min(1, kc + 0.1); if (g > VONKU) kc *= jemne((SVAH - g) / (SVAH - VONKU)); } // za portálom býva svah medzi kamerou a vlakom, vtedy ostane bližšie pri koľaji
    const k = (this.k = Math.max(k0, this.k + (kc - this.k) * (1 - Math.exp(-dt * 2.5)))); if (k < 0.002) return; const [x, y, z] = kde(k);
    const s = Math.sign(a) * dlz * 0.55 * k * Math.min(1, Math.abs(a) / OD); cam.position.set(x, y, z); cam.lookAt(c.x + o.tx * s, c.y + HL, c.z + o.tz * s);
  }
  /** je bod na koľaji v tuneli? */
  dnu(c) { const m = this.miesto(c.x, c.z); return !!m && dnuV(this.h.net.edges[m.e], m.s); }
  /** kamera pri trati, keď je tunel medzi vlakom a kamerou: L = net.ahead v smere jazdy; null = tunel tam nie je */
  priTrati(L, c, d = 58) {
    const E = this.h.net.edges; let t = this.dnu(c); for (const q of L) for (const u of E[q.e].tu) { const x = q.sign > 0 ? u[0] - q.from : q.from - u[1], y = q.sign > 0 ? u[1] - q.from : q.from - u[0]; if (y > 0 && x < q.len && q.d0 + Math.max(0, x) < d) t = true; } if (!t) return null;
    const o = this.bod({ p: L, z: L }, d); const B = this.h.net.podz ? 0.75 : BOK; return { x: o.x - o.tz * B, y: o.y + 1.7, z: o.z + o.tx * B, max: d + 14 };
  }
}
