/** Druhý hráč vo vozni narazil do rámu dverí, sedadla alebo do slepého kúta: nájde krátku obchádzku a prejde ňou, kým drží chôdzu tým istým smerom. */
const M = 0.06, PRED = 1.2, VPRED = 1.5, SPAT = 1.5, BOK = 1.6, NAJ = 70; // m: mriežka, o koľko ďalej sa má dostať, okno hľadania; najviac políčok cesty

/** cesta po políčkach z [x, z] na miesto aspoň PRED metrov ďalej v smere s po osi z; null = tadiaľ sa nedá */
export function obchadzka(can, x, z, s) {
  const I = Math.ceil(BOK / M), J0 = -Math.ceil(SPAT / M), J1 = Math.ceil(VPRED / M), W = 2 * I + 1, od = new Int32Array(W * (J1 - J0 + 1)).fill(-1), k = (i, j) => i + I + (j - J0) * W, Q = [[0, 0]]; od[k(0, 0)] = k(0, 0);
  for (let q = 0; q < Q.length; q++) {
    const [i, j] = Q[q]; if (j * M >= PRED) { const C = []; let a = k(i, j); while (a !== od[a]) { C.push([x + (a % W - I) * M, z + s * (Math.floor(a / W) + J0) * M]); a = od[a]; } return C.length <= NAJ ? C.reverse() : null; }
    for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const n = i + a, m = j + b; if (n < -I || n > I || m < J0 || m > J1 || od[k(n, m)] >= 0 || !can(x + n * M, z + s * m * M)) continue; od[k(n, m)] = k(i, j); Q.push([n, m]); }
  } return null;
}

export class Ulicka {
  constructor() { this.C = null; this.t = 0; }
  /** posun o d metrov v smere dx, dz; vráti nové miesto, alebo null, keď sa ide bežnou chôdzou */
  krok(can, x, z, dx, dz, d, now = performance.now()) {
    const s = Math.sign(dz); if (this.C && (now - this.t > 400 || s !== this.s || Math.abs(dz) < Math.abs(dx) || Math.hypot(x - this.x, z - this.z) > 0.05)) this.C = null; this.t = now;
    if (!this.C) { if (Math.abs(dz) <= Math.abs(dx) || can(x, z + dz) || can(x + dx, z + dz)) return null; if (now < (this.nie || 0)) return null; this.C = obchadzka(can, x, z, s); this.s = s; if (!this.C) { this.nie = now + 250; return null; } } // zatvorené dvere skúsi o chvíľu znova
    while (this.C.length && d > 0) { const [a, b] = this.C[0]; if (!can(a, b)) { this.C = null; break; } const l = Math.hypot(a - x, b - z), k = l > d ? d / l : 1; x += (a - x) * k; z += (b - z) * k; d -= l; if (k === 1) this.C.shift(); }
    if (this.C && !this.C.length) this.C = null; this.x = x; this.z = z; return [x, z];
  }
}
