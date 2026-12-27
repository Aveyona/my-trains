// Dážď medzi ľuďmi a autami: kto nemá dáždnik, dá si kapucňu a beží pod strechu, autá stierajú sklá a od kolies im strieka voda, najviac z kaluží.
import { DAZD } from './auta.js';
import { efekty } from './efekty.js';
import { nah, cislo } from './plan-aut.js';

const BEH = new Set(['prichadza', 'odchadza', 'prec', 'predide', 'vchadza', 'kvozidlu']), KALUZ = 37;
export class Dazd {
  /** h = { scene, ces, cars, cam, dazd() → 0–1, mokro() → 0–1 } */
  constructor(h) { this.h = h; this.t = 0; this.pred = null; }
  reset() { this.pred = null; }
  /** začalo pršať: z nekrytého miesta sa beží pod prístrešok, inde sa vytiahne dáždnik */
  zacalo() { const { ces } = this.h; for (const q of ces.L) { if (q.dz || q.stav !== 'stoji' || !q.p || q.host || q.sk) continue; if (q.p.kryte && q.p.kryte.size && nah(q.h, 91) < 0.85) { [q.cu, q.co] = ces.cakaj(q.p, () => ces.nq(q)); q.stav = 'prichod'; q.podStr = 1; } else if (nah(q.h, 92) < 0.6 && !(q.fl & 2) && q.typ !== 1 && q.typ !== 2) q.dz = true; } }
  ludia(prsi) {
    const { ces } = this.h; for (const q of ces.L) { const bez = prsi && !q.dz && !(q.typ === 1 || q.typ === 2) && (BEH.has(q.stav) || (q.stav === 'prichod' && q.podStr)); if (bez && !q.r0) { q.r0 = q.r; q.r = Math.max(q.r, q.fl & 2 ? 1.7 : 2.3 + nah(q.h, 93) * 0.6); } else if (!bez && q.r0) { q.r = q.r0; q.r0 = 0; if (q.stav === 'stoji') q.podStr = 0; } }
    for (const q of ces.L.concat(ces.chodci.L)) if (q.iv && !q.dz && !q.sv && q.typ !== 4) { if (prsi && !q.kap && q.iv[1] !== 3) { q.kap = 1; q.iv[1] = 3; } else if (!prsi && q.kap) { q.kap = 0; q.iv = null; } }
  }
  krok(dt) {
    const { ces, cars, cam, scene } = this.h, d = this.h.dazd(), mok = this.h.mokro(), prsi = !!ces.prsi; DAZD.value = d < 0.05 ? 0 : Math.min(1, 0.25 + d); if (ces.on === false) return; if ((this.t -= dt) <= 0) { this.t = 0.5; if (this.pred === false && prsi) this.zacalo(); this.pred = prsi; if (prsi || this.bolo) this.ludia(prsi); this.bolo = prsi;
      this.A = mok < 0.3 ? [] : cars.cars.filter((c) => c.x !== undefined && !c.dead && c.v > 5 && Math.hypot(c.x - cam.position.x, c.z - cam.position.z) < 75).sort((a, b) => Math.hypot(a.x - cam.position.x, a.z - cam.position.z) - Math.hypot(b.x - cam.position.x, b.z - cam.position.z)).slice(0, 6); }
    if (!this.A || !this.A.length) return; const E = efekty(scene); for (const c of this.A) { const s = Math.sin(c.a), k = Math.cos(c.a), v = c.v, P = (o, z) => [c.x + o * k + z * s, c.y + 0.12, c.z - o * s + z * k]; for (const o of [-0.75, 0.75]) E.daj('strek', P(o, 1.5), [-s * v * 0.35, 0.8 + v * 0.05, -k * v * 0.35], v * dt * 0.55 * mok, 0.5, 0.12);
      const p = Math.floor((c.x * 0.7 + c.z * 0.7) / KALUZ); if (c.kal !== undefined && p !== c.kal && nah(cislo(p, c.l ? c.l.id | 0 : 0), 5) < 0.4) { const o = (nah(p, 6) < 0.5 ? -1 : 1) * 0.95; E.daj('strek', P(o, -1.2), [Math.sign(o) * k * 3.2 - s * v * 0.4, 2.4, -Math.sign(o) * s * 3.2 - k * v * 0.4], 16 * mok, 0.9, 0.2); E.daj('voda', P(o, -1.2), [Math.sign(o) * k * 2.6 - s * v * 0.3, 2, -Math.sign(o) * s * 2.6 - k * v * 0.3], 9 * mok, 0.8, 0.15); } c.kal = p; }
  }
}
