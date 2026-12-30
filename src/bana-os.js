// Os podzemnej trate v bani (Kremnica, Hodruša alebo Pezinok, vždy je načítaná len jedna): jedno číslo u v metroch od bane k výťahu namiesto hrán a výhybiek. Trať vyrába tools/bana.py, tu sa len číta.
// Hrany idú v poradí: zhlavie, stanica baňa (hlavná, bočná), trať, výhybňa (hlavná, bočná), trať, stanica výťah (hlavná, bočná), zhlavie.
const HLAVNE = [0, 1, 3, 4, 6, 7, 9], VEDLA = { 1: 2, 4: 5, 7: 8 };

export class BanskaOs {
  constructor(net) {
    this.net = net; this.E = net.list.filter((e) => e.rz === 600).sort((a, b) => a.i - b.i).map((e) => e.i); this.ok = this.E.length === 10; if (!this.ok) return;
    this.U = [0]; for (const k of HLAVNE) this.U.push(this.U.at(-1) + this.dlzka(k)); this.L = this.U.at(-1); this.vyh = [this.U[3], this.U[4]]; // začiatok a koniec výhybne
    this.nakl = this.stanica(); this.vytah = this.L - 14; /* tu zastaví čelo vlaku */
  }
  dlzka(k) { return this.net.edges[this.E[k]].len; }
  stanica() { let o = null; for (const s of this.net.stations) if (/, baňa$/.test(s.name)) o = o || s.on.find((q) => HLAVNE.includes(this.E.indexOf(q.e))); return o ? this.u(o) : this.U[1] + 65; }
  /** úsek hlavnej trate, v ktorom leží u */
  usek(u) { let i = 0; while (i < 6 && u > this.U[i + 1]) i++; return i; }
  /** koľaj → u; bočná koľaj sa prepočíta na dĺžku hlavnej */
  u(l) { let k = this.E.indexOf(l.e); if (k < 0) return 0; const s = l.s / this.dlzka(k); if (!HLAVNE.includes(k)) k -= 1; const i = HLAVNE.indexOf(k); return this.U[i] + s * (this.U[i + 1] - this.U[i]); }
  bocna(l) { return HLAVNE.includes(this.E.indexOf(l.e)) ? 0 : 1; }
  /** u → { e, s }; bok = bočná koľaj, keď tam je */
  kde(u, bok = 0) { u = Math.max(0, Math.min(this.L, u)); const i = this.usek(u), h = HLAVNE[i], k = bok && VEDLA[h] ? VEDLA[h] : h, s = (u - this.U[i]) / (this.U[i + 1] - this.U[i]); return { e: this.E[k], s: s * this.dlzka(k) }; }
  /** bod sveta: o = vpravo od osi v smere k výťahu; a = pohľad k výťahu */
  bod(u, o = 0, bok = 0) { const l = this.kde(u, bok), p = { ...this.net.at(l.e, l.s) }; return { x: p.x - p.tz * o, z: p.z + p.tx * o, y: this.net.y(l.e, l.s), a: Math.atan2(-p.tx, -p.tz), tx: p.tx, tz: p.tz }; }
  /** najbližšie miesto na trati: { u, o, bok, r = vzdialenosť, px, pz } */
  blizko(x, z) {
    let n = null; for (const q of this.net.around(x, z, 6)) { if (!this.E.includes(q[0])) continue; const dx = q[4] - q[2], dz = q[5] - q[3], l = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((x - q[2]) * dx + (z - q[3]) * dz) / l)), px = q[2] + dx * k, pz = q[3] + dz * k, r = Math.hypot(x - px, z - pz); if (!n || r < n.r) n = { r, px, pz, e: q[0], s: this.net.edges[q[0]].s[q[1] - 1] + Math.sqrt(l) * k, o: (-(x - px) * dz + (z - pz) * dx) / Math.sqrt(l) }; }
    return n && { ...n, u: this.u(n), bok: this.bocna(n) };
  }
  /** voľná šírka chodby od osi koľaje, aby chodec neprešiel stenou */
  sirka(u) { return Math.min(Math.abs(u - this.nakl), Math.abs(u - (this.L - 125))) < 54 ? 1.72 : 1.0; }
  /** poloha vlaku pre Vlak.zPolohy: čelo v u, smer d (1 = k výťahu), bok = na bočných koľajach v úsekoch, kde sú */
  poloha(u, d, bok = 0, dl = 45) {
    const P = [], l = this.kde(u, bok); for (let i = this.usek(Math.max(0, Math.min(this.L, u - d * dl))); d > 0 ? i <= this.usek(u) : i >= this.usek(u); i += d) { const h = HLAVNE[i]; P.push([this.E[bok && VEDLA[h] ? VEDLA[h] : h], d]); } return { P, e: l.e, s: l.s, d };
  }
  /** výhybka pred úsekom s dvomi koľajami; i = 1 baňa, 3 výhybňa, 5 výťah; strana 0 = od bane, 1 = od výťahu. Vráti kľúč a možnosti */
  vyhybka(i, strana) { const key = strana ? this.E[HLAVNE[i + 1]] * 2 : this.E[HLAVNE[i - 1]] * 2 + 1; return { key, o: this.net.links.get(key) || [], bok: this.E[VEDLA[HLAVNE[i]]] }; }
  prehod(i, strana, bok, state = this.net.state) { const v = this.vyhybka(i, strana), k = v.o.findIndex((q) => (q >> 1 === v.bok) === !!bok); if (k >= 0) state.set(v.key, k); }
  naBok(i, strana, state = this.net.state) { const v = this.vyhybka(i, strana); return v.o[Math.min(state.get(v.key) || 0, v.o.length - 1)] >> 1 === v.bok; }
}
