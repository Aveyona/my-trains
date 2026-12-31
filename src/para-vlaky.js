// Osobný vlak v misii Posledná para: príde od Handlovej do stanice Prievidza vedľa depa, zastane, otočí smer a odíde späť na Handlovú.
// Vedie po staničnej koľaji vedľa trate, ktorou hráč uteká (hrany 9551, 9550 a 9582), cez stanicu teda rušňu nikdy nestojí v ceste. Keď sa začne útek, nový vlak už nepríde a ten, čo stojí, počká v stanici.
// Koľaje, kreslenie, hluk a brzdenie pred človekom má spoločné s nočnou misiou vo Vrútkach (src/drezina-vlaky.js), poloha závisí len od hodín, preto obaja hráči vidia to isté.
import { DrezinaVlaky } from './drezina-vlaky.js';
import { PlanOsobny, presun } from './drezina-plan.js';

/** od, cez = body dráhy, bod = kde zastane čelo (metre od stredu točne) */
export const PARA_OSOBNY = { od: [874, 912], cez: [[576, 881], [140, 747], [-24, 172], [32, 78], [348, -466]], bod: [152, -127], rus: '813', motor: 1, voz: [], v: 13, brzdi: 0.5, rozbeh: 0.4, stanie: 60, pauza: 75, prvy: 4, zo: 'Handlová' };

/** ako PlanOsobny, ale vlak odchádza tou istou koľajou späť */
export class PlanSpat extends PlanOsobny {
  constructor(uS, uK, O) { super(uS, uS * 2, O); }
  v(t) { const q = super.v(t); return q.st === 3 ? { ...q, ...(([d, v]) => ({ u: this.uS - d, v: -v }))(presun(this.uS, q.c - this.t2, this.O.v, this.O.rozbeh, 1)) } : q; }
}

export class ParaVlaky extends DrezinaVlaky {
  constructor(m) { super(m, { O: PARA_OSOBNY, P: null, Plan: PlanSpat }); }
  /** utek = rušeň už odišiel z depa: stojaci vlak čaká v stanici */
  krok(dt, H, utek, sprava, vek) {
    const st = this.O && this.O.q.st, t = this.t[0]; super.krok(dt, H, utek, sprava, vek); if (!sprava && utek && st === 2 && this.O.q.st !== 2) { this.t[0] = t; this.r[0] = 0; this.stav(); }
  }
}
