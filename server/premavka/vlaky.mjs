// Vlaky z cestovného poriadku a hráči na spoločných koľajach: kade a kedy pôjde vlak, ktorý už vyšiel, a na čo majú čakať vlaky, ktoré ešte stoja v stanici.
const VYJDE = 10000, DOZADU = 250, RYCHLOST = 14;
export class VlakyNaTrati {
  /** G = Grafikon, X = trate.json */
  constructor(G, X) {
    this.G = G; this.X = X; this.len = new Map(); this.usek = new Map(); this.t = 0; this.I = null;
    X.u.forEach((u, j) => { // hrana -> koľajový úsek, v ktorom leží, a smer voči nemu
      if (!u) return; const H = this.hrany(u), a = u[0] / 1e4, z = H[H.length - 1], R = X.r[j] || [], A = H[0][1] > 0 ? a * H[0][2] : (1 - a) * H[0][2], B = H.reduce((s, q) => s + q[2], 0) - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2]; let x = 0;
      for (const [e, d, l] of H) { this.len.set(e, l); const f = ((Math.max(A, x) + Math.min(B, x + l)) / 2 - A) / Math.max(1, B - A) * 1000; x += l; if (this.usek.has(e) || f < 0 || f > 1000) continue; for (let q = 0; q < R.length; q += 3) if (f >= R[q + 1] - 1 && f <= R[q + 2] + 1) { this.usek.set(e, [R[q] >> 1, (R[q] & 1 ? -1 : 1) * d]); break; } }
    });
  }
  hrany(u) { const H = []; for (let k = 2; k < u.length; k += 2) H.push([u[k] >> 1, u[k] & 1 ? -1 : 1, u[k + 1]]); return H; }
  dlzka(e) { return this.len.get(e) || 250; }
  /** cesta vlakov, ktoré vyšli alebo práve vychádzajú, po najbližšiu stanicu: E = hrana a smer -> kto a kedy, K = koniec hrany -> kam pokračuje */
  index(now = Date.now()) {
    if (this.I && now - this.t < 1000) return this.I; this.t = now; const E = new Map(), K = new Map(), S = new Map(), daj = (M, k, q) => { const l = M.get(k); if (l) l.push(q); else M.set(k, [q]); };
    for (const T of this.G.V) {
      if (this.G.ziv.has(T.id) || T.hav || !T.S) continue; const C = T.S, n = C.length - 1; if (now < C[0].od - VYJDE || now > C[n].pr) continue; let i = 0; while (i < n && now >= C[i].od) i++; if (i === 0 || now >= C[i].pr) { if (i >= n || C[i].od - now > VYJDE) continue; i++; }
      const j = (this.X.t[T.id % 10000] || [])[i - 1], u = this.X.u[j], od = C[i - 1].od, pr = C[i].pr; if (!u || pr > 8e15) continue; const H = this.hrany(u), L = H.reduce((s, q) => s + q[2], 0), z = H[H.length - 1], A = H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], B = L - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2], kde = Math.max(0, Math.min(1, (now - od) / (pr - od))) * (B - A) + A, cas = (x) => od + (x - A) / Math.max(1, B - A) * (pr - od);
      let x = 0; const moje = new Set(); H.forEach(([e, d, l], q) => { const a = x, b = x + l; x = b; if (b < kde - DOZADU) return; const o = { id: T.id, cislo: T.cislo, a: cas(a), b: cas(b + DOZADU) }; daj(E, e * 2 + (d > 0 ? 1 : 0), o); moje.add(e * 2 + (d > 0 ? 1 : 0)); if (q) { const [e0, d0] = H[q - 1]; daj(K, e0 * 2 + (d0 > 0 ? 1 : 0), { ...o, c: e }); daj(K, e * 2 + (d > 0 ? 0 : 1), { ...o, c: e0 }); } }); S.set(T.id, moje);
    } return (this.I = { E, K, S });
  }
  /** pridelené cesty hráčov ako obsadené úseky pre vlaky, ktoré ešte nevyšli; H = [{ z, n, zn, v, stoji }] */
  obsadene(H, now = Date.now()) {
    const O = []; for (const h of H) { if (h.stoji > 9e5) continue; const v = Math.max(RYCHLOST, Math.abs(h.v)), n = h.stoji > 45000 ? h.zn : h.n; let d = 0; for (let i = 0; i < n; i++) { const [e, s] = h.z[i], u = this.usek.get(e), l = i < h.zn ? 0 : this.dlzka(e); if (u) O.push({ id: h.g || -1, u: u[0], a: now + d / v * 1000 - 30000, b: now + (d + l) / v * 1000 + (i < h.zn ? 90000 : 60000), s: u[1] * s > 0 ? 0 : 1 }); d += l; } } return O;
  }
}
