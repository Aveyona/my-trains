// Ľudia vo vozni cez seba neprechádzajú: v uličke sa obaja natočia bokom a uhnú k sedadlám, každý na svoju stranu. Hráčovi uhne ten druhý celý.
// Cestu nikomu nemení, len po výpočte všetkých postáv posunie a natočí to, čo vidno. Vonku robí to isté src/vyhybanie.js.
const SIR = 0.45 /* odstup stredov dvoch ľudí natočených bokom */, NAJ = 0.34, OTOC = 1.15, D0 = 1.3, { max, min, abs, hypot, atan2 } = Math;
const uhol = (a) => atan2(Math.sin(a), Math.cos(a)), S1 = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** idú obaja približne tým istým smerom? vtedy sa neobchádzajú, zadný počká */
export const spolu = (a, b) => Math.cos(a - b) > 0.3;

export class VyhniVozen {
  /** h = { vagon, vlak, casnik, revizor, stojaci, spoluhr } */
  constructor(h) { this.h = h; this.M = new Map(); this.Z = new Map(); this.id = 0; this.t = 0; }
  /** všetci, ktorí vo vozni práve stoja alebo chodia, v súradniciach vozňa */
  zoznam() {
    const { vagon: V, vlak, casnik, revizor, stojaci, spoluhr } = this.h, A = [], daj = (k, x, y, z, a, ide, G, p) => A.push({ k, x, y, z, a, ide, G, p });
    for (const q of V.L) if (q.p.G.visible && !q.koniec && q.a !== null) daj(q, q.x, q.y, q.z, q.a, q.w > 0.35, q.p.G);
    if (casnik.w && casnik.w === V.W) daj(casnik, casnik.x, casnik.y, casnik.z, casnik.a, casnik.wk > 0.35, casnik.G); if (revizor.W && revizor.W === V.W) daj(revizor, revizor.G.position.x, revizor.G.position.y, revizor.z, revizor.a, revizor.w > 0.35, revizor.G);
    const c = vlak.con, B = vlak.spr[1]; if (B.visible && B.parent && B.parent === V.koren) daj(c, c.x, B.position.y, c.z, c.ry, c.w > 0.35, B);
    if (stojaci.v && stojaci.v === V.W) stojaci.P.forEach((q) => { const G = q.p.G; if (G.visible) daj(q, G.position.x, G.position.y, G.position.z, G.rotation.y, false, null, 1); });
    for (const g of spoluhr.P.values()) if (g.G.parent === V.koren && g.T[0].visible) daj(g, g.G.position.x, g.G.position.y, g.G.position.z, g.G.rotation.y, g.w > 0.35, null, 1);
    const K = V.K, H = this.h.hrac(); if (K && H) daj(this, K.x, null, K.z, H.a, false, null, 1); return A;
  }
  krok(dt) {
    const V = this.h.vagon; if (!V.W || !V.K || !V.koren) { if (this.M.size) { this.M.clear(); this.Z.clear(); } return; } this.t += dt; const A = this.zoznam();
    for (const a of A) { let s = this.M.get(a.k); if (!s) this.M.set(a.k, (s = { id: ++this.id, x: 0, z: 0, u: 0 })); s.t = this.t; a.s = s; a.gx = a.gz = a.gu = a.vh = 0; }
    for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
      let a = A[i], b = A[j]; if (a.p && b.p || (a.y !== null && b.y !== null && abs(a.y - b.y) > 0.6)) continue; const d = hypot(b.x - a.x, b.z - a.z); if (d > D0) continue;
      if (!a.ide && !b.ide) { // obaja stoja: rozostúpia sa, len keď sú v sebe
        if (d < SIR) { const u = d > 0.03 ? [(b.x - a.x) / d, (b.z - a.z) / d] : [0, 1], m = SIR - d; if (!a.p) { const k = b.p ? m : m / 2; a.gx -= u[0] * k; a.gz -= u[1] * k; } if (!b.p) { const k = a.p ? m : m / 2; b.gx += u[0] * k; b.gz += u[1] * k; } } continue;
      }
      if (a.ide && b.ide && d > 0.58 && spolu(a.a, b.a)) continue; /* idú za sebou; bližšie sú len pri predbiehaní */ if (!a.ide) [a, b] = [b, a]; const tx = -Math.sin(a.a), tz = -Math.cos(a.a), rx = -tz, rz = tx, X = b.x - a.x, Z = b.z - a.z, po = X * tx + Z * tz, bok = X * rx + Z * rz, w = 1 - S1(0.45, 1.15, abs(po)); if (w <= 0) continue;
      const kl = min(a.s.id, b.s.id) * 1e5 + max(a.s.id, b.s.id), zn = a.s.id < b.s.id ? 1 : -1; let o = this.Z.get(kl); // strana sa počas obchádzania nemení; x a z sú v osiach vozňa, preto platí aj keď sa vymení, kto ide
      if (!o) this.Z.set(kl, (o = abs(bok) > 0.04 ? { x: rx * Math.sign(bok) * zn, z: rz * Math.sign(bok) * zn } : { x: -rx * zn, z: -rz * zn })); o.t = this.t; const sx = o.x * zn, sz = o.z * zn, chyba = SIR - (X * sx + Z * sz); if (chyba <= 0) continue;
      const ka = a.p ? 0 : b.p ? 1 : 0.5, kb = 1 - ka; a.gx -= sx * chyba * w * ka; a.gz -= sz * chyba * w * ka; b.gx += sx * chyba * w * kb; b.gz += sz * chyba * w * kb;
      for (const [q, n] of [[a, 1], [b, -1]]) if (!q.p && w > q.vh) { let e = uhol(atan2(-sx * n, -sz * n) - q.a); if (abs(e) > Math.PI / 2) e = uhol(e + Math.PI); q.gu = max(-OTOC, min(OTOC, e)) * w; q.vh = w; } // bokom: tvárou alebo chrbtom, kam má bližšie
    }
    for (const a of A) { if (a.p) continue; const s = a.s, l = hypot(a.gx, a.gz), n = l > NAJ ? NAJ / l : 1, k = min(1, dt * 8); let dx = (a.gx * n - s.x) * k, dz = (a.gz * n - s.z) * k; const m = hypot(dx, dz), r = 1.1 * dt; if (m > r) { dx *= r / m; dz *= r / m; } s.x += dx; s.z += dz; s.u += (a.gu - s.u) * min(1, dt * 7); if (s.x || s.z) { a.G.position.x += s.x; a.G.position.z += s.z; } a.G.rotation.y += s.u; }
    if (this.t > (this.tU || 0)) { this.tU = this.t + 2; for (const M of [this.M, this.Z]) for (const [k, s] of M) if (s.t < this.t - 1) M.delete(k); }
  }
}
