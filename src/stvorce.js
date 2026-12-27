// Spoločný základ pre život v krajine: miesta sa hľadajú po štvorcoch 200 m, po jednom, a kto na nich práve je, vychádza z mapy a zo spoločného času.
// Používajú ho noc.js a pri-vode.js. Potomok dopĺňa miesta(ch) → zoznam alebo null, sanca(s, H) a obsad(s, h) → ľudia.
import { nah, cislo } from './plan-aut.js';

const mod = (a, n) => ((a % n) + n) % n;
export class Stvorce {
  /** h = { scene, net, land, ces, plan, hod(), domoch } */
  constructor(h, dosah = 240, slot = 1800) { this.h = h; this.DOSAH = dosah; this.SLOT = slot; this.S = new Map(); this.A = []; this.tH = 0; }
  reset() { this.S.clear(); this.A = []; this.tH = 0; }
  clovek(s, h, i, o) { const q = this.h.domoch.clovek(cislo(h, i, 4), { y: 0, typ: 0, dieta: false, ...o }); q.y = this.h.land.y(q.x, q.z, s.y) + 0.02; return q; }
  hladaj(c) {
    const { land, plan } = this.h, H = this.h.hod(), T = plan.cas(), X = Math.floor(c.x / 200), Z = Math.floor(c.z / 200), zive = new Set(); let nove = 1;
    for (let i = X - 2; i <= X + 2; i++) for (let j = Z - 2; j <= Z + 2; j++) { const k = i + ',' + j, ch = land.ch.get(k); if (!ch) continue; zive.add(k); const s = this.S.get(k); if ((s && s.ch === ch && s.n === (ch.hs || []).length) || nove <= 0) continue; nove--; const o = this.miesta(ch); if (o) this.S.set(k, { ch, n: (ch.hs || []).length, o }); }
    for (const k of this.S.keys()) if (!zive.has(k)) this.S.delete(k); this.tH = nove < 1 ? 0.25 : 1.1; const A = [];
    for (const { o } of this.S.values()) for (const s of o) { s.D = Math.hypot(s.x - c.x, s.z - c.z); const y = land.y(s.x, s.z, null); if (y === null || s.D > this.DOSAH) { s.L = null; s.kl = undefined; continue; } s.y = y; const kl = Math.floor((T + mod(s.id, this.SLOT)) / this.SLOT), h = cislo(s.id, kl), je = nah(h, 1) < this.sanca(s, H); if (s.kl === undefined || ((s.kl !== kl || !!s.L !== je) && s.D > 120)) { s.kl = kl; s.L = je ? this.obsad(s, h) : null; } if (s.L) A.push(s); } // pred očami nikto nezmizne
    this.A = A.sort((a, b) => a.D - b.D);
  }
}
